<?php
// Облік відвідувань для статистики: звідки прийшли (utm_source / utm_medium).
require __DIR__ . '/_lib.php';
require_post();
$d = read_json(2000);
$id = (string)($d['id'] ?? '');
if (!preg_match('/^[0-9a-f-]{36}$/', $id)) fail('bad id');
$clean = fn($v, $n) => mb_substr(trim((string)$v), 0, $n);
db()->prepare('INSERT OR IGNORE INTO visits(id,created_at,source,medium,referrer,ip_hash) VALUES(?,?,?,?,?,?)')
    ->execute([$id, time(), strtolower($clean($d['source'] ?? '', 80)), strtolower($clean($d['medium'] ?? '', 80)),
        $clean($d['referrer'] ?? '', 200), substr(hash_hmac('sha256', client_ip(), secret()), 0, 16)]);
json_out(['ok' => true]);
