<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../config/jwt.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);

$email    = trim($input['email'] ?? '');
$password = $input['password'] ?? '';

if (!$email || !$password) {
    http_response_code(400);
    echo json_encode(['error' => 'Email et mot de passe requis']);
    exit();
}

$stmt = $conn->prepare('SELECT id, email, password, prenom, nom, adresse, ville, code_postal, telephone, role FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user || !password_verify($password, $user['password'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Email ou mot de passe incorrect']);
    exit();
}

$token = generateJWT([
    'user_id' => (int) $user['id'],
    'email'   => $user['email'],
    'role'    => $user['role'],
]);

unset($user['password']);
$user['id'] = (int) $user['id'];

echo json_encode([
    'token' => $token,
    'user'  => $user,
]);
