<?php
// Особистий кабінет клієнта поки вимкнено.
require __DIR__ . '/_lib.php';
json_out(['enabled' => false, 'google' => false, 'apple' => false, 'user' => null, 'remaining' => 0, 'history' => []]);
