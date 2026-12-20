<?php
// Спільний код серверної частини PELMENNObar.
declare(strict_types=1);

if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === '_lib.php') { http_response_code(404); exit; }

date_default_timezone_set('Europe/Kyiv');

function cfg(?string $key = null, $default = null) {
    static $c = null;
    if ($c === null) {
        // Файл з ключами лежить ПОЗА public_html, щоб його не можна було відкрити з браузера.
        $path = getenv('PELMENNO_CONFIG') ?: dirname(__DIR__, 2) . '/pelmenno-config.php';
        $c = is_file($path) ? (require $path) : [];
        if (!is_array($c)) $c = [];
    }
    if ($key === null) return $c;
    return array_key_exists($key, $c) ? $c[$key] : $default;
}

function json_out($data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $message, int $code = 400): void { json_out(['message' => $message], $code); }

function read_json(int $max = 20000): array {
    $raw = file_get_contents('php://input', false, null, 0, $max + 1);
    if ($raw === false || strlen($raw) > $max) fail('Запит завеликий.', 413);
    $d = json_decode($raw, true);
    if (!is_array($d)) fail('Некоректний запит.');
    return $d;
}

function require_post(): void {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); fail('Метод не підтримується.', 405); }
}

function client_ip(): string {
    return $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '';
}

function data_dir(): string {
    $d = cfg('data_dir') ?: dirname(__DIR__, 2) . '/pelmenno-data';
    if (!is_dir($d)) @mkdir($d, 0700, true);
    return $d;
}

function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $pdo = new PDO('sqlite:' . data_dir() . '/pelmenno.sqlite');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->exec('PRAGMA busy_timeout=5000');
    $pdo->exec('PRAGMA journal_mode=WAL');
    $pdo->exec("CREATE TABLE IF NOT EXISTS orders(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nonce TEXT UNIQUE, reference TEXT UNIQUE, created_at INTEGER, ip TEXT,
        mode TEXT, preorder_at TEXT, fulfillment TEXT, payment TEXT,
        name TEXT, phone TEXT, address TEXT, comment TEXT, marketing INTEGER,
        items TEXT, subtotal REAL, packaging REAL, discount REAL, total REAL,
        status TEXT, paid INTEGER DEFAULT 0, invoice_id TEXT, pay_url TEXT, visit_id TEXT,
        source TEXT, medium TEXT, tg_message_id INTEGER, history TEXT DEFAULT '[]')");
    $pdo->exec("CREATE TABLE IF NOT EXISTS visits(
        id TEXT PRIMARY KEY, created_at INTEGER, source TEXT, medium TEXT, referrer TEXT, ip_hash TEXT)");
    $pdo->exec("CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY, value TEXT)");
    return $pdo;
}

function setting(string $key, $default = null) {
    $s = db()->prepare('SELECT value FROM settings WHERE key=?');
    $s->execute([$key]);
    $v = $s->fetchColumn();
    return $v === false ? $default : json_decode($v, true);
}

function set_setting(string $key, $value): void {
    db()->prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value')
        ->execute([$key, json_encode($value, JSON_UNESCAPED_UNICODE)]);
}

// ---------- Меню ----------

function menu(): array {
    $items = json_decode((string)file_get_contents(__DIR__ . '/menu.json'), true) ?: [];
    $off = setting('unavailable', []);
    $out = [];
    foreach ($items as $d) {
        if (!empty($d['hidden'])) continue;
        if (in_array($d['id'], $off, true)) $d['available'] = false;
        $out[] = $d;
    }
    return $out;
}

function menu_by_id(): array {
    $m = [];
    foreach (menu() as $d) $m[$d['id']] = $d;
    return $m;
}

// ---------- Години роботи (так само, як на сайті) ----------

function day_hours(string $date): ?array {
    $t = DateTimeImmutable::createFromFormat('!Y-m-d', $date, new DateTimeZone('Europe/Kyiv'));
    if (!$t || $t->format('Y-m-d') !== $date) return null;
    $sat = $t->format('N') === '6';
    return ['open' => $sat ? 540 : 450, 'close' => $sat ? 1140 : 1200, 'earliest' => $sat ? 570 : 510];
}

function kyiv_now(): array {
    $n = new DateTimeImmutable('now', new DateTimeZone('Europe/Kyiv'));
    return ['date' => $n->format('Y-m-d'), 'minute' => (int)$n->format('G') * 60 + (int)$n->format('i')];
}

function venue_open(): bool {
    $c = kyiv_now(); $h = day_hours($c['date']);
    return $c['minute'] >= $h['open'] && $c['minute'] < $h['close'];
}

