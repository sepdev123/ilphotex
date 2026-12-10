<?php
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';

$email = strtolower(trim((string)getenv('SUPER_ADMIN_EMAIL')));
$password = (string)getenv('SUPER_ADMIN_PASSWORD');
$name = trim((string)(getenv('SUPER_ADMIN_NAME') ?: 'Super Administrator'));

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    throw new InvalidArgumentException('Set SUPER_ADMIN_EMAIL to a valid email address.');
}
if (strlen($password) < 8 || !preg_match('/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/', $password)) {
    throw new InvalidArgumentException('SUPER_ADMIN_PASSWORD must be at least 8 characters and contain uppercase, lowercase, and a number.');
}
if (strlen($name) < 2 || strlen($name) > 100) {
    throw new InvalidArgumentException('SUPER_ADMIN_NAME must be between 2 and 100 characters.');
}

$roleColumn = db_one(
    "SELECT COLUMN_TYPE FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='users' AND COLUMN_NAME='role'"
);
if (!isset($roleColumn['COLUMN_TYPE'])) {
    throw new RuntimeException('The users.role column is unavailable. Import database.sql first.');
}
foreach (['super_admin', 'customer_support', 'marketing', 'developer'] as $requiredRole) {
    if (!str_contains($roleColumn['COLUMN_TYPE'], "'{$requiredRole}'")) {
        throw new RuntimeException('Run database/migrations/add-company-staff-roles.sql before creating the account.');
    }
}
if (db_one('SELECT id FROM users WHERE email=?', [$email])) {
    throw new RuntimeException('That email is already registered; no account or password was changed.');
}

db_insert(
    'INSERT INTO users (name,email,password,role,status) VALUES (?,?,?,?,?)',
    [$name, $email, hash_password($password), 'super_admin', 'active']
);

fwrite(STDOUT, "Super Admin account created. Login will require email OTP verification.\n");
