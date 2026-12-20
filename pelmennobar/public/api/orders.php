<?php
// Приймає замовлення з сайту, перевіряє його і надсилає в Telegram-групу.
require __DIR__ . '/_lib.php';
require_post();
$d = read_json();

if (!orders_enabled()) fail('Приймання онлайн-замовлень зараз вимкнене. Зателефонуй до закладу.', 503);
if (($d['website'] ?? '') !== '') fail('Не вдалося надіслати замовлення.', 400); // пастка для ботів
if (!check_challenge((string)($d['challenge'] ?? ''))) fail('Сторінка застаріла. Онови її та спробуй ще раз.', 403);

$nonce = (string)($d['id'] ?? '');
if (!preg_match('/^[0-9a-f-]{36}$/i', $nonce)) fail('Некоректний запит.');

// Повторне натискання тієї самої кнопки не створює друге замовлення.
$s = db()->prepare('SELECT * FROM orders WHERE nonce=?');
$s->execute([$nonce]);
if ($existing = $s->fetch()) respond($existing);

// Не більше 5 замовлень за 10 хвилин з однієї адреси.
$s = db()->prepare('SELECT COUNT(*) FROM orders WHERE ip=? AND created_at>?');
$s->execute([client_ip(), time() - 600]);
if ($s->fetchColumn() >= 5) fail('Забагато замовлень поспіль. Зателефонуй до закладу.', 429);

$str = fn($k, $n) => mb_substr(trim(preg_replace('/\s+/u', ' ', (string)($d[$k] ?? ''))), 0, $n);
$name = $str('name', 60);
$phone = preg_replace('/[^\d+]/', '', (string)($d['phone'] ?? ''));
$fulfillment = (string)($d['fulfillment'] ?? '');
$address = $str('address', 160);
$comment = $str('comment', 200);
$mode = (string)($d['orderMode'] ?? 'now');
$payment = (string)($d['payment'] ?? 'cash');

if ($name === '') fail('Вкажи ім’я.');
if (!preg_match('/^(?:\+?380\d{9}|0\d{9})$/', $phone)) fail('Вкажи український номер: +380 і ще 9 цифр.');
if (str_starts_with($phone, '0')) $phone = '+38' . $phone; elseif (!str_starts_with($phone, '+')) $phone = '+' . $phone;
if (!isset(FULFILLMENT_LABELS[$fulfillment])) fail('Обери спосіб отримання.');
if ($fulfillment === 'delivery' && mb_strlen($address) < 5) fail('Вкажи адресу доставки.');
if ($fulfillment !== 'delivery') $address = '';
if (empty($d['consent'])) fail('Потрібна згода на обробку даних замовлення.');
if (!in_array($payment, ['cash', 'online'], true)) fail('Невідомий спосіб оплати.');
if ($payment === 'online' && !online_payment_enabled()) fail('Онлайн-оплата ще не підключена.');

$preorderAt = null;
if ($mode === 'preorder') {
    $date = (string)($d['preorderDate'] ?? ''); $time = (string)($d['preorderTime'] ?? '');
    if (!preorder_slot_ok($date, $time)) fail('Обраний час уже недоступний. Обери інший.');
    if ($payment !== 'online') fail('Передзамовлення приймаємо лише з онлайн-оплатою.');
    $preorderAt = "$date $time";
} elseif ($mode === 'now') {
    if (!venue_open()) fail('Заклад зараз зачинений. Обери передзамовлення.');
} else fail('Невідомий тип замовлення.');

// Ціни беремо з меню на сервері, а не з браузера.
$menu = menu_by_id();
$items = [];
$raw = is_array($d['items'] ?? null) ? $d['items'] : [];
if (!$raw || count($raw) > 20) fail('Кошик порожній або завеликий.');
$totalQty = 0;
foreach ($raw as $it) {
    $id = (string)($it['id'] ?? ''); $q = $it['quantity'] ?? 0;
    if (!isset($menu[$id]) || !is_int($q) || $q < 1 || $q > 20) fail('Меню оновилось. Онови сторінку і перевір кошик.', 409);
    $m = $menu[$id];
    if (($m['available'] ?? true) === false) fail('«' . $m['name'] . '» зараз немає. Прибери з кошика.', 409);
    if (isset($it['price']) && (float)$it['price'] !== (float)$m['price']) fail('Ціна «' . $m['name'] . '» змінилась. Онови сторінку.', 409);
    $items[] = ['id' => $id, 'name' => $m['name'], 'price' => (float)$m['price'], 'quantity' => $q, 'packaging' => $m['packaging'] ?? 'none'];
    $totalQty += $q;
}
if ($totalQty > 60) fail('Для великого замовлення зателефонуй нам.');

