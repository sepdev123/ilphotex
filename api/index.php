<?php
declare(strict_types=1);

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/lib/http.php';
require_once __DIR__ . '/routes.php';

api_local_config();
api_headers();

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

try {
    $path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
    $path = preg_replace('#^/api(?:/|$)#', '/', $path);
    $path = rtrim($path, '/') ?: '/';
    api_rate_limit($path);
    $body = request_body();
    dispatch_api($_SERVER['REQUEST_METHOD'] ?? 'GET', $path, $body);
} catch (Throwable $error) {
    error_log('ILPHOTEX API error: ' . $error->getMessage());
    json_response(['message' => 'Internal server error'], 500);
}
