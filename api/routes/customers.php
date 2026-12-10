<?php
declare(strict_types=1);

function route_customers(string $method, string $path, array $body): bool
{
    if (!str_starts_with($path, '/customers')) return false;

    if ($path === '/customers/notifications' && $method === 'GET') {
        $user = require_user();
        json_response(['notifications' => db_all('SELECT id,title,message,read_at,created_at FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50', [$user['id']])]);
    }

    if (preg_match('#^/customers/notifications/(\\d+)/read$#', $path, $match) && $method === 'PATCH') {
        $user = require_user();
        if (!db_exec('UPDATE notifications SET read_at = COALESCE(read_at,NOW()) WHERE id = ? AND user_id = ?', [(int)$match[1], $user['id']])) json_response(['message' => 'Notification not found'], 404);
        json_response(['message' => 'Notification marked as read']);
    }

    if ($path === '/customers/profile' && $method === 'GET') {
        $user = require_user();
        $customer = db_one("SELECT id,name,email,phone,avatar_path,role,created_at FROM users WHERE id = ? AND role='customer'", [$user['id']]);
        if (!$customer) json_response(['message' => 'Profile not found'], 404);
        json_response(['customer' => $customer]);
    }

    if ($path === '/customers/profile' && $method === 'PATCH') {
        $user = require_user();
        $name = trim((string)value($body, 'name', ''));
        $email = strtolower(trim((string)value($body, 'email', '')));
        $phone = trim((string)value($body, 'phone', ''));
        if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $phone === '') json_response(['message' => 'Name, email and phone are required'], 400);
        try {
            $changed = db_exec("UPDATE users SET name = ?,email = ?,phone = ? WHERE id = ? AND role='customer'", [$name, $email, $phone, $user['id']]);
        } catch (PDOException $error) {
            if ($error->getCode() === '23000') json_response(['message' => 'That email is already in use'], 409);
            throw $error;
        }
        if (!$changed) {
            $exists = db_one("SELECT id FROM users WHERE id = ? AND role='customer'", [$user['id']]);
            if (!$exists) json_response(['message' => 'Profile not found'], 404);
        }
        json_response(['message' => 'Profile updated', 'customer' => db_one('SELECT id,name,email,phone,avatar_path,role,created_at FROM users WHERE id = ?', [$user['id']])]);
    }

    if ($path === '/customers/profile/avatar' && $method === 'POST') {
        $user = require_user();
        $avatar = upload_file('avatar', 'avatars', ['image/jpeg', 'image/png', 'image/webp'], 5 * 1024 * 1024);
        if (!$avatar) json_response(['message' => 'Please upload a JPG, PNG or WebP image under 5MB.'], 400);
        if (!db_exec("UPDATE users SET avatar_path = ? WHERE id = ? AND role='customer'", [$avatar, $user['id']])) json_response(['message' => 'Profile not found'], 404);
        json_response(['message' => 'Profile photo updated', 'avatar_path' => $avatar]);
    }

    if ($path === '/customers/profile/password' && $method === 'PATCH') {
        $user = require_user();
        $current = (string)value($body, 'currentPassword', '');
        $new = (string)value($body, 'newPassword', '');
        if ($current === '' || strlen($new) < 8 || !preg_match('/(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)/', $new)) {
            json_response(['message' => 'New password must be 8+ characters with uppercase, lowercase and a number.'], 400);
        }
        $row = db_one("SELECT password FROM users WHERE id = ? AND role='customer'", [$user['id']]);
        if (!$row || !password_verify($current, $row['password'])) json_response(['message' => 'Current password is incorrect.'], 400);
        db_exec("UPDATE users SET password = ? WHERE id = ? AND role='customer'", [hash_password($new), $user['id']]);
        json_response(['message' => 'Password changed successfully.']);
    }

    if ($path === '/customers' && $method === 'GET') {
        require_admin_role(['customer_support']);
        $page = max(1, (int)($_GET['page'] ?? 1));
        $limit = min(100, max(1, (int)($_GET['limit'] ?? 20)));
        $search = trim((string)($_GET['search'] ?? ''));
        $params = [];
        $where = "u.role='customer'";
        if ($search !== '') {
            $where .= ' AND (u.name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)';
            $term = '%' . $search . '%';
            array_push($params, $term, $term, $term);
        }
        $params[] = $limit;
        $params[] = ($page - 1) * $limit;
        $customers = db_all("SELECT u.id,u.name,u.email,u.phone,u.role,u.created_at,COUNT(q.id) AS total_quotations FROM users u LEFT JOIN quotations q ON u.id=q.customer_id WHERE {$where} GROUP BY u.id ORDER BY u.created_at DESC LIMIT ? OFFSET ?", $params);
        $countParams = $search === '' ? [] : ['%' . $search . '%', '%' . $search . '%', '%' . $search . '%'];
        $count = db_one("SELECT COUNT(*) AS total FROM users WHERE role='customer'" . ($search === '' ? '' : ' AND (name LIKE ? OR email LIKE ? OR phone LIKE ?)'), $countParams);
        $total = (int)$count['total'];
        json_response(['customers' => $customers, 'pagination' => ['page' => $page, 'limit' => $limit, 'total' => $total, 'pages' => (int)ceil($total / $limit)]]);
    }

    if (preg_match('#^/customers/(\\d+)$#', $path, $match)) {
        $id = (int)$match[1];
        if ($method === 'GET') {
            require_admin_role(['customer_support']);
            $customer = db_one('SELECT id,name,email,phone,role,created_at FROM users WHERE id = ?', [$id]);
            if (!$customer) json_response(['message' => 'Customer not found'], 404);
            json_response(['customer' => $customer, 'quotations' => db_all('SELECT * FROM quotations WHERE customer_id = ? ORDER BY created_at DESC', [$id])]);
        }
        if ($method === 'PATCH') {
            require_admin_role([]);
            $count = db_exec('UPDATE users SET name = ?,email = ?,phone = ? WHERE id = ?', [value($body, 'name'), value($body, 'email'), value($body, 'phone'), $id]);
            if (!$count && !db_one('SELECT id FROM users WHERE id = ?', [$id])) json_response(['message' => 'Customer not found'], 404);
            json_response(['message' => 'Customer updated']);
        }
        if ($method === 'DELETE') {
            require_admin_role([]);
            if (!db_exec("DELETE FROM users WHERE id = ? AND role='customer'", [$id])) json_response(['message' => 'Customer not found'], 404);
            json_response(['message' => 'Customer deleted']);
        }
    }

    json_response(['message' => 'Route not found'], 404);
}
