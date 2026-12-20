<?php
// Одноразове налаштування: підключає Telegram-бота до сайту.
// Відкрити в браузері: https://pelmennobar.site/api/setup?key=СЕКРЕТ_З_КОНФІГУ
require __DIR__ . '/_lib.php';
header('Content-Type: text/plain; charset=utf-8');
if (!hash_equals(secret(), (string)($_GET['key'] ?? ''))) { http_response_code(403); exit("Невірний ключ\n"); }
$checks = [
    'Файл налаштувань' => (bool)cfg(),
    'Токен бота' => (bool)cfg('telegram_bot_token'),
    'ID групи офіціантів' => (bool)cfg('telegram_chat_id'),
    'monobank (необов’язково)' => online_payment_enabled(),
    'База даних' => (bool)db(),
];
foreach ($checks as $k => $v) echo ($v ? '✅ ' : '❌ ') . $k . "\n";
$me = tg('getMe', []);
echo $me ? "✅ Бот: @{$me['username']}\n" : "❌ Бот не відповідає — перевірте токен\n";
$ok = tg('setWebhook', [
    'url' => site_url() . '/api/telegram',
    'secret_token' => hash_hmac('sha256', 'telegram', secret()),
    'allowed_updates' => ['message', 'callback_query'],
    'drop_pending_updates' => true,
]);
echo $ok ? "✅ Вебхук бота встановлено\n" : "❌ Вебхук не встановлено\n";
if (cfg('telegram_chat_id')) {
    $sent = tg('sendMessage', ['chat_id' => cfg('telegram_chat_id'), 'text' => "✅ Сайт PELMENNObar підключено. Нові замовлення приходитимуть сюди.\n/help — команди"]);
    echo $sent ? "✅ Тестове повідомлення надіслано в групу\n" : "❌ Не вдалося написати в групу — додайте бота в групу і перевірте ID\n";
}
