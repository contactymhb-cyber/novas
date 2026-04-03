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
$isAdmin = ($authUser['role'] ?? '') === 'admin';

// Admin can see all orders; users only their own
if ($isAdmin && isset($_GET['all'])) {
    $stmt = $conn->query(
        'SELECT o.*, u.prenom, u.nom, u.email AS user_email
         FROM orders o
         JOIN users u ON u.id = o.user_id
         ORDER BY o.created_at DESC'
    );
} else {
    $stmt = $conn->prepare(
        'SELECT o.*, u.prenom, u.nom, u.email AS user_email
         FROM orders o
         JOIN users u ON u.id = o.user_id
         WHERE o.user_id = ?
         ORDER BY o.created_at DESC'
    );
    $stmt->execute([$authUser['user_id']]);
}

$orders = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Fetch items for each order
$itemStmt = $conn->prepare(
    'SELECT oi.*, i.name, i.image, i.subtitle
     FROM order_items oi
     JOIN items i ON i.id = oi.item_id
     WHERE oi.order_id = ?'
);

foreach ($orders as &$order) {
    $order['id']       = (int) $order['id'];
    $order['user_id']  = (int) $order['user_id'];
    $order['total']    = (float) $order['total'];
    $order['customer'] = $order['prenom'] . ' ' . $order['nom'];

    $itemStmt->execute([$order['id']]);
    $orderItems = $itemStmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($orderItems as &$oi) {
        $oi['id']         = (int) $oi['id'];
        $oi['order_id']   = (int) $oi['order_id'];
        $oi['item_id']    = (int) $oi['item_id'];
        $oi['quantity']   = (int) $oi['quantity'];
        $oi['unit_price'] = (float) $oi['unit_price'];
    }
    $order['items'] = $orderItems;
    $order['items_count'] = array_sum(array_column($orderItems, 'quantity'));

    unset($order['prenom'], $order['nom']);
}

echo json_encode($orders);
