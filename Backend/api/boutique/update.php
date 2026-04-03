<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../config/jwt.php';
require_once __DIR__ . '/../../config/auth-middleware.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

requireAdmin();

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    http_response_code(400);
    echo json_encode(['error' => 'Données JSON invalides']);
    exit();
}

$nouveautes = $input['nouveautes'] ?? [];
$bestsellers = $input['bestsellers'] ?? [];
$bestMain = $bestsellers['main'] ?? null;
$bestSecondary = $bestsellers['secondary'] ?? [];

// Validate all item IDs exist
$allIds = array_merge($nouveautes, $bestSecondary);
if ($bestMain !== null) $allIds[] = $bestMain;
$allIds = array_unique(array_filter($allIds));

if (!empty($allIds)) {
    $placeholders = implode(',', array_fill(0, count($allIds), '?'));
    $stmt = $conn->prepare("SELECT id FROM items WHERE id IN ($placeholders)");
    $stmt->execute(array_values($allIds));
    $existingIds = $stmt->fetchAll(PDO::FETCH_COLUMN);

    $missing = array_diff($allIds, $existingIds);
    if (!empty($missing)) {
        http_response_code(400);
        echo json_encode(['error' => 'Produits introuvables: ' . implode(', ', $missing)]);
        exit();
    }
}

// Replace all sections atomically
$conn->beginTransaction();
try {
    $conn->exec("DELETE FROM homepage_sections");

    $stmt = $conn->prepare("INSERT INTO homepage_sections (section, item_id, position, role) VALUES (?, ?, ?, ?)");

    // Insert nouveautés
    foreach ($nouveautes as $i => $itemId) {
        $stmt->execute(['nouveautes', (int) $itemId, $i, 'secondary']);
    }

    // Insert bestsellers main
    if ($bestMain !== null) {
        $stmt->execute(['bestsellers', (int) $bestMain, 0, 'main']);
    }

    // Insert bestsellers secondary
    foreach ($bestSecondary as $i => $itemId) {
        $stmt->execute(['bestsellers', (int) $itemId, $i + 1, 'secondary']);
    }

    $conn->commit();
} catch (Exception $e) {
    $conn->rollBack();
    http_response_code(500);
    echo json_encode(['error' => 'Erreur lors de la sauvegarde']);
    exit();
}

echo json_encode(['message' => 'Sections mises à jour avec succès']);
