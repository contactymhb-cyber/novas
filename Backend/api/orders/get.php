<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../config/jwt.php';
require_once __DIR__ . '/../../config/auth-middleware.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

$authUser = requireAuth();
$id = (int) ($_GET['id'] ?? 0);

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'ID requis']);
    exit();
}

$stmt = $conn->prepare(
    'SELECT o.*, u.prenom, u.nom, u.email AS user_email, u.adresse, u.ville, u.code_postal, u.telephone
     FROM orders o
     JOIN users u ON u.id = o.user_id
     WHERE o.id = ?'
);
$stmt->execute([$id]);
$order = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$order) {
    http_response_code(404);
    echo json_encode(['error' => 'Commande introuvable']);
    exit();
}

// Non-admin can only see their own orders
$isAdmin = ($authUser['role'] ?? '') === 'admin';
if (!$isAdmin && (int) $order['user_id'] !== $authUser['user_id']) {
    http_response_code(403);
    echo json_encode(['error' => 'Accès refusé']);
    exit();
}

$order['id']       = (int) $order['id'];
$order['user_id']  = (int) $order['user_id'];
$order['total']    = (float) $order['total'];
$order['customer'] = $order['prenom'] . ' ' . $order['nom'];

// Fetch order items
$stmt = $conn->prepare(
    'SELECT oi.*, i.name, i.image, i.subtitle, i.reference
     FROM order_items oi
     JOIN items i ON i.id = oi.item_id
     WHERE oi.order_id = ?'
);
$stmt->execute([$id]);
$items = $stmt->fetchAll(PDO::FETCH_ASSOC);

foreach ($items as &$item) {
    $item['id']         = (int) $item['id'];
    $item['order_id']   = (int) $item['order_id'];
    $item['item_id']    = (int) $item['item_id'];
    $item['quantity']   = (int) $item['quantity'];
    $item['unit_price'] = (float) $item['unit_price'];
}

$order['items'] = $items;
$order['items_count'] = array_sum(array_column($items, 'quantity'));

unset($order['prenom'], $order['nom']);

echo json_encode($order);
