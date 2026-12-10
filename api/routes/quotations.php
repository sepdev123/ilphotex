<?php
declare(strict_types=1);

function route_quotations(string $method, string $path, array $body): bool
{
    if ($path !== '/quotations' && !str_starts_with($path, '/quotations/')) return false;

    if ($path === '/quotations' && $method === 'POST') {
        $name = trim((string)value($body, 'name', ''));
        $email = strtolower(trim((string)value($body, 'email', '')));
        $phone = trim((string)value($body, 'phone', ''));
        $department = value($body, 'department_id');
        $service = trim((string)value($body, 'service_name', ''));
        $message = trim((string)value($body, 'message', ''));
        $errors = [];
        if (strlen($name) < 2) $errors[] = 'Name must be at least 2 characters';
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Valid email is required';
        if (!preg_match('/^(\\+?250|0)?[7][0-9]{8}$/', $phone)) $errors[] = 'Valid phone number is required';
        if (!$department) $errors[] = 'Department is required';
        if (strlen($service) < 2) $errors[] = 'Service name is required';
        if (strlen($message) < 10) $errors[] = 'Please provide at least 10 characters describing your request';
        if ($errors) json_response(['message' => 'Validation failed', 'errors' => $errors], 400);
        $quantity = value($body, 'quantity');
        $budget = value($body, 'budget');
        if ($quantity !== null && $quantity !== '' && (!is_numeric($quantity) || (float)$quantity <= 0)) json_response(['message' => 'Quantity must be greater than zero'], 400);
        if ($budget !== null && $budget !== '' && (!is_numeric($budget) || (float)$budget < 0)) json_response(['message' => 'Budget must be a valid non-negative amount'], 400);
        $attachment = upload_file('attachment', '', ['image/jpeg', 'image/png', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'], 5 * 1024 * 1024);
        $reference = 'ILP-REQ-' . date('Y') . '-' . random_int(1000, 9999);
        $customer = db_one("SELECT id FROM users WHERE email=? AND role='customer'", [$email]);
        $customerId = $customer['id'] ?? null;
        $id = db_insert(
            "INSERT INTO quotations (reference_code,request_number,customer_id,customer_name,customer_email,customer_phone,company,department_id,service_name,specific_service,message,quantity,location,preferred_start_date,preferred_completion_date,budget,additional_notes,attachment_path,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'new')",
            [
                $reference, $reference, $customerId, clean_text($name, 100), $email, clean_text($phone, 30),
                value($body, 'company'), $department, clean_text($service, 150),
                value($body, 'specific_service') ?: $service, clean_text($message, 10000),
                $quantity === '' ? null : $quantity, value($body, 'location'),
                value($body, 'preferred_start_date') ?: null, value($body, 'preferred_completion_date') ?: null,
                $budget === '' ? null : $budget, value($body, 'additional_notes'), $attachment,
            ]
        );
        json_response(['message' => 'Quotation request submitted successfully', 'referenceCode' => $reference, 'requestNumber' => $reference, 'id' => (int)$id], 201);
    }

    if ($path === '/quotations/mine' && $method === 'GET') {
        $user = require_user();
        $rows = db_all('SELECT q.*,d.name AS department_name FROM quotations q LEFT JOIN departments d ON d.id=q.department_id WHERE q.customer_id=? OR q.customer_email=(SELECT email FROM users WHERE id=?) ORDER BY q.created_at DESC', [$user['id'], $user['id']]);
        json_response(['quotations' => $rows]);
    }

    if (preg_match('#^/quotations/(\\d+)/customer-decision$#', $path, $match) && $method === 'PATCH') {
        $user = require_user();
        $decision = value($body, 'decision');
        if (!in_array($decision, ['approved', 'rejected'], true)) json_response(['message' => 'Decision must be approved or rejected'], 400);
        $changed = db_exec("UPDATE quotations SET status=? WHERE id=? AND customer_id=? AND status='quotation_sent'", [$decision, (int)$match[1], $user['id']]);
        if (!$changed) json_response(['message' => 'Quotation not found or no longer available for a decision'], 404);
        db_exec("INSERT INTO notifications (user_id,title,message) SELECT id,?,? FROM users WHERE role IN ('admin','super_admin') ORDER BY role='super_admin' DESC LIMIT 1", ['Customer quotation decision', "A customer {$decision} quotation {$match[1]}."]);
        json_response(['message' => "Quotation {$decision}", 'status' => $decision]);
    }

    if ($path === '/quotations' && $method === 'GET') {
        require_admin_role(['customer_support']);
        $page = max(1, (int)($_GET['page'] ?? 1));
        $limit = min(100, max(1, (int)($_GET['limit'] ?? 20)));
        $status = (string)($_GET['status'] ?? '');
        $where = $status !== '' && $status !== 'all' ? ' WHERE q.status=?' : '';
        $params = $where ? [$status] : [];
        $params[] = $limit;
        $params[] = ($page - 1) * $limit;
        $rows = db_all("SELECT q.*,d.name AS department_name FROM quotations q LEFT JOIN departments d ON q.department_id=d.id{$where} ORDER BY q.created_at DESC LIMIT ? OFFSET ?", $params);
        $count = db_one('SELECT COUNT(*) AS total FROM quotations' . ($where ? ' WHERE status=?' : ''), $where ? [$status] : []);
        $total = (int)$count['total'];
        json_response(['quotations' => $rows, 'pagination' => ['page' => $page, 'limit' => $limit, 'total' => $total, 'pages' => (int)ceil($total / $limit)]]);
    }

    if (preg_match('#^/quotations/(\\d+)/status$#', $path, $match) && $method === 'PATCH') {
        require_admin_role(['customer_support']);
        $id = (int)$match[1];
        $status = value($body, 'status');
        $allowed = ['new','under_review','need_more_info','quotation_preparing','quotation_sent','approved','rejected','in_progress','ready','dispatched','delivered','completed','cancelled'];
        if (!in_array($status, $allowed, true)) json_response(['message' => 'Invalid status'], 400);
        db_exec('UPDATE quotations SET status=?,admin_notes=? WHERE id=?', [$status, value($body, 'admin_notes') ?: null, $id]);
        $quotation = db_one('SELECT customer_id FROM quotations WHERE id=?', [$id]);
        if (!$quotation) json_response(['message' => 'Quotation not found'], 404);
        if ($quotation['customer_id']) {
            db_exec('INSERT INTO notifications (user_id,title,message) VALUES (?,?,?)', [(int)$quotation['customer_id'], 'Request status updated', 'Request ' . $id . ' is now ' . str_replace('_', ' ', $status) . '.']);
        }
        json_response(['message' => 'Quotation status updated']);
    }

    if (preg_match('#^/quotations/(\\d+)$#', $path, $match)) {
        $id = (int)$match[1];
        if ($method === 'GET') {
            require_admin_role(['customer_support']);
            $quotation = db_one('SELECT q.*,d.name AS department_name FROM quotations q LEFT JOIN departments d ON d.id=q.department_id WHERE q.id=?', [$id]);
            if (!$quotation) json_response(['message' => 'Quotation not found'], 404);
            json_response(['quotation' => $quotation]);
        }
        if ($method === 'PATCH') {
            require_admin_role(['customer_support']);
            $status = value($body, 'status');
            $allowed = ['new','under_review','need_more_info','quotation_preparing','quotation_sent','approved','rejected','in_progress','ready','dispatched','delivered','completed','cancelled'];
            if (!in_array($status, $allowed, true)) json_response(['message' => 'Invalid status'], 400);
            $changed = db_exec('UPDATE quotations SET status=?,admin_notes=? WHERE id=?', [$status, value($body, 'admin_notes') ?: null, $id]);
            $quotation = db_one('SELECT customer_id FROM quotations WHERE id=?', [$id]);
            if (!$quotation) json_response(['message' => 'Quotation not found'], 404);
            if ($quotation['customer_id']) {
                db_exec('INSERT INTO notifications (user_id,title,message) VALUES (?,?,?)', [(int)$quotation['customer_id'], 'Request status updated', 'Request ' . $id . ' is now ' . str_replace('_', ' ', $status) . '.']);
            }
            json_response(['message' => 'Quotation status updated']);
        }
        if ($method === 'DELETE') {
            require_admin_role([]);
            if (!db_exec('DELETE FROM quotations WHERE id=?', [$id])) json_response(['message' => 'Quotation not found'], 404);
            json_response(['message' => 'Quotation deleted']);
        }
    }

    json_response(['message' => 'Route not found'], 404);
}
