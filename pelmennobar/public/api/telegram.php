<?php
// Вебхук Telegram-бота: кнопки статусів замовлень і команди для персоналу.
require __DIR__ . '/_lib.php';
require_post();
if (!hash_equals(hash_hmac('sha256', 'telegram', secret()), (string)($_SERVER['HTTP_X_TELEGRAM_BOT_API_SECRET_TOKEN'] ?? ''))) fail('forbidden', 403);
$u = read_json(100000);

$staffChat = (string)cfg('telegram_chat_id');
$admins = array_map('strval', (array)cfg('telegram_admin_ids', []));

function who(array $from): string {
    return trim(($from['first_name'] ?? '') . ' ' . ($from['last_name'] ?? '')) ?: ('@' . ($from['username'] ?? $from['id']));
}
function reply($chat, string $text): void {
    tg('sendMessage', ['chat_id' => $chat, 'text' => $text, 'parse_mode' => 'HTML', 'disable_web_page_preview' => true]);
}

// ---- Кнопки під замовленням ----
if (isset($u['callback_query'])) {
    $q = $u['callback_query'];
    $chat = (string)($q['message']['chat']['id'] ?? '');
    $allowed = $chat === $staffChat || in_array((string)$q['from']['id'], $admins, true);
    $answer = fn($t) => tg('answerCallbackQuery', ['callback_query_id' => $q['id'], 'text' => $t]);
    if (!$allowed) { $answer('Немає доступу'); json_out(['ok' => true]); }
    if (preg_match('/^st:([\w-]+):(\w+)$/', (string)($q['data'] ?? ''), $m) && ($o = load_order($m[1]))) {
        $possible = array_map(fn($b) => explode(':', $b['callback_data'])[2], order_buttons($o)['inline_keyboard'][0] ?? []);
        if (!in_array($m[2], $possible, true)) { refresh_order_message($o); $answer('Статус уже змінено'); json_out(['ok' => true]); }
        $o = set_status($o, $m[2], who($q['from']));
        refresh_order_message($o);
        $answer(STATUS_LABELS[$m[2]] ?? 'Готово');
    } else $answer('Замовлення не знайдено');
    json_out(['ok' => true]);
}

// ---- Команди ----
$msg = $u['message'] ?? null;
if (!$msg || !isset($msg['text'])) json_out(['ok' => true]);
$chat = (string)$msg['chat']['id'];
$text = trim($msg['text']);
if (!preg_match('/^\/(\w+)(?:@\w+)?\s*(.*)$/su', $text, $m)) json_out(['ok' => true]);
[$cmd, $arg] = [strtolower($m[1]), trim($m[2])];

if ($cmd === 'id') { reply($chat, "ID цього чату: <code>$chat</code>\nВаш ID: <code>{$msg['from']['id']}</code>"); json_out(['ok' => true]); }

$isStaff = $chat === $staffChat || in_array((string)$msg['from']['id'], $admins, true);
if (!$isStaff) { if ($cmd === 'start') reply($chat, 'Це службовий бот PELMENNObar. Замовити можна на сайті: ' . site_url()); json_out(['ok' => true]); }
$isAdmin = in_array((string)$msg['from']['id'], $admins, true);

switch ($cmd) {
    case 'start': case 'help':
        reply($chat, "<b>Команди PELMENNObar</b>\n"
            . "/stats — статистика за сьогодні\n/stats week · /stats month · /stats all\n"
            . "/orders — активні замовлення\n"
            . "/stop назва — поставити страву на стоп\n/back назва — повернути страву (або /back all)\n/stoplist — що на стопі\n"
            . "/close — тимчасово не приймати замовлення з сайту\n/open — знову приймати\n"
            . "/id — ID чату (для налаштування)");
        break;

    case 'stats':
        reply($chat, stats_text($arg ?: 'today'));
        break;

    case 'orders':
        $rows = db()->query("SELECT * FROM orders WHERE status IN ('new','accepted','cooking','ready','delivering') ORDER BY id")->fetchAll();
        if (!$rows) { reply($chat, 'Активних замовлень немає 🙌'); break; }
        $t = '<b>Активні замовлення: ' . count($rows) . "</b>\n";
        foreach ($rows as $o) $t .= "\n" . h($o['reference']) . ' · ' . (STATUS_LABELS[$o['status']] ?? '') . ' · ' . (FULFILLMENT_LABELS[$o['fulfillment']] ?? '')
            . ' · ' . money((float)$o['total']) . ($o['preorder_at'] ? ' · на ' . h($o['preorder_at']) : '');
        reply($chat, $t);
        break;

    case 'stop': case 'back':
        if (!$isAdmin && $chat !== $staffChat) break;
        $off = setting('unavailable', []);
        if ($cmd === 'back' && $arg === 'all') { set_setting('unavailable', []); reply($chat, '✅ Усі страви знову доступні.'); break; }
        if (mb_strlen($arg) < 3) { reply($chat, 'Напишіть частину назви, наприклад: /' . $cmd . ' вареники з вишнею'); break; }
        $found = array_values(array_filter(json_decode(file_get_contents(__DIR__ . '/menu.json'), true),
            fn($d) => mb_stripos($d['name'], $arg) !== false));
        if (!$found) { reply($chat, 'Не знайшов страву «' . h($arg) . '».'); break; }
        if (count($found) > 8) { reply($chat, 'Знайдено ' . count($found) . ' страв. Уточніть назву.'); break; }
        $ids = array_column($found, 'id');
        $off = $cmd === 'stop' ? array_values(array_unique(array_merge($off, $ids))) : array_values(array_diff($off, $ids));
        set_setting('unavailable', $off);
        reply($chat, ($cmd === 'stop' ? '⛔ На стопі: ' : '✅ Знову в меню: ') . implode(', ', array_map(fn($d) => h($d['name']), $found)));
        break;

    case 'stoplist':
        $off = setting('unavailable', []);
        $names = array_map(fn($d) => h($d['name']), array_filter(json_decode(file_get_contents(__DIR__ . '/menu.json'), true), fn($d) => in_array($d['id'], $off, true)));
        reply($chat, $names ? "⛔ На стопі:\n• " . implode("\n• ", $names) : 'Стоп-лист порожній.');
        break;

    case 'close': case 'open':
        if (!$isAdmin && $chat !== $staffChat) break;
        set_setting('accepting', $cmd === 'open');
        reply($chat, $cmd === 'open' ? '✅ Сайт знову приймає замовлення.' : '⏸ Замовлення з сайту тимчасово вимкнено. Увімкнути: /open');
        break;
}
json_out(['ok' => true]);

