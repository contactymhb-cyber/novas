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

$authUser = requireAuth();
$input = json_decode(file_get_contents('php://input'), true);

$items           = $input['items'] ?? [];
$shippingAddress = trim($input['shipping_address'] ?? '');

if (empty($items) || !is_array($items)) {
    http_response_code(400);
    echo json_encode(['error' => 'La commande doit contenir au moins un article']);
    exit();
}

// Validate items and compute total server-side
$total = 0;
$validatedItems = [];

foreach ($items as $cartItem) {
    $itemId   = (int) ($cartItem['item_id'] ?? 0);
    $quantity = (int) ($cartItem['quantity'] ?? 0);
    $size     = trim($cartItem['size'] ?? '');

    if ($itemId <= 0 || $quantity <= 0) {
        http_response_code(400);
        echo json_encode(['error' => 'Article invalide dans la commande']);
        exit();
    }

    // Fetch real price from DB
    $stmt = $conn->prepare('SELECT id, price, stock, name FROM items WHERE id = ?');
    $stmt->execute([$itemId]);
    $product = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$product) {
        http_response_code(400);
        echo json_encode(['error' => "Produit #$itemId introuvable"]);
        exit();
    }

    if ((int) $product['stock'] < $quantity) {
        http_response_code(400);
        echo json_encode(['error' => "Stock insuffisant pour \"{$product['name']}\""]);
        exit();
    }

    $unitPrice = (float) $product['price'];
    $total += $unitPrice * $quantity;

    $validatedItems[] = [
        'item_id'    => $itemId,
        'quantity'   => $quantity,
        'size'       => $size,
        'unit_price' => $unitPrice,
    ];
}

// Shipping: free above 150€
$shipping = $total >= 150 ? 0 : 9;
$total += $shipping;

try {
    $conn->beginTransaction();

    // Generate reference
    $stmt = $conn->query('SELECT COALESCE(MAX(id), 0) + 1 AS next_id FROM orders');
    $nextId = (int) $stmt->fetch(PDO::FETCH_ASSOC)['next_id'];
    $reference = 'NX-' . str_pad($nextId, 4, '0', STR_PAD_LEFT);

    // Insert order
    $stmt = $conn->prepare(
        'INSERT INTO orders (reference, user_id, total, status, shipping_address) VALUES (?, ?, ?, ?, ?)'
    );
    $stmt->execute([$reference, $authUser['user_id'], $total, 'pending', $shippingAddress ?: null]);
    $orderId = (int) $conn->lastInsertId();

    // Insert order items + decrement stock
    $insertItem = $conn->prepare(
        'INSERT INTO order_items (order_id, item_id, quantity, size, unit_price) VALUES (?, ?, ?, ?, ?)'
    );
    $updateStock = $conn->prepare('UPDATE items SET stock = stock - ? WHERE id = ?');

    foreach ($validatedItems as $vi) {
        $insertItem->execute([$orderId, $vi['item_id'], $vi['quantity'], $vi['size'], $vi['unit_price']]);
        $updateStock->execute([$vi['quantity'], $vi['item_id']]);
    }

    $conn->commit();

    echo json_encode([
        'message'   => 'Commande créée avec succès',
        'order'     => [
            'id'        => $orderId,
            'reference' => $reference,
            'total'     => $total,
            'status'    => 'pending',
            'items'     => $validatedItems,
            'created_at' => date('Y-m-d H:i:s'),
        ],
    ]);
} catch (Exception $e) {
    $conn->rollBack();
    http_response_code(500);
    echo json_encode(['error' => 'Erreur lors de la création de la commande']);
}
