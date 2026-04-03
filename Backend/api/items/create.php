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

// Read form fields (multipart because of image upload)
$reference   = trim($_POST['reference'] ?? '');
$name        = trim($_POST['name'] ?? '');
$subtitle    = trim($_POST['subtitle'] ?? '');
$price       = (float) ($_POST['price'] ?? 0);
$oldPrice    = ($_POST['old_price'] ?? '') !== '' ? (float) $_POST['old_price'] : null;
$badge       = trim($_POST['badge'] ?? '') ?: null;
$category    = trim($_POST['category'] ?? '');
$description = trim($_POST['description'] ?? '');
$sizes       = $_POST['sizes'] ?? '[]';
$colors      = $_POST['colors'] ?? '[]';
$stock       = (int) ($_POST['stock'] ?? 0);
$featured    = (int) ($_POST['featured'] ?? 0);

// Validation
if (!$reference || !$name || !$category || $price <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'Référence, nom, catégorie et prix sont requis']);
    exit();
}

// Check unique reference
$stmt = $conn->prepare('SELECT id FROM items WHERE reference = ?');
$stmt->execute([$reference]);
if ($stmt->fetch()) {
    http_response_code(409);
    echo json_encode(['error' => 'Cette référence existe déjà']);
    exit();
}

// Insert item (image will be updated after we get the ID)
$stmt = $conn->prepare(
    'INSERT INTO items (reference, name, subtitle, price, old_price, badge, category, description, image, sizes, colors, stock, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?, ?)'
);
$stmt->execute([$reference, $name, $subtitle, $price, $oldPrice, $badge, $category, $description, $sizes, $colors, $stock, $featured]);

$itemId = (int) $conn->lastInsertId();

// Handle image upload
$imageName = null;
if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
    $allowed = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

    if (!in_array($ext, $allowed, true)) {
        // Item is already created, just skip image
        // Could delete and error, but we'll keep the item
    } else {
        $imageName = $itemId . '.' . $ext;
        $uploadDir = __DIR__ . '/../../assets/items/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }
        move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $imageName);

        // Update item with image filename
        $stmt = $conn->prepare('UPDATE items SET image = ? WHERE id = ?');
        $stmt->execute([$imageName, $itemId]);
    }
}

echo json_encode([
    'message' => 'Produit créé avec succès',
    'item' => [
        'id'        => $itemId,
        'reference' => $reference,
        'name'      => $name,
        'subtitle'  => $subtitle,
        'price'     => $price,
        'old_price' => $oldPrice,
        'badge'     => $badge,
        'category'  => $category,
        'description' => $description,
        'image'     => $imageName,
        'sizes'     => json_decode($sizes, true) ?: [],
        'colors'    => json_decode($colors, true) ?: [],
        'stock'     => $stock,
        'featured'  => (bool) $featured,
    ],
]);
