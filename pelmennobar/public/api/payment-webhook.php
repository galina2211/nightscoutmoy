<?php
// monobank повідомляє сюди про оплату. Не довіряємо тілу запиту:
// перепитуємо статус рахунку напряму в monobank за нашим токеном.
require __DIR__ . '/_lib.php';
require_post();
$d = read_json(10000);
$invoiceId = (string)($d['invoiceId'] ?? '');
if (!preg_match('/^[A-Za-z0-9_-]{6,64}$/', $invoiceId)) fail('bad invoice');

$s = db()->prepare('SELECT * FROM orders WHERE invoice_id=?');
$s->execute([$invoiceId]);
$o = $s->fetch();
if (!$o) json_out(['ok' => true]); // не наш рахунок

$st = mono('GET', '/api/merchant/invoice/status?invoiceId=' . rawurlencode($invoiceId));
if (!$st) fail('status unavailable', 502); // monobank повторить запит пізніше

$status = $st['status'] ?? '';
if ($status === 'success' && !$o['paid']) {
    if ((int)($st['amount'] ?? 0) !== (int)round($o['total'] * 100)) {
        tg('sendMessage', ['chat_id' => cfg('telegram_chat_id'), 'parse_mode' => 'HTML',
            'text' => '⚠️ Сума оплати замовлення ' . h($o['reference']) . ' не збігається. Перевірте в кабінеті monobank.']);
    }
    db()->prepare("UPDATE orders SET paid=1 WHERE id=?")->execute([$o['id']]);
    $o = set_status(load_order($o['reference']), 'new', 'оплата monobank');
    notify_order($o);
} elseif (in_array($status, ['failure', 'expired', 'reversed'], true) && $o['status'] === 'awaiting_payment') {
    set_status($o, 'cancelled', 'оплата: ' . $status);
} elseif ($status === 'reversed' && $o['paid']) {
    db()->prepare("UPDATE orders SET paid=0 WHERE id=?")->execute([$o['id']]);
    tg('sendMessage', ['chat_id' => cfg('telegram_chat_id'), 'parse_mode' => 'HTML',
        'text' => '↩️ Оплату замовлення ' . h($o['reference']) . ' повернено.']);
}
json_out(['ok' => true]);
