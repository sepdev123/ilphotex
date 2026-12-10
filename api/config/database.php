<?php
declare(strict_types=1);

function api_local_config(): array
{
    $localConfig = __DIR__ . '/local.php';
    $local = is_file($localConfig) ? require $localConfig : [];
    if (!is_array($local)) {
        throw new RuntimeException('api/config/local.php must return a configuration array.');
    }
    $envPath = __DIR__ . '/.env';
    if (is_file($envPath)) {
        foreach (file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
            $line = trim($line);
            if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) continue;
            [$key, $value] = explode('=', $line, 2);
            $key = trim($key);
            $value = trim(trim($value), "\"'");
            if ($key !== '' && getenv($key) === false) putenv($key . '=' . $value);
        }
    }
    foreach ([
        'jwt_secret' => 'JWT_SECRET',
        'mail_from' => 'SMTP_FROM',
        'mail_from_name' => 'SMTP_FROM_NAME',
        'smtp_host' => 'SMTP_HOST',
        'smtp_port' => 'SMTP_PORT',
        'smtp_secure' => 'SMTP_SECURE',
        'smtp_user' => 'SMTP_USER',
        'smtp_password' => 'SMTP_PASSWORD',
        'client_url' => 'CLIENT_URL',
    ] as $key => $environmentKey) {
        if (!empty($local[$key]) && !getenv($environmentKey)) {
            putenv($environmentKey . '=' . $local[$key]);
        }
    }
    return $local;
}

function db(): PDO
{
    static $connection = null;
    if ($connection instanceof PDO) {
        return $connection;
    }

    $local = api_local_config();
    $host = $local['host'] ?? (getenv('DB_HOST') ?: 'localhost');
    $port = $local['port'] ?? (getenv('DB_PORT') ?: '3306');
    $name = $local['name'] ?? (getenv('DB_NAME') ?: '');
    $user = $local['user'] ?? (getenv('DB_USER') ?: '');
    $password = $local['password'] ?? (getenv('DB_PASSWORD') ?: '');

    if ($name === '' || $user === '') {
        throw new RuntimeException('Database credentials are not configured.');
    }

    $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', $host, $port, $name);
    $connection = new PDO($dsn, $user, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    return $connection;
}

function db_all(string $sql, array $params = []): array
{
    $statement = db()->prepare($sql);
    $statement->execute($params);
    return $statement->fetchAll();
}

function db_one(string $sql, array $params = []): ?array
{
    $statement = db()->prepare($sql);
    $statement->execute($params);
    $row = $statement->fetch();
    return $row === false ? null : $row;
}

function db_exec(string $sql, array $params = []): int
{
    $statement = db()->prepare($sql);
    $statement->execute($params);
    return $statement->rowCount();
}

function db_insert(string $sql, array $params = []): string
{
    $statement = db()->prepare($sql);
    $statement->execute($params);
    return db()->lastInsertId();
}