function stats_text(string $period): string {
    $labels = ['today' => 'сьогодні', 'week' => '7 днів', 'month' => '30 днів', 'all' => 'весь час'];
    if (!isset($labels[$period])) $period = 'today';
    $from = match ($period) { 'today' => strtotime('today'), 'week' => strtotime('-7 days'), 'month' => strtotime('-30 days'), 'all' => 0 };
    $s = db()->prepare("SELECT * FROM orders WHERE created_at>=? AND status NOT IN ('cancelled','awaiting_payment')");
    $s->execute([$from]);
    $orders = $s->fetchAll();
    $sum = array_sum(array_column($orders, 'total'));
    $n = count($orders);
    $t = '<b>📊 Статистика · ' . $labels[$period] . "</b>\n\n";
    $t .= "Замовлень: <b>$n</b>\nВиручка: <b>" . money($sum) . "</b>\n";
    if ($n) $t .= 'Середній чек: ' . money(round($sum / $n)) . "\n";
    $byF = [];
    foreach ($orders as $o) $byF[$o['fulfillment']] = ($byF[$o['fulfillment']] ?? 0) + 1;
    foreach ($byF as $f => $c) $t .= (FULFILLMENT_LABELS[$f] ?? $f) . ": $c\n";
    $online = count(array_filter($orders, fn($o) => $o['paid']));
    if ($online) $t .= "💳 Оплачено онлайн: $online\n";
    $c = db()->prepare("SELECT COUNT(*) FROM orders WHERE created_at>=? AND status='cancelled'");
    $c->execute([$from]);
    if ($x = $c->fetchColumn()) $t .= "❌ Скасовано: $x\n";

    $dishes = [];
    foreach ($orders as $o) foreach (json_decode($o['items'], true) ?: [] as $i) $dishes[$i['name']] = ($dishes[$i['name']] ?? 0) + $i['quantity'];
    arsort($dishes);
    if ($dishes) {
        $t .= "\n<b>Топ страв</b>\n";
        $k = 0;
        foreach (array_slice($dishes, 0, 5, true) as $name => $q) $t .= ++$k . '. ' . h($name) . " — $q\n";
    }

    $v = db()->prepare("SELECT COALESCE(NULLIF(source,''),'прямий/інше') AS src, COUNT(*) AS c FROM visits WHERE created_at>=? GROUP BY src ORDER BY c DESC LIMIT 6");
    $v->execute([$from]);
    $visits = $v->fetchAll();
    if ($visits) {
        $bySrc = [];
        foreach ($orders as $o) { $k = $o['source'] ?: 'прямий/інше'; $bySrc[$k] = ($bySrc[$k] ?? 0) + 1; }
        $total = array_sum(array_column($visits, 'c'));
        $t .= "\n<b>Відвідування сайту: $total</b>\n";
        foreach ($visits as $r) $t .= h($r['src']) . ': ' . $r['c'] . ' → замовлень ' . ($bySrc[$r['src']] ?? 0) . "\n";
        $tracked = count(array_filter($orders, fn($o) => $o['visit_id']));
        if ($total) $t .= 'Конверсія відвідувань у замовлення: ' . round(min($tracked, $total) / $total * 100, 1) . "%\n";
    }
    return $t;
}
