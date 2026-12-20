<?php
require __DIR__ . '/_lib.php';
json_out([
    'serverNow' => (int)(microtime(true) * 1000),
    'enabled' => (bool)orders_enabled(),
    'onlinePayment' => online_payment_enabled(),
    'challenge' => cfg('secret') ? make_challenge() : null,
]);
