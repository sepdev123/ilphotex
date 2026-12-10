<?php
declare(strict_types=1);

$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/');

if (str_starts_with($path, '/uploads/')) {
    $relativePath = str_replace('/', DIRECTORY_SEPARATOR, substr($path, strlen('/uploads/')));
    $uploadRoot = realpath(dirname(__DIR__) . '/uploads');
    $uploadRoots = $uploadRoot === false ? [] : [$uploadRoot];

    $requestedFile = false;
    foreach ($uploadRoots as $root) {
        $candidate = realpath($root . DIRECTORY_SEPARATOR . $relativePath);
        if ($candidate !== false
            && str_starts_with($candidate, $root . DIRECTORY_SEPARATOR)
            && is_file($candidate)) {
            $requestedFile = $candidate;
            break;
        }
    }

    if ($requestedFile !== false) {
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($requestedFile);
        $inlineTypes = ['application/pdf', 'image/gif', 'image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/quicktime', 'video/webm'];
        $inline = in_array($mime, $inlineTypes, true);
        header('Content-Type: ' . ($inline ? $mime : 'application/octet-stream'));
        header('Content-Disposition: ' . ($inline ? 'inline' : 'attachment'));
        header('Content-Length: ' . filesize($requestedFile));
        header('X-Content-Type-Options: nosniff');
        readfile($requestedFile);
        exit;
    }
}

require __DIR__ . '/index.php';