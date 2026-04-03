<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

// Get nouveautés
$stmt = $conn->query("
    SELECT hs.item_id, hs.position, hs.role,
           i.id, i.reference, i.name, i.subtitle, i.price, i.old_price, i.badge, i.category, i.description, i.image, i.sizes, i.colors, i.stock, i.featured
    FROM homepage_sections hs
    JOIN items i ON i.id = hs.item_id
    WHERE hs.section = 'nouveautes'
    ORDER BY hs.position ASC
");
$nouveautes = [];
while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    $nouveautes[] = (int) $row['item_id'];
}

// Get bestsellers
$stmt = $conn->query("
    SELECT hs.item_id, hs.position, hs.role,
           i.id, i.reference, i.name, i.subtitle, i.price, i.old_price, i.badge, i.category, i.description, i.image, i.sizes, i.colors, i.stock, i.featured
    FROM homepage_sections hs
    JOIN items i ON i.id = hs.item_id
    WHERE hs.section = 'bestsellers'
    ORDER BY hs.role = 'main' DESC, hs.position ASC
");
$bestMain = null;
$bestSecondary = [];
while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
    if ($row['role'] === 'main') {
        $bestMain = (int) $row['item_id'];
    } else {
        $bestSecondary[] = (int) $row['item_id'];
    }
}

echo json_encode([
    'nouveautes' => $nouveautes,
    'bestsellers' => [
        'main' => $bestMain,
        'secondary' => $bestSecondary,
    ],
]);