function preorder_slot_ok(string $date, string $time): bool {
    $c = kyiv_now(); $h = day_hours($date);
    if (!$h || $date < $c['date'] || !preg_match('/^(\d{2}):(\d{2})$/', $time, $m)) return false;
    $maxDate = (new DateTimeImmutable('now', new DateTimeZone('Europe/Kyiv')))->modify('+14 days')->format('Y-m-d');
    if ($date > $maxDate) return false;
    $t = (int)$m[1] * 60 + (int)$m[2];
    if ($t % 15 || $t < $h['earliest'] || $t >= $h['close']) return false;
    if ($date === $c['date'] && $t <= $c['minute']) return false;
    return true;
}

// ---------- Розрахунок суми (так само, як на сайті) ----------

function order_pricing(array $items, string $fulfillment): array {
    $subtotalC = 0; $small = 0; $large = 0; $cups = 0; $pending = false;
    $takeaway = $fulfillment === 'pickup' || $fulfillment === 'delivery';
    foreach ($items as $i) {
        $subtotalC += (int)round($i['price'] * 100) * $i['quantity'];
        if (!$takeaway) continue;
        $p = $i['packaging'] ?? 'none';
        if ($p === 'lunch') { $small += $i['quantity']; $large += $i['quantity']; $cups += $i['quantity']; }
        elseif ($p === 'paired') { $large += intdiv($i['quantity'], 2); $small += $i['quantity'] % 2; }
        elseif ($p === 'confirm') $pending = true;
    }
    $packaging = $small * 15 + $large * 20 + $cups * 5;
    $discountC = $fulfillment === 'pickup' ? (int)round(($subtotalC + $packaging * 100) * 0.07) : 0;
    return [
        'subtotal' => $subtotalC / 100, 'packaging' => $packaging, 'discount' => $discountC / 100,
        'total' => ($subtotalC + $packaging * 100 - $discountC) / 100,
        'small' => $small, 'large' => $large, 'cups' => $cups, 'packagingPending' => $pending,
        'freeDelivery' => $fulfillment === 'delivery' && $subtotalC >= 100000,
    ];
}

// ---------- Захист від ботів ----------

function make_challenge(): string {
    $ts = (string)(int)(microtime(true) * 1000);
    return $ts . '.' . hash_hmac('sha256', $ts, secret());
}

function check_challenge(string $c): bool {
    if (!preg_match('/^(\d{10,16})\.([0-9a-f]{64})$/', $c, $m)) return false;
    $age = microtime(true) * 1000 - (int)$m[1];
    if ($age < 1500 || $age > 6 * 3600 * 1000) return false; // заповнити форму швидше за 1,5 с може лише бот
    return hash_equals(hash_hmac('sha256', $m[1], secret()), $m[2]);
}

function secret(): string {
    $s = (string)cfg('secret', '');
    if (strlen($s) < 16) fail('Сервер ще не налаштовано.', 503);
    return $s;
}

function online_payment_enabled(): bool { return (string)cfg('monobank_token', '') !== ''; }

function orders_enabled(): bool {
    return cfg('telegram_bot_token') && cfg('telegram_chat_id') && setting('accepting', true);
}

// ---------- Telegram ----------

function tg(string $method, array $params) {
    $token = (string)cfg('telegram_bot_token', '');
    if ($token === '') return null;
    $ch = curl_init(cfg('telegram_api', 'https://api.telegram.org') . "/bot{$token}/{$method}");
    curl_setopt_array($ch, [
        CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode($params, JSON_UNESCAPED_UNICODE),
    ]);
    $r = curl_exec($ch);
    curl_close($ch);
    $d = is_string($r) ? json_decode($r, true) : null;
    return ($d['ok'] ?? false) ? $d['result'] : null;
}

function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }

function money(float $n): string {
    return number_format($n, fmod($n, 1.0) ? 2 : 0, ',', ' ') . ' ₴';
}

const STATUS_LABELS = [
    'new' => '🆕 Нове', 'awaiting_payment' => '⏳ Очікує оплату', 'accepted' => '✅ Прийнято',
    'cooking' => '👨‍🍳 Готується', 'ready' => '🛍 Готове', 'delivering' => '🚗 Доставляється',
    'done' => '🏁 Видано', 'cancelled' => '❌ Скасовано',
];

const FULFILLMENT_LABELS = ['dinein' => '🍽 У закладі', 'pickup' => '🛍 Самовивіз', 'delivery' => '🚗 Доставка'];

