<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

$stmt = $conn->query('SELECT id, reference, name, subtitle, price, old_price, badge, category, description, image, sizes, colors, stock, featured, created_at FROM items ORDER BY created_at DESC');
$items = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Parse JSON fields and cast types
foreach ($items as &$item) {
    $item['id']       = (int) $item['id'];
    $item['price']    = (float) $item['price'];
    $item['old_price'] = $item['old_price'] ? (float) $item['old_price'] : null;
    $item['stock']    = (int) $item['stock'];
    $item['featured'] = (bool) $item['featured'];
    $item['sizes']    = json_decode($item['sizes'] ?? '[]', true) ?: [];
    $item['colors']   = json_decode($item['colors'] ?? '[]', true) ?: [];
}

echo json_encode($items);
