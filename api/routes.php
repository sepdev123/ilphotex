<?php
declare(strict_types=1);

require_once __DIR__ . '/routes/auth.php';
require_once __DIR__ . '/routes/academy.php';
require_once __DIR__ . '/config/mailer.php';
require_once __DIR__ . '/routes/customers.php';
require_once __DIR__ . '/routes/admin.php';
require_once __DIR__ . '/routes/quotations.php';
require_once __DIR__ . '/routes/transport.php';
require_once __DIR__ . '/routes/messages.php';
require_once __DIR__ . '/routes/support-requests.php';
require_once __DIR__ . '/routes/news-events.php';
require_once __DIR__ . '/routes/recent-documents.php';

function dispatch_api(string $method, string $path, array $body): void
{
    if ($method === 'GET' && $path === '/health') {
        json_response(['status' => 'ok', 'service' => 'ilphotex-backend', 'otpRoutes' => true, 'timestamp' => gmdate('c')]);
    }
    foreach ([
        'route_academy',
        'route_auth',
        'route_news_events',
        'route_recent_documents',
        'route_quotations',
        'route_customers',
        'route_support_requests',
        'route_admin',
        'route_transport',
        'route_messages',
    ] as $route) {
        if ($route($method, $path, $body)) return;
    }
    json_response(['message' => 'Route not found'], 404);
}
