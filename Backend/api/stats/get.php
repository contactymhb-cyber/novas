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

requireAdmin();

$stmt = $conn->query('SELECT * FROM stats WHERE id = 1');
$stats = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$stats) {
    echo json_encode([
        'total_revenue'       => 0,
        'total_items_sold'    => 0,
        'total_deliveries'    => 0,
        'total_orders'        => 0,
        'total_users'         => 0,
        'average_order_value' => 0,
        'best_selling_category' => null,
    ]);
    exit();
}

$stats['total_revenue']    = (float) $stats['total_revenue'];
$stats['total_items_sold'] = (int) $stats['total_items_sold'];
$stats['total_deliveries'] = (int) $stats['total_deliveries'];
$stats['total_orders']     = (int) $stats['total_orders'];
$stats['total_users']      = (int) $stats['total_users'];
$stats['average_order_value'] = $stats['total_orders'] > 0
    ? round($stats['total_revenue'] / $stats['total_orders'], 2)
    : 0;

unset($stats['id']);

echo json_encode($stats);
