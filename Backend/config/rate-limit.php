<?php

/**
 * File-based rate limiter.
 *
 * Limits requests per IP. If the limit is exceeded the client is blocked
 * for a cooldown period (default 5 minutes).
 *
 * Storage: /tmp/rate_limit/ (one JSON file per hashed IP).
 */

function checkRateLimit(int $maxRequests = 30, int $windowSeconds = 60, int $blockSeconds = 300): void
{
    // Use forwarded IP if behind a trusted proxy, otherwise REMOTE_ADDR
    $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    // Take only the first IP if multiple are chained
    if (str_contains($ip, ',')) {
        $ip = trim(explode(',', $ip)[0]);
    }
    $key = hash('sha256', $ip);

    $dir = sys_get_temp_dir() . '/alkebulan_rate_limit';
    if (!is_dir($dir)) {
        mkdir($dir, 0700, true);
    }

    $file = $dir . '/' . $key . '.json';
    $now  = time();

    $data = ['requests' => [], 'blocked_until' => 0];
    if (file_exists($file)) {
        $raw = file_get_contents($file);
        if ($raw !== false) {
            $parsed = json_decode($raw, true);
            if (is_array($parsed)) {
                $data = $parsed;
            }
        }
    }

    // Check if currently blocked
    if ($data['blocked_until'] > $now) {
        $retryAfter = $data['blocked_until'] - $now;
        http_response_code(429);
        header("Retry-After: $retryAfter");
        echo json_encode(['error' => 'Too many requests. Please try again later.']);
        exit;
    }

    // Purge requests outside the time window
    $data['requests'] = array_values(array_filter(
        $data['requests'],
        fn($ts) => $ts > ($now - $windowSeconds)
    ));

    // Check if limit is exceeded
    if (count($data['requests']) >= $maxRequests) {
        $data['blocked_until'] = $now + $blockSeconds;
        $data['requests'] = []; // Reset window for the block period
        file_put_contents($file, json_encode($data), LOCK_EX);

        http_response_code(429);
        header("Retry-After: $blockSeconds");
        echo json_encode(['error' => 'Too many requests. You have been blocked for 5 minutes.']);
        exit;
    }

    // Record this request
    $data['requests'][] = $now;
    file_put_contents($file, json_encode($data), LOCK_EX);
}
