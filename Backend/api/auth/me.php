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

$payload = requireAuth();

$stmt = $conn->prepare('SELECT id, email, prenom, nom, adresse, ville, code_postal, telephone, role, created_at FROM users WHERE id = ?');
$stmt->execute([$payload['user_id']]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user) {
    http_response_code(404);
    echo json_encode(['error' => 'Utilisateur introuvable']);
    exit();
}

$user['id'] = (int) $user['id'];

echo json_encode(['user' => $user]);