function order_text(array $o): string {
    $items = json_decode($o['items'], true) ?: [];
    $lines = [];
    foreach ($items as $i) $lines[] = '• ' . h($i['name']) . ' × ' . $i['quantity'] . ' — ' . money($i['price'] * $i['quantity']);
    $t = '<b>Замовлення ' . h($o['reference']) . '</b>  ' . (STATUS_LABELS[$o['status']] ?? h($o['status'])) . "\n";
    $t .= $o['mode'] === 'preorder' ? '🗓 Передзамовлення на <b>' . h((string)$o['preorder_at']) . "</b>\n" : "⚡ Зараз\n";
    $t .= (FULFILLMENT_LABELS[$o['fulfillment']] ?? h($o['fulfillment'])) . "\n";
    $t .= '👤 ' . h($o['name']) . '  📞 ' . h($o['phone']) . "\n";
    if ($o['address'] !== '') $t .= '📍 ' . h($o['address']) . "\n";
    if ($o['comment'] !== '') $t .= '💬 ' . h($o['comment']) . "\n";
    $t .= "\n" . implode("\n", $lines) . "\n\n";
    $t .= 'Страви: ' . money((float)$o['subtotal']) . "\n";
    if ($o['packaging'] > 0) $t .= 'Пакування: ' . money((float)$o['packaging']) . "\n";
    if ($o['discount'] > 0) $t .= 'Знижка 7%: −' . money((float)$o['discount']) . "\n";
    $t .= '<b>Разом: ' . money((float)$o['total']) . '</b>';
    if ($o['fulfillment'] === 'delivery') $t .= $o['subtotal'] >= 1000 ? ' (доставка безкоштовна)' : ' + доставка (погодити)';
    $t .= "\n" . ($o['payment'] === 'online' ? ($o['paid'] ? '💳 Оплачено онлайн' : '💳 Онлайн, ще НЕ оплачено') : '💵 Оплата при отриманні');
    if ($o['source']) $t .= "\n📈 Джерело: " . h($o['source'] . ($o['medium'] ? ' / ' . $o['medium'] : ''));
    $hist = json_decode($o['history'] ?: '[]', true) ?: [];
    if ($hist) {
        $t .= "\n";
        foreach (array_slice($hist, -5) as $e) $t .= "\n" . date('H:i', $e['at']) . ' ' . (STATUS_LABELS[$e['status']] ?? $e['status']) . ' — ' . h($e['by']);
    }
    return $t;
}

function order_buttons(array $o): array {
    $ref = $o['reference'];
    $next = match ($o['status']) {
        'new' => [['✅ Прийняти', 'accepted'], ['❌ Скасувати', 'cancelled']],
        'accepted' => [['👨‍🍳 Готується', 'cooking'], ['❌ Скасувати', 'cancelled']],
        'cooking' => $o['fulfillment'] === 'delivery' ? [['🚗 Передано кур’єру', 'delivering']] : [['🛍 Готове', 'ready']],
        'ready', 'delivering' => [['🏁 Видано', 'done']],
        default => [],
    };
    if (!$next) return ['inline_keyboard' => []];
    return ['inline_keyboard' => [array_map(fn($b) => ['text' => $b[0], 'callback_data' => "st:$ref:{$b[1]}"], $next)]];
}

function notify_order(array $o): bool {
    $msg = tg('sendMessage', [
        'chat_id' => cfg('telegram_chat_id'), 'text' => order_text($o), 'parse_mode' => 'HTML',
        'reply_markup' => order_buttons($o), 'disable_web_page_preview' => true,
    ]);
    if (!$msg) return false;
    db()->prepare('UPDATE orders SET tg_message_id=? WHERE id=?')->execute([$msg['message_id'], $o['id']]);
    return true;
}

function refresh_order_message(array $o): void {
    if (!$o['tg_message_id']) { notify_order($o); return; }
    tg('editMessageText', [
        'chat_id' => cfg('telegram_chat_id'), 'message_id' => (int)$o['tg_message_id'], 'text' => order_text($o),
        'parse_mode' => 'HTML', 'reply_markup' => order_buttons($o), 'disable_web_page_preview' => true,
    ]);
}

function load_order(string $ref): ?array {
    $s = db()->prepare('SELECT * FROM orders WHERE reference=?');
    $s->execute([$ref]);
    return $s->fetch() ?: null;
}

function set_status(array $o, string $status, string $by): array {
    $hist = json_decode($o['history'] ?: '[]', true) ?: [];
    $hist[] = ['status' => $status, 'by' => $by, 'at' => time()];
    db()->prepare('UPDATE orders SET status=?, history=? WHERE id=?')
        ->execute([$status, json_encode($hist, JSON_UNESCAPED_UNICODE), $o['id']]);
    return load_order($o['reference']);
}

// ---------- monobank ----------

function mono(string $method, string $path, ?array $body = null) {
    $ch = curl_init(cfg('monobank_api', 'https://api.monobank.ua') . $path);
    $opts = [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15,
        CURLOPT_HTTPHEADER => ['X-Token: ' . cfg('monobank_token'), 'Content-Type: application/json']];
    if ($method === 'POST') { $opts[CURLOPT_POST] = true; $opts[CURLOPT_POSTFIELDS] = json_encode($body, JSON_UNESCAPED_UNICODE); }
    curl_setopt_array($ch, $opts);
    $r = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    $d = is_string($r) ? json_decode($r, true) : null;
    return $code >= 200 && $code < 300 ? $d : null;
}

function site_url(): string { return rtrim((string)cfg('site_url', 'https://pelmennobar.site'), '/'); }
