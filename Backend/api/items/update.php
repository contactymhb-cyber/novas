<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../config/jwt.php';
require_once __DIR__ . '/../../config/auth-middleware.php';

// Accept both PUT and POST (for multipart with image re-upload)
if (!in_array($_SERVER['REQUEST_METHOD'], ['PUT', 'POST'], true)) {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

requireAdmin();

// For PUT with JSON body
if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $input = json_decode(file_get_contents('php://input'), true);
} else {
    // POST with possible multipart
    $input = $_POST;
}

$id = (int) ($input['id'] ?? 0);
if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'ID requis']);
    exit();
}

// Check item exists
$stmt = $conn->prepare('SELECT * FROM items WHERE id = ?');
$stmt->execute([$id]);
$existing = $stmt->fetch(PDO::FETCH_ASSOC);
if (!$existing) {
    http_response_code(404);
    echo json_encode(['error' => 'Produit introuvable']);
    exit();
}

// Build update fields dynamically
$fields = [];
$values = [];
$allowed = ['reference', 'name', 'subtitle', 'price', 'old_price', 'badge', 'category', 'description', 'sizes', 'colors', 'stock', 'featured'];

foreach ($allowed as $field) {
    if (isset($input[$field])) {
        $fields[] = "$field = ?";
        $val = $input[$field];
        // Cast types
        if ($field === 'price' || $field === 'old_price') $val = $val !== '' && $val !== null ? (float) $val : null;
        if ($field === 'stock') $val = (int) $val;
        if ($field === 'featured') $val = (int) $val;
        if ($field === 'badge' && $val === '') $val = null;
        $values[] = $val;
    }
}

// Handle image upload (POST with multipart only)
if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
    $allowedExt = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

    if (in_array($ext, $allowedExt, true)) {
        $imageName = $id . '.' . $ext;
        $uploadDir = __DIR__ . '/../../assets/items/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        // Delete old image files for this ID
        foreach (glob($uploadDir . $id . '.*') as $oldFile) {
            unlink($oldFile);
        }

        move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $imageName);
        $fields[] = 'image = ?';
        $values[] = $imageName;
    }
}

if (empty($fields)) {
    http_response_code(400);
    echo json_encode(['error' => 'Aucun champ à mettre à jour']);
    exit();
}

$values[] = $id;
$sql = 'UPDATE items SET ' . implode(', ', $fields) . ' WHERE id = ?';
$stmt = $conn->prepare($sql);
$stmt->execute($values);

// Return updated item
$stmt = $conn->prepare('SELECT * FROM items WHERE id = ?');
$stmt->execute([$id]);
$item = $stmt->fetch(PDO::FETCH_ASSOC);

$item['id']       = (int) $item['id'];
$item['price']    = (float) $item['price'];
$item['old_price'] = $item['old_price'] ? (float) $item['old_price'] : null;
$item['stock']    = (int) $item['stock'];
$item['featured'] = (bool) $item['featured'];
$item['sizes']    = json_decode($item['sizes'] ?? '[]', true) ?: [];
$item['colors']   = json_decode($item['colors'] ?? '[]', true) ?: [];

echo json_encode(['message' => 'Produit mis à jour', 'item' => $item]);