$p = order_pricing($items, $fulfillment);
if ($payment === 'online') {
    if ($p['packagingPending']) fail('Для цих страв пакування погоджує адміністратор. Обери оплату при отриманні або зателефонуй.');
    if ($fulfillment === 'delivery' && !$p['freeDelivery']) fail('Онлайн-оплата доставки доступна від 1000 ₴. Обери оплату при отриманні.');
}

// Джерело відвідування (Instagram тощо) для статистики.
$visitId = (string)($d['visitId'] ?? '');
$source = $medium = null;
if (preg_match('/^[0-9a-f-]{36}$/', $visitId)) {
    $s = db()->prepare('SELECT source, medium FROM visits WHERE id=?');
    $s->execute([$visitId]);
    if ($v = $s->fetch()) { $source = $v['source'] ?: null; $medium = $v['medium'] ?: null; }
}

$pdo = db();
$pdo->beginTransaction();
$seq = (int)$pdo->query("SELECT COUNT(*) FROM orders WHERE created_at >= " . strtotime('today'))->fetchColumn() + 1;
$reference = date('md') . '-' . str_pad((string)$seq, 3, '0', STR_PAD_LEFT);
while (load_order($reference)) $reference .= chr(random_int(97, 122));
$status = $payment === 'online' ? 'awaiting_payment' : 'new';
$pdo->prepare('INSERT INTO orders(nonce,reference,created_at,ip,mode,preorder_at,fulfillment,payment,name,phone,address,comment,marketing,items,subtotal,packaging,discount,total,status,visit_id,source,medium)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')->execute([
    $nonce, $reference, time(), client_ip(), $mode, $preorderAt, $fulfillment, $payment, $name, $phone, $address, $comment,
    empty($d['marketingConsent']) ? 0 : 1, json_encode($items, JSON_UNESCAPED_UNICODE),
    $p['subtotal'], $p['packaging'], $p['discount'], $p['total'], $status, $visitId ?: null, $source, $medium]);
$pdo->commit();
$order = load_order($reference);

if ($payment === 'online') {
    $inv = mono('POST', '/api/merchant/invoice/create', [
        'amount' => (int)round($p['total'] * 100), 'ccy' => 980,
        'merchantPaymInfo' => ['reference' => $reference, 'destination' => 'Замовлення ' . $reference . ' у PELMENNObar'],
        'redirectUrl' => site_url() . '/?paid=' . rawurlencode($reference),
        'webHookUrl' => site_url() . '/api/payment-webhook',
        'validity' => 1800,
    ]);
    if (!$inv || empty($inv['pageUrl'])) {
        set_status($order, 'cancelled', 'система: не вдалося створити оплату');
        fail('Не вдалося відкрити оплату. Спробуй ще раз або обери оплату при отриманні.', 502);
    }
    db()->prepare('UPDATE orders SET invoice_id=?, pay_url=? WHERE id=?')->execute([$inv['invoiceId'], $inv['pageUrl'], $order['id']]);
    $order = load_order($reference);
} else {
    notify_order($order);
    $order = load_order($reference);
}
respond($order);

function respond(array $o): void {
    if ($o['payment'] === 'online') {
        if ($o['paid']) json_out(['status' => 'notified', 'reference' => $o['reference']]);
        if ($o['status'] === 'cancelled' || !$o['pay_url']) fail('Оплату не вдалося створити. Онови сторінку.', 409);
        json_out(['status' => 'payment', 'reference' => $o['reference'],
            'paymentUrl' => $o['pay_url']]);
    }
    if (!$o['tg_message_id']) {
        // Telegram був недоступний: пробуємо ще раз.
        if (!notify_order($o)) fail('Не вдалося передати замовлення в заклад. Зателефонуй: +380 (95) 528 26 68.', 502);
    }
    json_out(['status' => 'notified', 'reference' => $o['reference']]);
}
