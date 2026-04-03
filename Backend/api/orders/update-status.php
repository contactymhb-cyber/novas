<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../config/jwt.php';
require_once __DIR__ . '/../../config/auth-middleware.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

requireAdmin();

$input = json_decode(file_get_contents('php://input'), true);
$id     = (int) ($input['id'] ?? 0);
$status = trim($input['status'] ?? '');

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'ID requis']);
    exit();
}

$validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
if (!in_array($status, $validStatuses, true)) {
    http_response_code(400);
    echo json_encode(['error' => 'Statut invalide']);
    exit();
}

$stmt = $conn->prepare('SELECT id, status FROM orders WHERE id = ?');
$stmt->execute([$id]);
$order = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$order) {
    http_response_code(404);
    echo json_encode(['error' => 'Commande introuvable']);
    exit();
}

$stmt = $conn->prepare('UPDATE orders SET status = ? WHERE id = ?');
$stmt->execute([$status, $id]);

echo json_encode([
    'message' => 'Statut mis à jour',
    'order'   => [
        'id'         => $id,
        'old_status' => $order['status'],
        'new_status' => $status,
    ],
]);
