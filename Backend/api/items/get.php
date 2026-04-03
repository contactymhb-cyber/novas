<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'ID invalide']);
    exit();
}

$stmt = $conn->prepare('SELECT id, reference, name, subtitle, price, old_price, badge, category, description, image, sizes, colors, stock, featured, created_at FROM items WHERE id = ?');
$stmt->execute([$id]);
$item = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$item) {
    http_response_code(404);
    echo json_encode(['error' => 'Produit introuvable']);
    exit();
}

$item['id']       = (int) $item['id'];
$item['price']    = (float) $item['price'];
$item['old_price'] = $item['old_price'] ? (float) $item['old_price'] : null;
$item['stock']    = (int) $item['stock'];
$item['featured'] = (bool) $item['featured'];
$item['sizes']    = json_decode($item['sizes'] ?? '[]', true) ?: [];
$item['colors']   = json_decode($item['colors'] ?? '[]', true) ?: [];

echo json_encode($item);
