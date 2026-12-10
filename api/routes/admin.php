<?php
declare(strict_types=1);

function admin_employee_role_schema_ready(): bool
{
    $column = db_one(
        "SELECT COLUMN_TYPE FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='users' AND COLUMN_NAME='role'"
    );
    if (!isset($column['COLUMN_TYPE'])) return false;
    foreach (['super_admin', 'customer_support', 'marketing', 'developer'] as $role) {
        if (!str_contains($column['COLUMN_TYPE'], "'{$role}'")) return false;
    }
    return true;
}

function route_admin(string $method, string $path, array $body): bool
{
    if (!str_starts_with($path, '/admin')) return false;

    if ($path === '/admin/departments' && $method === 'GET') {
        require_admin_role(['marketing', 'developer']);
        json_response(['departments' => db_all('SELECT * FROM departments ORDER BY name')]);
    }
    if (preg_match('#^/admin/departments/(\d+)$#', $path, $match) && $method === 'PATCH') {
        require_admin_role(['marketing', 'developer']);
        $id = (int)$match[1];
        $name = trim((string)value($body, 'name', ''));
        $slug = strtolower(trim((string)value($body, 'slug', '')));
        $description = trim((string)value($body, 'description', ''));
        $color = trim((string)value($body, 'color', ''));
        if ($name === '' || !preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug)) json_response(['message' => 'A category name and valid slug are required'], 400);
        if ($color !== '' && !preg_match('/^#[0-9a-fA-F]{6}$/', $color)) json_response(['message' => 'Color must be a six-digit hex value'], 400);
        try {
            db_exec('UPDATE departments SET name=?,slug=?,description=?,color=? WHERE id=?', [$name, $slug, $description ?: null, $color ?: null, $id]);
        } catch (PDOException $error) {
            if ($error->getCode() === '23000') json_response(['message' => 'That category slug is already in use'], 409);
            throw $error;
        }
        $department = db_one('SELECT * FROM departments WHERE id=?', [$id]);
        if (!$department) json_response(['message' => 'Category not found'], 404);
        json_response(['department' => $department]);
    }
    if ($path === '/admin/services' && $method === 'POST') {
        require_admin_role(['marketing', 'developer']);
        $name = trim((string)value($body, 'name', ''));
        $departmentId = filter_var(value($body, 'department_id'), FILTER_VALIDATE_INT);
        $description = trim((string)value($body, 'description', ''));
        if ($name === '' || !$departmentId || !db_one('SELECT id FROM departments WHERE id=?', [$departmentId])) {
            json_response(['message' => 'Service name and valid category are required'], 400);
        }
        $id = db_insert('INSERT INTO services (name,department_id,description) VALUES (?,?,?)', [$name, $departmentId, $description ?: null]);
        json_response(['service' => db_one('SELECT * FROM services WHERE id=?', [(int)$id])], 201);
    }
    if (preg_match('#^/admin/services/(\\d+)$#', $path, $match) && $method === 'GET') {
        require_admin_role(['marketing', 'developer']);
        json_response(['services' => db_all('SELECT * FROM services WHERE department_id = ? ORDER BY name', [(int)$match[1]])]);
    }
    if (preg_match('#^/admin/services/(\d+)$#', $path, $match) && $method === 'PATCH') {
        require_admin_role(['marketing', 'developer']);
        $id = (int)$match[1];
        $updates = [];
        $params = [];
        if (array_key_exists('is_available', $body)) {
            if (!is_bool($body['is_available'])) json_response(['message' => 'Availability must be true or false'], 400);
            $updates[] = 'is_available=?';
            $params[] = $body['is_available'] ? 1 : 0;
        }
        if (array_key_exists('estimated_duration_minutes', $body)) {
            $duration = $body['estimated_duration_minutes'];
            if ($duration !== null && (!filter_var($duration, FILTER_VALIDATE_INT) || (int)$duration < 1 || (int)$duration > 65535)) {
                json_response(['message' => 'Duration must be between 1 and 65535 minutes'], 400);
            }
            $updates[] = 'estimated_duration_minutes=?';
            $params[] = $duration === null ? null : (int)$duration;
        }
        if (!$updates) json_response(['message' => 'No supported service fields were provided'], 400);
        $params[] = $id;
        db_exec('UPDATE services SET ' . implode(',', $updates) . ' WHERE id=?', $params);
        $service = db_one('SELECT * FROM services WHERE id=?', [$id]);
        if (!$service) json_response(['message' => 'Service not found'], 404);
        json_response(['service' => $service]);
    }
    if ($path === '/admin/orders' && $method === 'GET') {
        require_admin_role([]);
        json_response([
            'orders' => db_all('SELECT o.*,q.request_number,q.reference_code,q.customer_name,q.specific_service,q.service_name FROM orders o JOIN quotations q ON q.id=o.quotation_id ORDER BY o.created_at DESC'),
            'projects' => db_all('SELECT p.*,o.order_number,q.customer_name FROM projects p JOIN orders o ON o.id=p.order_id JOIN quotations q ON q.id=o.quotation_id ORDER BY p.created_at DESC'),
            'milestones' => db_all('SELECT m.*,p.name AS project_name,o.order_number FROM project_milestones m JOIN projects p ON p.id=m.project_id JOIN orders o ON o.id=p.order_id ORDER BY m.created_at DESC'),
            'eligibleQuotations' => db_all("SELECT q.id,q.request_number,q.reference_code,q.customer_name,q.specific_service,q.service_name FROM quotations q WHERE q.status='approved' AND NOT EXISTS (SELECT 1 FROM orders o WHERE o.quotation_id=q.id) ORDER BY q.created_at DESC"),
        ]);
    }
    if ($path === '/admin/orders' && $method === 'POST') {
        require_admin_role([]);
        $quotationId = filter_var(value($body, 'quotation_id'), FILTER_VALIDATE_INT);
        if (!$quotationId || $quotationId < 1) json_response(['message' => 'Select an approved quotation'], 400);
        $quotation = db_one('SELECT id,customer_id,status FROM quotations WHERE id=?', [$quotationId]);
        if (!$quotation || $quotation['status'] !== 'approved') json_response(['message' => 'Only approved quotations can become orders'], 400);
        if (db_one('SELECT id FROM orders WHERE quotation_id=?', [$quotationId])) json_response(['message' => 'An order already exists for this quotation'], 409);
        $number = 'ILP-ORD-' . date('Y') . '-' . strtoupper(bin2hex(random_bytes(3)));
        $id = db_insert('INSERT INTO orders (order_number,quotation_id,customer_id,status,total_amount,balance_due) VALUES (?,?,?,?,0,0)', [$number, $quotationId, $quotation['customer_id'], 'approved']);
        json_response(['order' => ['id' => (int)$id, 'order_number' => $number, 'quotation_id' => $quotationId, 'status' => 'approved']], 201);
    }
    if ($path === '/admin/projects' && $method === 'POST') {
        require_admin_role([]);
        $orderId = filter_var(value($body, 'order_id'), FILTER_VALIDATE_INT);
        $name = trim((string)value($body, 'name', ''));
        $startDate = value($body, 'start_date') ?: null;
        $dueDate = value($body, 'due_date') ?: null;
        if (!$orderId || $orderId < 1 || $name === '') json_response(['message' => 'Select an order and enter a project name'], 400);
        foreach ([$startDate, $dueDate] as $date) if ($date !== null && !preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)$date)) json_response(['message' => 'Enter valid project dates'], 400);
        if (!db_one('SELECT id FROM orders WHERE id=?', [$orderId])) json_response(['message' => 'Order not found'], 404);
        $id = db_insert('INSERT INTO projects (order_id,name,status,progress_percent,start_date,due_date) VALUES (?,?,?,?,?,?)', [$orderId, $name, 'planned', 0, $startDate, $dueDate]);
        json_response(['project' => ['id' => (int)$id, 'order_id' => $orderId, 'name' => $name, 'status' => 'planned', 'progress_percent' => 0, 'start_date' => $startDate, 'due_date' => $dueDate]], 201);
    }
    if (preg_match('#^/admin/projects/(\d+)/milestones$#', $path, $match) && $method === 'POST') {
        require_admin_role([]);
        $projectId = (int)$match[1];
        $title = trim((string)value($body, 'title', ''));
        $description = trim((string)value($body, 'description', ''));
        $dueDate = value($body, 'due_date') ?: null;
        if ($title === '') json_response(['message' => 'Milestone title is required'], 400);
        if ($dueDate !== null && !preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)$dueDate)) json_response(['message' => 'Enter a valid milestone date'], 400);
        if (!db_one('SELECT id FROM projects WHERE id=?', [$projectId])) json_response(['message' => 'Project not found'], 404);
        $id = db_insert('INSERT INTO project_milestones (project_id,title,description,due_date) VALUES (?,?,?,?)', [$projectId, $title, $description ?: null, $dueDate]);
        json_response(['milestone' => ['id' => (int)$id, 'project_id' => $projectId, 'title' => $title, 'description' => $description ?: null, 'due_date' => $dueDate, 'status' => 'planned']], 201);
    }
    if (preg_match('#^/admin/projects/(\d+)/milestones/(\d+)$#', $path, $match) && $method === 'PATCH') {
        require_admin_role([]);
        $projectId = (int)$match[1];
        $milestoneId = (int)$match[2];
        $updates = [];
        $params = [];

        if (array_key_exists('title', $body)) {
            $title = trim((string)$body['title']);
            if ($title === '') json_response(['message' => 'Milestone title is required'], 400);
            $updates[] = 'title=?';
            $params[] = $title;
        }
        if (array_key_exists('description', $body)) {
            $description = trim((string)$body['description']);
            $updates[] = 'description=?';
            $params[] = $description === '' ? null : $description;
        }
        if (array_key_exists('due_date', $body)) {
            $dueDate = $body['due_date'];
            if ($dueDate !== null && $dueDate !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)$dueDate)) json_response(['message' => 'Enter a valid milestone date'], 400);
            $updates[] = 'due_date=?';
            $params[] = $dueDate === null || $dueDate === '' ? null : $dueDate;
        }
        if (array_key_exists('status', $body)) {
            $status = (string)$body['status'];
            if (!in_array($status, ['planned', 'in_progress', 'completed', 'cancelled'], true)) json_response(['message' => 'Invalid milestone status'], 400);
            $updates[] = 'status=?';
            $params[] = $status;
        }
        if (!$updates) json_response(['message' => 'No milestone fields were provided'], 400);
        if (!db_one('SELECT id FROM project_milestones WHERE id=? AND project_id=?', [$milestoneId, $projectId])) json_response(['message' => 'Milestone not found for this project'], 404);
        $params[] = $milestoneId;
        db_exec('UPDATE project_milestones SET ' . implode(',', $updates) . ' WHERE id=?', $params);
        $milestone = db_one('SELECT * FROM project_milestones WHERE id=?', [$milestoneId]);
        json_response(['milestone' => $milestone]);
    }
    if (preg_match('#^/admin/projects/(\d+)/progress$#', $path, $match) && $method === 'PATCH') {
        require_admin_role([]);
        $progress = filter_var(value($body, 'progress_percent'), FILTER_VALIDATE_INT);
        $status = value($body, 'status');
        $allowedStatuses = ['planned', 'in_progress', 'review', 'completed', 'cancelled'];
        if ($progress === false || $progress < 0 || $progress > 100) json_response(['message' => 'Progress must be between 0 and 100'], 400);
        if ($status !== null && !in_array($status, $allowedStatuses, true)) json_response(['message' => 'Invalid project status'], 400);
        db_exec('UPDATE projects SET progress_percent=?,status=COALESCE(?,status) WHERE id=?', [$progress, $status, (int)$match[1]]);
        if (!db_one('SELECT id FROM projects WHERE id=?', [(int)$match[1]])) json_response(['message' => 'Project not found'], 404);
        json_response(['message' => 'Project progress updated', 'progress_percent' => $progress, 'status' => $status]);
    }
    if ($path === '/admin/users' && $method === 'GET') {
        require_super_admin();
        $search = trim((string)($_GET['search'] ?? ''));
        $role = (string)($_GET['role'] ?? 'all');
        $status = (string)($_GET['status'] ?? 'all');
        $clauses = [];
        $params = [];
        if ($search !== '') {
            $clauses[] = '(name LIKE ? OR email LIKE ? OR phone LIKE ?)';
            array_push($params, "%{$search}%", "%{$search}%", "%{$search}%");
        }
        if (in_array($role, ['admin', 'super_admin', 'customer', 'customer_support', 'marketing', 'developer'], true)) { $clauses[] = 'role = ?'; $params[] = $role; }
        if (in_array($status, ['active', 'inactive'], true)) { $clauses[] = 'status = ?'; $params[] = $status; }
        $where = $clauses ? ' WHERE ' . implode(' AND ', $clauses) : '';
        $users = db_all("SELECT id,name,email,phone,role,status,account_type,business_name,created_at FROM users{$where} ORDER BY created_at DESC", $params);
        $stats = db_one("SELECT COUNT(*) AS total,SUM(role='customer') AS customers,SUM(role IN ('admin','super_admin','customer_support','marketing','developer')) AS staff,SUM(status='inactive') AS inactive FROM users");
        json_response(['users' => $users, 'stats' => $stats]);
    }
    if (preg_match('#^/admin/users/(\d+)$#', $path, $match) && $method === 'GET') {
        require_super_admin();
        $user = db_one('SELECT id,name,email,phone,role,status,account_type,business_name,school_name,province,district,sector,cell,latitude,longitude,avatar_path,created_at,updated_at FROM users WHERE id=?', [(int)$match[1]]);
        if (!$user) json_response(['message' => 'User not found'], 404);
        json_response(['user' => $user]);
    }
    if ($path === '/admin/users' && $method === 'POST') {
        require_super_admin();
        $name = trim((string)value($body, 'name', ''));
        $email = strtolower(trim((string)value($body, 'email', '')));
        $password = (string)value($body, 'password', '');
        $phone = value($body, 'phone');
        $role = value($body, 'role', 'customer');
        $accountType = value($body, 'account_type', 'individual');
        $businessName = trim((string)value($body, 'business_name', ''));
        $assignableRoles = ['customer', 'customer_support', 'marketing', 'developer', 'super_admin'];
        if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '' || !in_array($role, $assignableRoles, true)) json_response(['message' => 'Name, email, password and valid role are required'], 400);
        if (in_array($role, ['customer_support', 'marketing', 'developer', 'super_admin'], true) && !admin_employee_role_schema_ready()) {
            json_response(['message' => 'Database update required: run database/migrations/add-company-staff-roles.sql'], 409);
        }
        if (strlen($password) < 8) json_response(['message' => 'Password must be at least 8 characters'], 400);
        try {
            $id = db_insert('INSERT INTO users (name,email,phone,password,role,status,account_type,business_name) VALUES (?,?,?,?,?,?,?,?)', [
                $name, $email, $phone, hash_password($password), $role, 'active',
                'individual',
                null,
            ]);
        } catch (PDOException $error) {
            if ($error->getCode() === '23000') json_response(['message' => 'Email is already registered'], 409);
            throw $error;
        }
        json_response(['user' => [
            'id' => (int)$id, 'name' => $name, 'email' => $email, 'phone' => $phone,
            'role' => $role, 'status' => 'active',
            'account_type' => 'individual',
            'business_name' => null,
        ]], 201);
    }
    if (preg_match('#^/admin/users/(\\d+)$#', $path, $match) && $method === 'PATCH') {
        $user = require_super_admin();
        $id = (int)$match[1];
        $role = value($body, 'role');
        $status = value($body, 'status');
        if ($role !== null && !in_array($role, ['admin', 'super_admin', 'customer', 'customer_support', 'marketing', 'developer'], true)) json_response(['message' => 'Invalid role'], 400);
        if ($role !== null && in_array($role, ['customer_support', 'marketing', 'developer', 'super_admin'], true) && !admin_employee_role_schema_ready()) {
            json_response(['message' => 'Database update required: run database/migrations/add-company-staff-roles.sql'], 409);
        }
        if ($id === (int)$user['id'] && $role !== null && $role !== $user['role']) json_response(['message' => 'You cannot change your own administrator role'], 400);
        if ($status !== null && !in_array($status, ['active', 'inactive'], true)) json_response(['message' => 'Invalid status'], 400);
        if ($id === (int)$user['id'] && $status === 'inactive') json_response(['message' => 'You cannot deactivate your own account'], 400);
        $existing = db_one('SELECT id,role,status,account_type,business_name FROM users WHERE id=?', [$id]);
        if (!$existing) json_response(['message' => 'User not found'], 404);
        if ($role === 'admin' && $existing['role'] !== 'admin') json_response(['message' => 'New users cannot be assigned the legacy Admin role'], 400);
        if (($existing['role'] === 'super_admin' || $role === 'super_admin') && $user['role'] !== 'super_admin') {
            json_response(['message' => 'Only a Super Admin can manage Super Admin accounts'], 403);
        }
        $removingActiveSuperAdmin = $existing['role'] === 'super_admin'
            && $existing['status'] === 'active'
            && (($role !== null && $role !== 'super_admin') || $status === 'inactive');
        if ($removingActiveSuperAdmin) {
            $activeSuperAdmins = db_one("SELECT COUNT(*) AS total FROM users WHERE role='super_admin' AND status='active'");
            if ((int)($activeSuperAdmins['total'] ?? 0) <= 1) {
                json_response(['message' => 'At least one active Super Admin account must remain'], 400);
            }
        }
        $accountType = value($body, 'account_type', $existing['account_type']);
        if (!in_array($accountType, ['individual', 'business', 'school'], true)) json_response(['message' => 'Invalid account type'], 400);
        $businessName = value($body, 'business_name', $existing['business_name']);
        if (!db_exec('UPDATE users SET role=COALESCE(?,role),account_type=?,business_name=?,status=COALESCE(?,status) WHERE id=?', [$role, $accountType, $businessName, $status, $id])) {
            if (!db_one('SELECT id FROM users WHERE id=?', [$id])) json_response(['message' => 'User not found'], 404);
        }
        json_response(['message' => 'User updated']);
    }
    if (preg_match('#^/admin/users/(\\d+)/reset-password$#', $path, $match) && $method === 'POST') {
        $admin = require_super_admin();
        $password = (string)value($body, 'password', '');
        if (strlen($password) < 8) json_response(['message' => 'Password must be at least 8 characters'], 400);
        $target = db_one('SELECT role FROM users WHERE id=?', [(int)$match[1]]);
        if (!$target) json_response(['message' => 'User not found'], 404);
        if ($target['role'] === 'super_admin' && $admin['role'] !== 'super_admin') {
            json_response(['message' => 'Only a Super Admin can reset a Super Admin password'], 403);
        }
        if (!db_exec("UPDATE users SET password=?,status='active' WHERE id=?", [hash_password($password), (int)$match[1]])) {
            if (!db_one('SELECT id FROM users WHERE id=?', [(int)$match[1]])) json_response(['message' => 'User not found'], 404);
        }
        json_response(['message' => 'Password reset successfully']);
    }
    if ($path === '/admin/notifications' && $method === 'GET') {
        require_super_admin();
        $unread = ($_GET['unread'] ?? 'all') === 'unread';
        $type = (string)($_GET['type'] ?? 'all');
        $where = [];
        $params = [];
        if ($unread) $where[] = 'n.read_at IS NULL';
        if ($type === 'customer') { $where[] = 'u.role = ?'; $params[] = $type; }
        if ($type === 'admin') $where[] = "u.role IN ('admin','super_admin')";
        $filter = $where ? ' WHERE ' . implode(' AND ', $where) : '';
        $notifications = db_all("SELECT n.id,n.title,n.message,n.read_at,n.created_at,u.name AS recipient_name,u.email AS recipient_email,u.role AS recipient_role FROM notifications n JOIN users u ON u.id=n.user_id{$filter} ORDER BY n.created_at DESC LIMIT 100", $params);
        $stats = db_one("SELECT COUNT(*) AS total,SUM(read_at IS NULL) AS unread,SUM(created_at>=CURDATE()) AS today,SUM(user_id IN (SELECT id FROM users WHERE role='customer')) AS customer_alerts FROM notifications");
        json_response(['notifications' => $notifications, 'stats' => $stats, 'settings' => db_all('SELECT setting_key,setting_value FROM notification_settings ORDER BY setting_key')]);
    }
    if ($path === '/admin/notifications' && $method === 'POST') {
        require_super_admin();
        $userId = value($body, 'user_id');
        $title = trim((string)value($body, 'title', ''));
        $message = trim((string)value($body, 'message', ''));
        if (!$userId || $title === '' || $message === '') json_response(['message' => 'Recipient, title and message are required'], 400);
        if (!db_exec("INSERT INTO notifications (user_id,title,message) SELECT id,?,? FROM users WHERE id=? AND status='active'", [$title, $message, $userId])) json_response(['message' => 'Active recipient not found'], 404);
        json_response(['message' => 'Notification sent'], 201);
    }
    if ($path === '/admin/notifications/read-all' && $method === 'PATCH') {
        require_super_admin();
        db_exec('UPDATE notifications SET read_at=NOW() WHERE read_at IS NULL');
        json_response(['message' => 'All notifications marked as read']);
    }
    if (preg_match('#^/admin/notifications/(\\d+)/read$#', $path, $match) && $method === 'PATCH') {
        require_super_admin();
        if (!db_exec('UPDATE notifications SET read_at=COALESCE(read_at,NOW()) WHERE id=?', [(int)$match[1]])) json_response(['message' => 'Notification not found'], 404);
        json_response(['message' => 'Notification marked as read']);
    }
    if (preg_match('#^/admin/notification-settings/([a-zA-Z0-9_-]+)$#', $path, $match) && $method === 'PATCH') {
        require_super_admin();
        if (!is_bool(value($body, 'enabled'))) json_response(['message' => 'Enabled must be boolean'], 400);
        if (!db_exec('UPDATE notification_settings SET setting_value=? WHERE setting_key=?', [value($body, 'enabled') ? '1' : '0', $match[1]])) json_response(['message' => 'Setting not found'], 404);
        json_response(['message' => 'Notification setting updated']);
    }
    if ($path === '/admin/dashboard' && $method === 'GET') {
        require_admin_role(['customer_support']);
        $quotationStats = db_one("SELECT COUNT(*) AS total,SUM(status='new') AS new_count,SUM(status IN ('under_review','need_more_info','quotation_preparing','quotation_sent')) AS pending_count,SUM(status='approved') AS approved_count,SUM(status='rejected') AS rejected_count,SUM(status='completed') AS completed_count,SUM(status IN ('under_review','need_more_info','quotation_preparing','quotation_sent','approved','in_progress','ready','dispatched','delivered')) AS active_count FROM quotations");
        $customerCount = db_one("SELECT COUNT(*) AS total FROM users WHERE role='customer'");
        json_response([
            'stats' => ['quotations' => $quotationStats, 'customers' => $customerCount['total'], 'activeRequests' => $quotationStats['active_count'] ?: 0],
            'recentQuotations' => db_all('SELECT q.*,d.name AS department_name FROM quotations q LEFT JOIN departments d ON d.id=q.department_id ORDER BY q.created_at DESC LIMIT 10'),
            'departmentStats' => db_all('SELECT d.name,d.color,COUNT(q.id) AS quotation_count FROM departments d LEFT JOIN quotations q ON q.department_id=d.id GROUP BY d.id ORDER BY quotation_count DESC'),
            'monthlyStats' => db_all("SELECT DATE_FORMAT(created_at,'%Y-%m') AS month,COUNT(*) AS count FROM quotations WHERE created_at>=DATE_SUB(NOW(),INTERVAL 6 MONTH) GROUP BY month ORDER BY month ASC"),
        ]);
    }
    if (preg_match('#^/admin/quotations/(\\d+)/notes$#', $path, $match) && $method === 'PATCH') {
        require_admin_role(['customer_support']);
        if (!db_exec('UPDATE quotations SET admin_notes=? WHERE id=?', [value($body, 'admin_notes'), (int)$match[1]])) {
            if (!db_one('SELECT id FROM quotations WHERE id=?', [(int)$match[1]])) json_response(['message' => 'Quotation not found'], 404);
        }
        json_response(['message' => 'Notes updated']);
    }

    json_response(['message' => 'Route not found'], 404);
}
