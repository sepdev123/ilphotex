<?php
declare(strict_types=1);

function api_headers(): void
{
    header_remove('X-Powered-By');
    header('Content-Type: application/json; charset=utf-8');
    header('X-Frame-Options: DENY');
    header('X-Content-Type-Options: nosniff');
    header('X-XSS-Protection: 1; mode=block');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    header("Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:");
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = getenv('CLIENT_URL') ?: '';
    if ($origin !== '' && $allowed !== '' && hash_equals($allowed, $origin)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Allow-Credentials: true');
        header('Vary: Origin');
    }
    header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-CSRF-Token, X-Requested-With');
}

function api_rate_limit(string $path): void
{
    $rules = [['api', 300, 'Too many requests from this IP, please try again later.']];
    if (in_array($path, ['/auth/login', '/auth/register', '/academy/login', '/academy/apply'], true)) {
        $rules[] = ['auth', 10, 'Too many login attempts, please try again after 15 minutes.'];
    }
    if ($path === '/support-requests') {
        $rules[] = ['support-requests', 10, 'Wohereje ubusabe bwinshi. Ongera ugerageze nyuma y’igihe gito.'];
    }

    foreach ($rules as [$group, $limit, $message]) {
        $identity = hash('sha256', $group . '|' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
        $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'ilphotex-rate-' . $identity;
        $handle = fopen($file, 'c+');
        if ($handle === false) throw new RuntimeException('Unable to access API rate-limit storage.');
        try {
            if (!flock($handle, LOCK_EX)) throw new RuntimeException('Unable to lock API rate-limit storage.');
            $stored = json_decode(stream_get_contents($handle), true);
            $window = intdiv(time(), 900);
            $count = is_array($stored) && ($stored['window'] ?? null) === $window ? (int)$stored['count'] : 0;
            if ($count >= $limit) {
                header('Retry-After: ' . (900 - (time() % 900)));
                json_response(['message' => $message], 429);
            }
            rewind($handle);
            ftruncate($handle, 0);
            fwrite($handle, json_encode(['window' => $window, 'count' => $count + 1]));
            fflush($handle);
            chmod($file, 0600);
        } finally {
            flock($handle, LOCK_UN);
            fclose($handle);
        }
    }
}

function json_response(array $data, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function request_body(): array
{
    if (str_contains(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
        $input = file_get_contents('php://input');
        if ($input === false || $input === '') {
            return [];
        }
        $data = json_decode($input, true);
        if (!is_array($data)) {
            json_response(['message' => 'Invalid JSON body'], 400);
        }
        return $data;
    }
    return $_POST;
}

function api_user(): ?array
{
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!preg_match('/^Bearer\s+([A-Za-z0-9._-]+)$/', $header, $matches)) {
        return null;
    }
    $parts = explode('.', $matches[1]);
    $secret = getenv('JWT_SECRET') ?: '';
    if (count($parts) !== 3 || $secret === '') {
        return null;
    }
    $expected = rtrim(strtr(base64_encode(hash_hmac('sha256', $parts[0] . '.' . $parts[1], $secret, true)), '+/', '-_'), '=');
    if (!hash_equals($expected, $parts[2])) {
        return null;
    }
    $payloadPart = strtr($parts[1], '-_', '+/');
    $payloadPart .= str_repeat('=', (4 - strlen($payloadPart) % 4) % 4);
    $payload = json_decode(base64_decode($payloadPart), true);
    if (!is_array($payload) || !isset($payload['id'], $payload['exp']) || $payload['exp'] < time()) {
        return null;
    }
    return $payload;
}

function require_user(): array
{
    $claims = api_user();
    if (!$claims || ($claims['token_type'] ?? 'user') !== 'user') {
        $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
        json_response(['message' => $header === '' ? 'Authentication required' : 'Invalid or expired token'], 401);
    }
    $user = db_one(
        'SELECT id,name,email,phone,role,status,account_type,business_name,school_name,province,district,sector,cell,latitude,longitude FROM users WHERE id=?',
        [$claims['id']]
    );
    if (!$user) json_response(['message' => 'User account not found'], 401);
    if ($user['status'] !== 'active') json_response(['message' => 'This account is inactive. Please contact an administrator.'], 403);
    return $user;
}

function require_admin(): array
{
    $user = require_user();
    if (!in_array($user['role'] ?? '', ['admin', 'super_admin', 'customer_support', 'marketing', 'developer'], true)) {
        json_response(['message' => 'Admin access required'], 403);
    }
    return $user;
}

function require_admin_role(array $roles): array
{
    $user = require_admin();
    $role = $user['role'] === 'admin' ? 'customer_support' : $user['role'];
    if ($role !== 'super_admin' && !in_array($role, $roles, true)) {
        json_response(['message' => 'You do not have permission to access this resource'], 403);
    }
    return $user;
}

function require_super_admin(): array
{
    $user = require_user();
    if (($user['role'] ?? '') !== 'super_admin') {
        json_response(['message' => 'Super Admin access required'], 403);
    }
    return $user;
}

function require_academy_user(): array
{
    $claims = api_user();
    if (!$claims || ($claims['token_type'] ?? '') !== 'academy') {
        json_response(['message' => 'Academy login required'], 401);
    }
    $user = db_one(
        'SELECT id,first_name,last_name,username,email,phone,application_type,institution_name,academic_level,specialization,start_date,end_date,campus,has_school,has_computer,guardian_contact,status,review_note,created_at FROM academy_applications WHERE id=?',
        [$claims['id']]
    );
    if (!$user) json_response(['message' => 'Academy account not found'], 401);
    return $user;
}

function issue_token(array $claims): string
{
    $secret = getenv('JWT_SECRET') ?: '';
    if (strlen($secret) < 32) {
        throw new RuntimeException('JWT_SECRET must be configured with at least 32 characters.');
    }
    $expiresIn = getenv('JWT_EXPIRES_IN') ?: '24h';
    if (!preg_match('/^(\d+)([smhd])$/', $expiresIn, $match)) {
        throw new RuntimeException('JWT_EXPIRES_IN must be a duration such as 4h or 1d.');
    }
    $unitSeconds = ['s' => 1, 'm' => 60, 'h' => 3600, 'd' => 86400];
    $expiration = time() + (int)$match[1] * $unitSeconds[$match[2]];
    $header = rtrim(strtr(base64_encode(json_encode(['typ' => 'JWT', 'alg' => 'HS256'])), '+/', '-_'), '=');
    $payload = rtrim(strtr(base64_encode(json_encode($claims + ['iat' => time(), 'exp' => $expiration])), '+/', '-_'), '=');
    $signature = rtrim(strtr(base64_encode(hash_hmac('sha256', $header . '.' . $payload, $secret, true)), '+/', '-_'), '=');
    return $header . '.' . $payload . '.' . $signature;
}

function upload_file(string $field, string $folder, array $mimeTypes, int $maxBytes): ?string
{
    if (!isset($_FILES[$field]) || $_FILES[$field]['error'] === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    $file = $_FILES[$field];
    if ($file['error'] !== UPLOAD_ERR_OK || $file['size'] > $maxBytes || !is_uploaded_file($file['tmp_name'])) {
        json_response(['message' => 'Invalid upload or file exceeds the allowed size.'], 400);
    }
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    if (!mime_allowed($mime, $mimeTypes)) {
        json_response(['message' => 'Unsupported upload type.'], 400);
    }
    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $directory = dirname(__DIR__, 2) . '/uploads/' . $folder;
    if (!is_dir($directory) && !mkdir($directory, 0750, true) && !is_dir($directory)) {
        throw new RuntimeException('Unable to create upload directory.');
    }
    $filename = bin2hex(random_bytes(16)) . ($extension !== '' ? '.' . preg_replace('/[^a-z0-9]/', '', $extension) : '');
    if (!move_uploaded_file($file['tmp_name'], $directory . '/' . $filename)) {
        throw new RuntimeException('Unable to save uploaded file.');
    }
    return '/uploads/' . $folder . '/' . $filename;
}

function upload_multiple(string $field, string $folder, array $mimeTypes, int $maxBytes, int $maxFiles): array
{
    if (!isset($_FILES[$field])) return [];
    $files = $_FILES[$field];
    if (!is_array($files['name'])) {
        foreach (['name', 'type', 'tmp_name', 'error', 'size'] as $key) $files[$key] = [$files[$key]];
    }
    if (count($files['name']) > $maxFiles) json_response(['message' => 'Too many uploaded files.'], 400);
    $paths = [];
    for ($index = 0; $index < count($files['name']); $index++) {
        if ($files['error'][$index] === UPLOAD_ERR_NO_FILE) continue;
        if ($files['error'][$index] !== UPLOAD_ERR_OK || $files['size'][$index] > $maxBytes || !is_uploaded_file($files['tmp_name'][$index])) {
            json_response(['message' => 'Invalid upload or file exceeds the allowed size.'], 400);
        }
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($files['tmp_name'][$index]);
        if (!mime_allowed($mime, $mimeTypes)) json_response(['message' => 'Unsupported upload type.'], 400);
        $extension = strtolower(pathinfo($files['name'][$index], PATHINFO_EXTENSION));
        $directory = dirname(__DIR__, 2) . '/uploads/' . $folder;
        if (!is_dir($directory) && !mkdir($directory, 0750, true) && !is_dir($directory)) {
            throw new RuntimeException('Unable to create upload directory.');
        }
        $filename = bin2hex(random_bytes(16)) . ($extension !== '' ? '.' . preg_replace('/[^a-z0-9]/', '', $extension) : '');
        if (!move_uploaded_file($files['tmp_name'][$index], $directory . '/' . $filename)) throw new RuntimeException('Unable to save uploaded file.');
        $paths[] = '/uploads/' . $folder . '/' . $filename;
    }
    return $paths;
}

function mime_allowed(string $mime, array $allowedTypes): bool
{
    foreach ($allowedTypes as $allowed) {
        if ($mime === $allowed) return true;
        if (str_ends_with($allowed, '/*') && str_starts_with($mime, substr($allowed, 0, -1))) return true;
    }
    return false;
}

function value(array $data, string $key, mixed $default = null): mixed
{
    return array_key_exists($key, $data) ? $data[$key] : $default;
}

function clean_text(mixed $value, int $max = 5000): string
{
    $text = trim((string)$value);
    return function_exists('mb_substr') ? mb_substr($text, 0, $max) : substr($text, 0, $max);
}

function hash_password(string $password): string
{
    $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
    if ($hash === false) throw new RuntimeException('Unable to hash password.');
    return $hash;
}

function uploaded_mime(string $publicPath): ?string
{
    $filePath = dirname(__DIR__, 2) . $publicPath;
    return is_file($filePath) ? (new finfo(FILEINFO_MIME_TYPE))->file($filePath) : null;
}
