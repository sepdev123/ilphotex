<?php
declare(strict_types=1);

function route_auth(string $method, string $path, array $body): bool
{
    if (!str_starts_with($path, '/auth/')) {
        return false;
    }

    if ($method === 'POST' && $path === '/auth/register') {
        $name = clean_text(value($body, 'name'), 100);
        $email = strtolower(clean_text(value($body, 'email'), 150));
        $phone = clean_text(value($body, 'phone'), 30);
        $password = (string)value($body, 'password', '');
        $role = value($body, 'role', 'customer');
        $accountType = value($body, 'account_type', 'individual');
        $errors = [];
        if ($role !== 'customer') $role = 'customer';
        if (strlen($name) < 2 || !preg_match("/^[a-zA-Z\\s'-]+$/", $name)) $errors[] = 'Name must contain at least 2 letters and only letters, spaces, hyphens, and apostrophes';
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Valid email is required';
        if (!preg_match('/^(\\+?250|0)?[7][0-9]{8}$/', $phone)) $errors[] = 'Valid Rwanda phone number is required (e.g., 0788123456)';
        $allowedAccountTypes = ['individual', 'business', 'school'];
        if (!in_array($accountType, $allowedAccountTypes, true)) $errors[] = 'Account type must be individual, business, or school';
        if ($accountType === 'business' && strlen(trim((string)value($body, 'business_name'))) < 2) $errors[] = 'Business name is required';
        if ($accountType === 'school' && strlen(trim((string)value($body, 'school_name'))) < 2) $errors[] = 'School name is required';
        if (strlen($password) < 8) $errors[] = 'Password must be at least 8 characters';
        if (!preg_match('/(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)/', $password)) $errors[] = 'Password must contain uppercase, lowercase, and a number';
        if ($errors) json_response(['message' => 'Validation failed', 'errors' => $errors], 400);
        $existing = db_one('SELECT id,status FROM users WHERE email = ?', [$email]);
        if ($existing) {
            if ($existing['status'] === 'inactive') {
                json_response(['message' => 'This email is already pending verification. Please finish the OTP step or contact support.'], 409);
            }
            json_response(['message' => 'Email already registered'], 409);
        }

        $id = db_insert(
            'INSERT INTO users (name,email,phone,password,role,status,account_type,business_name,school_name,province,district,sector,cell,latitude,longitude) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            [
                $name, $email, $phone, hash_password($password), $role, 'inactive', $accountType,
                value($body, 'business_name'), value($body, 'school_name'), value($body, 'province'),
                value($body, 'district'), value($body, 'sector'), value($body, 'cell'),
                value($body, 'latitude') === '' ? null : value($body, 'latitude'),
                value($body, 'longitude') === '' ? null : value($body, 'longitude'),
            ]
        );
        $user = [
            'id' => (int)$id, 'name' => $name, 'email' => $email, 'phone' => $phone,
            'role' => $role, 'status' => 'inactive', 'account_type' => $accountType,
            'business_name' => value($body, 'business_name'), 'school_name' => value($body, 'school_name'),
            'province' => value($body, 'province'), 'district' => value($body, 'district'),
            'sector' => value($body, 'sector'), 'cell' => value($body, 'cell'),
            'latitude' => value($body, 'latitude'), 'longitude' => value($body, 'longitude'),
        ];
        $challenge = create_otp($user, 'registration');
        if (!$challenge) {
            json_response(['message' => 'We could not send the verification code. Please try again later.'], 503);
        }
        json_response([
            'message' => "A verification code was sent to {$email}. Please confirm it to complete your registration.",
            'otpRequired' => true, 'challengeId' => (int)$challenge, 'email' => $email, 'user' => $user,
        ], 201);
    }

    if ($method === 'POST' && $path === '/auth/register/verify-otp') {
        $id = verify_otp(value($body, 'challengeId'), value($body, 'code'), 'registration');
        if (!$id) json_response(['message' => 'Invalid or expired verification code'], 400);
        if (!db_exec('UPDATE users SET status = ? WHERE id = ? AND status = ?', ['active', $id, 'inactive'])) {
            json_response(['message' => 'Registration record not found'], 404);
        }
        $user = db_one('SELECT id,name,email,phone,role,account_type,business_name,school_name,province,district,sector,cell,latitude,longitude,status FROM users WHERE id = ?', [$id]);
        json_response(['message' => 'Registration successful. Please sign in to continue.', 'user' => $user]);
    }

    if ($method === 'POST' && $path === '/auth/login') {
        $email = strtolower(trim((string)value($body, 'email', '')));
        $password = (string)value($body, 'password', '');
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
            json_response(['message' => 'Validation failed', 'errors' => ['Valid email and password are required']], 400);
        }
        $user = db_one('SELECT * FROM users WHERE email = ?', [$email]);
        if (!$user || !password_verify($password, $user['password'])) json_response(['message' => 'Invalid email or password'], 401);
        if ($user['status'] === 'inactive') json_response(['message' => 'This account is inactive. Please contact an administrator.'], 403);
        $challenge = create_otp($user, 'login');
        if (!$challenge) json_response(['message' => 'We could not send the verification code. Please try again later.'], 503);
        json_response(['message' => "A verification code was sent to {$user['email']}", 'otpRequired' => true, 'challengeId' => (int)$challenge, 'email' => $user['email']]);
    }

    if ($method === 'POST' && $path === '/auth/login/verify-otp') {
        $id = verify_otp(value($body, 'challengeId'), value($body, 'code'), 'login');
        if (!$id) json_response(['message' => 'Invalid or expired verification code'], 400);
        $user = db_one('SELECT id,name,email,phone,role,account_type,business_name,school_name,province,district,sector,cell,latitude,longitude FROM users WHERE id = ?', [$id]);
        if (!$user) json_response(['message' => 'Invalid or expired verification code'], 400);
        json_response(['message' => 'Login successful', 'token' => issue_token($user), 'user' => $user]);
    }

    if ($method === 'POST' && $path === '/auth/password/forgot') {
        $email = strtolower(trim((string)value($body, 'email', '')));
        $user = db_one('SELECT id,name,email FROM users WHERE email = ?', [$email]);
        if (!$user) json_response(['message' => 'No account was found with that email'], 404);
        $challenge = create_otp($user, 'password_reset');
        if (!$challenge) json_response(['message' => 'We could not send the password reset code. Please try again later.'], 503);
        json_response(['message' => "A password reset code was sent to {$email}", 'challengeId' => (int)$challenge, 'email' => $email]);
    }

    if ($method === 'POST' && $path === '/auth/password/reset') {
        $password = (string)value($body, 'password', '');
        if (!preg_match('/^\\d{6}$/', (string)value($body, 'code', '')) || strlen($password) < 8 || !preg_match('/(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)/', $password)) {
            json_response(['message' => 'Enter a valid OTP and a password with 8+ characters, uppercase, lowercase, and number'], 400);
        }
        $id = verify_otp(value($body, 'challengeId'), value($body, 'code'), 'password_reset');
        if (!$id) json_response(['message' => 'Invalid or expired verification code'], 400);
        db_exec('UPDATE users SET password = ? WHERE id = ?', [hash_password($password), $id]);
        json_response(['message' => 'Password changed successfully']);
    }

    if (in_array($path, ['/auth/me', '/auth/profile'], true) && $method === 'GET') {
        $user = require_user();
        $profile = db_one('SELECT id,name,email,phone,avatar_path,role,account_type,business_name,school_name,created_at FROM users WHERE id = ?', [$user['id']]);
        if (!$profile) json_response(['message' => 'User not found'], 404);
        json_response(['user' => $profile]);
    }

    if ($path === '/auth/profile' && $method === 'PATCH') {
        $user = require_user();
        $name = clean_text(value($body, 'name'), 100);
        $email = strtolower(clean_text(value($body, 'email'), 150));
        $phone = clean_text(value($body, 'phone'), 30);
        if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $phone === '') json_response(['message' => 'Name, email and phone are required'], 400);
        try {
            db_exec('UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?', [$name, $email, $phone, $user['id']]);
        } catch (PDOException $error) {
            if ($error->getCode() === '23000') json_response(['message' => 'That email is already in use'], 409);
            throw $error;
        }
        json_response(['message' => 'Profile updated', 'user' => db_one('SELECT id,name,email,phone,avatar_path,role,account_type,business_name,school_name,created_at FROM users WHERE id = ?', [$user['id']])]);
    }

    if ($path === '/auth/profile/avatar' && $method === 'POST') {
        $user = require_user();
        $avatar = upload_file('avatar', 'avatars', ['image/jpeg', 'image/png', 'image/webp'], 5 * 1024 * 1024);
        if (!$avatar) json_response(['message' => 'Please upload a JPG, PNG or WebP image under 5MB.'], 400);
        db_exec('UPDATE users SET avatar_path = ? WHERE id = ?', [$avatar, $user['id']]);
        json_response(['message' => 'Profile photo updated', 'avatar_path' => $avatar]);
    }

    if ($path === '/auth/profile/password' && $method === 'PATCH') {
        $user = require_user();
        $current = (string)value($body, 'currentPassword', '');
        $new = (string)value($body, 'newPassword', '');
        if ($current === '' || strlen($new) < 8 || !preg_match('/(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)/', $new)) {
            json_response(['message' => 'New password must be 8+ characters with uppercase, lowercase and a number.'], 400);
        }
        $row = db_one('SELECT password FROM users WHERE id = ?', [$user['id']]);
        if (!$row || !password_verify($current, $row['password'])) json_response(['message' => 'Current password is incorrect.'], 400);
        db_exec('UPDATE users SET password = ? WHERE id = ?', [hash_password($new), $user['id']]);
        json_response(['message' => 'Password changed successfully.']);
    }

    json_response(['message' => 'Route not found'], 404);
}

