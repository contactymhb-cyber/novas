<?php

/**
 * Authentication middleware helpers.
 * Requires jwt.php to be loaded first.
 */

function requireAuth(): array
{
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';

    // Fallback: Apache with mod_php sometimes only exposes via apache_request_headers()
    if ($header === '' && function_exists('apache_request_headers')) {
        $apacheHeaders = apache_request_headers();
        $header = $apacheHeaders['Authorization'] ?? $apacheHeaders['authorization'] ?? '';
    }

    if (!preg_match('/^Bearer\s+(.+)$/', $header, $matches)) {
        http_response_code(401);
        echo json_encode(['error' => 'Token manquant']);
        exit();
    }

    $payload = verifyJWT($matches[1]);
    if (!$payload) {
        http_response_code(401);
        echo json_encode(['error' => 'Token invalide ou expiré']);
        exit();
    }

    return $payload;
}

function requireAdmin(): array
{
    $user = requireAuth();
    if (($user['role'] ?? '') !== 'admin') {
        http_response_code(403);
        echo json_encode(['error' => 'Accès réservé aux administrateurs']);
        exit();
    }
    return $user;
}
