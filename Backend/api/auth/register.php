<?php
require_once __DIR__ . '/../../config/headers.php';
require_once __DIR__ . '/../../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée']);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);

$email    = trim($input['email'] ?? '');
$password = $input['password'] ?? '';
$prenom   = trim($input['prenom'] ?? '');
$nom      = trim($input['nom'] ?? '');
$adresse  = trim($input['adresse'] ?? '');
$ville    = trim($input['ville'] ?? '');
$codePostal = trim($input['code_postal'] ?? '');
$telephone  = trim($input['telephone'] ?? '');

// Validation
if (!$email || !$password || !$prenom || !$nom) {
    http_response_code(400);
    echo json_encode(['error' => 'Email, mot de passe, prénom et nom sont requis']);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Email invalide']);
    exit();
}

if (strlen($password) < 6) {
    http_response_code(400);
    echo json_encode(['error' => 'Le mot de passe doit contenir au moins 6 caractères']);
    exit();
}

// Check if email already exists
$stmt = $conn->prepare('SELECT id FROM users WHERE email = ?');
$stmt->execute([$email]);
if ($stmt->fetch()) {
    http_response_code(409);
    echo json_encode(['error' => 'Un compte avec cet email existe déjà']);
    exit();
}

// Hash password and insert
$hash = password_hash($password, PASSWORD_BCRYPT);

$stmt = $conn->prepare(
    'INSERT INTO users (email, password, prenom, nom, adresse, ville, code_postal, telephone) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
);
$stmt->execute([$email, $hash, $prenom, $nom, $adresse ?: null, $ville ?: null, $codePostal ?: null, $telephone ?: null]);

$userId = (int) $conn->lastInsertId();

// Generate JWT
require_once __DIR__ . '/../../config/jwt.php';

$token = generateJWT([
    'user_id' => $userId,
    'email'   => $email,
    'role'    => 'user',
]);

echo json_encode([
    'token' => $token,
    'user'  => [
        'id'      => $userId,
        'email'   => $email,
        'prenom'  => $prenom,
        'nom'     => $nom,
        'adresse' => $adresse ?: null,
        'ville'   => $ville ?: null,
        'code_postal' => $codePostal ?: null,
        'telephone'   => $telephone ?: null,
        'role'    => 'user',
    ],
]);
