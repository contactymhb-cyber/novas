<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../config/jwt.php';
require_once __DIR__ . '/../../config/auth-middleware.php';

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

requireAdmin();

$input = json_decode(file_get_contents('php://input'), true);
$id = (int) ($input['id'] ?? $_GET['id'] ?? 0);

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'ID requis']);
    exit();
}

// Get item first to delete image file
$stmt = $conn->prepare('SELECT image FROM items WHERE id = ?');
$stmt->execute([$id]);
$item = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$item) {
    http_response_code(404);
    echo json_encode(['error' => 'Produit introuvable']);
    exit();
}

// Delete image file if it's a local file
if ($item['image'] && !str_starts_with($item['image'], 'http')) {
    $filePath = __DIR__ . '/../../assets/items/' . $item['image'];
    if (file_exists($filePath)) {
        unlink($filePath);
    }
}

$stmt = $conn->prepare('DELETE FROM items WHERE id = ?');
$stmt->execute([$id]);

echo json_encode(['message' => 'Produit supprimé']);