function create_otp(array $user, string $purpose): ?string
{
    $code = (string)random_int(100000, 999999);
    db_exec('UPDATE auth_otps SET used_at = NOW() WHERE user_id = ? AND purpose = ? AND used_at IS NULL', [$user['id'], $purpose]);
    $id = db_insert('INSERT INTO auth_otps (user_id,purpose,code_hash,expires_at) VALUES (?,?,?,DATE_ADD(NOW(), INTERVAL 10 MINUTE))', [
        $user['id'], $purpose, hash('sha256', $code),
    ]);
    if (!send_otp_email($user, $purpose, $code)) {
        db_exec('UPDATE auth_otps SET used_at = NOW() WHERE id = ?', [$id]);
        return null;
    }
    return $id;
}

function verify_otp(mixed $challenge, mixed $code, string $purpose): ?int
{
    if (!ctype_digit((string)$challenge) || !preg_match('/^\\d{6}$/', (string)$code)) return null;
    $row = db_one('SELECT * FROM auth_otps WHERE id = ? AND purpose = ? AND used_at IS NULL', [(int)$challenge, $purpose]);
    if (!$row || strtotime($row['expires_at']) < time() || (int)$row['attempts'] >= 5) return null;
    db_exec('UPDATE auth_otps SET attempts = attempts + 1 WHERE id = ?', [(int)$challenge]);
    if (!hash_equals($row['code_hash'], hash('sha256', (string)$code))) return null;
    db_exec('UPDATE auth_otps SET used_at = NOW() WHERE id = ?', [(int)$challenge]);
    return (int)$row['user_id'];
}
