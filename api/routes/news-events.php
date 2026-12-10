<?php
declare(strict_types=1);

function route_news_events(string $method, string $path, array $body): bool
{
    if ($path !== '/news-events' && !str_starts_with($path, '/news-events/')) return false;
    if ($path === '/news-events' && $method === 'GET') {
        $page = max(1, (int)($_GET['page'] ?? 1));
        $limit = min(20, max(1, (int)($_GET['limit'] ?? 20)));
        $rows = db_all('SELECT id,type,title,reference_code,excerpt,body,primary_photo,secondary_photos,video_path,published_at,created_at FROM news_events ORDER BY published_at DESC,id DESC LIMIT ? OFFSET ?', [$limit, ($page - 1) * $limit]);
        $total = (int)db_one('SELECT COUNT(*) AS total FROM news_events')['total'];
        json_response(['posts' => array_map('normalize_post', $rows), 'pagination' => ['page' => $page, 'limit' => $limit, 'total' => $total, 'pages' => (int)ceil($total / $limit)]]);
    }

    if (preg_match('#^/news-events/(\\d+)$#', $path, $match) && $method === 'GET') {
        $post = db_one('SELECT id,type,title,reference_code,excerpt,body,primary_photo,secondary_photos,video_path,published_at,created_at FROM news_events WHERE id=?', [(int)$match[1]]);
        if (!$post) json_response(['message' => 'Publication not found'], 404);
        json_response(['post' => normalize_post($post)]);
    }

    if ($path === '/news-events' && $method === 'POST') {
        $user = require_admin_role(['marketing']);
        $type = value($body, 'type');
        $title = trim((string)value($body, 'title', ''));
        $excerpt = trim((string)value($body, 'excerpt', ''));
        if (!in_array($type, ['UPDATE', 'TRAINING', 'EVENT', 'NEWS'], true) || $title === '' || $excerpt === '') json_response(['message' => 'Type, title and excerpt are required'], 400);
        $images = ['image/jpeg', 'image/png', 'image/webp'];
        $videos = ['video/mp4', 'video/webm', 'video/quicktime'];
        $primary = upload_file('primary_photo', 'news-events', $images, 50 * 1024 * 1024);
        $secondary = upload_multiple('secondary_photos', 'news-events', $images, 50 * 1024 * 1024, 10);
        $video = upload_file('video', 'news-events', $videos, 50 * 1024 * 1024);
        $publish = value($body, 'published_at');
        try {
            $date = $publish ? (new DateTimeImmutable((string)$publish))->format('Y-m-d H:i:s') : date('Y-m-d H:i:s');
        } catch (Throwable) {
            json_response(['message' => 'Invalid publication date'], 400);
        }
        $id = db_insert('INSERT INTO news_events (type,title,reference_code,excerpt,body,primary_photo,secondary_photos,video_path,published_at,created_by) VALUES (?,?,?,?,?,?,?,?,?,?)', [
            $type, clean_text($title, 255), trim((string)value($body, 'reference_code', '')) ?: null, clean_text($excerpt, 20000),
            trim((string)value($body, 'body', '')) ?: null, $primary,
            $secondary ? json_encode($secondary, JSON_UNESCAPED_SLASHES) : json_encode([]),
            $video, $date, $user['id'],
        ]);
        json_response(['message' => 'Publication created', 'id' => (int)$id], 201);
    }

    if (preg_match('#^/news-events/(\\d+)$#', $path, $match) && $method === 'DELETE') {
        require_admin_role(['marketing']);
        $id = (int)$match[1];
        $post = db_one('SELECT primary_photo,secondary_photos,video_path FROM news_events WHERE id=?', [$id]);
        if (!$post) json_response(['message' => 'Publication not found'], 404);
        db_exec('DELETE FROM news_events WHERE id=?', [$id]);
        $files = array_merge([$post['primary_photo'], $post['video_path']], decode_json_array($post['secondary_photos']));
        $uploadRoot = realpath(dirname(__DIR__, 2) . '/uploads/news-events');
        foreach ($files as $file) {
            if (!is_string($file) || !str_starts_with($file, '/uploads/news-events/')) continue;
            $candidate = dirname(__DIR__, 2) . $file;
            $real = realpath($candidate);
            if ($uploadRoot && $real && str_starts_with($real, $uploadRoot . DIRECTORY_SEPARATOR) && is_file($real)) {
                if (!unlink($real)) error_log('Unable to remove deleted news-event upload: ' . $real);
            }
        }
        json_response(['message' => 'Publication deleted']);
    }

    json_response(['message' => 'Route not found'], 404);
}

function normalize_post(array $post): array
{
    $post['secondary_photos'] = decode_json_array($post['secondary_photos'] ?? null);
    return $post;
}
