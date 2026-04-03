<?php

// Load .env for CORS origin
$envFile = __DIR__ . '/../.env';
if (file_exists($envFile)) {
    foreach (file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#') continue;
        if (strpos($line, '=') === false) continue;
        [$key, $value] = explode('=', $line, 2);
        if (!isset($_ENV[trim($key)])) {
            $_ENV[trim($key)] = trim($value);
        }
    }
}

$allowedOrigins = array_filter(array_map('trim', explode(',', $_ENV['CORS_ORIGIN'] ?? 'http://localhost:5173,http://localhost')));

$requestOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';
// Allow any localhost port in development
$isLocalhost = (bool) preg_match('#^https?://localhost(:\d+)?$#', $requestOrigin);
$corsOrigin = ($isLocalhost || in_array($requestOrigin, $allowedOrigins, true)) ? $requestOrigin : $allowedOrigins[0];

header("Access-Control-Allow-Origin: $corsOrigin");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

// Security headers
header("X-Content-Type-Options: nosniff");
header("X-Frame-Options: DENY");
header("X-XSS-Protection: 0");
header("Strict-Transport-Security: max-age=31536000; includeSubDomains");
header("Referrer-Policy: strict-origin-when-cross-origin");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// CSRF mitigation: validate Origin header on state-changing requests
if (in_array($_SERVER['REQUEST_METHOD'], ['POST', 'PUT', 'DELETE'], true)) {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '' && $origin !== $corsOrigin) {
        http_response_code(403);
        echo json_encode(['error' => 'Forbidden']);
        exit();
    }
}
