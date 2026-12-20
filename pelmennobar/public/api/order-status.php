<?php
// Після повернення з monobank сайт перевіряє, чи оплата пройшла.
require __DIR__ . '/_lib.php';
$o = load_order((string)($_GET['ref'] ?? ''));
json_out(['paid' => (bool)($o['paid'] ?? false), 'cancelled' => ($o['status'] ?? '') === 'cancelled']);
