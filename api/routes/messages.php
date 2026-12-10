<?php
declare(strict_types=1);

function route_messages(string $method, string $path, array $body): bool
{
    if (!str_starts_with($path, '/messages')) return false;
    $user = require_user();
    $attachmentTypes = ['image/*','video/*','audio/*','application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

    if ($path === '/messages/mine' && $method === 'GET') {
        $messages = db_all('SELECT m.*,s.name AS sender_name,s.role AS sender_role FROM messages m JOIN users s ON s.id=m.sender_id WHERE m.customer_id=? ORDER BY m.created_at ASC', [$user['id']]);
        db_exec('UPDATE messages SET read_at=NOW() WHERE customer_id=? AND sender_id<>? AND read_at IS NULL', [$user['id'], $user['id']]);
        json_response(['messages' => $messages]);
    }

    if ($path === '/messages/mine' && $method === 'POST') {
        $attachment = upload_file('attachment', 'messages', $attachmentTypes, 25 * 1024 * 1024);
        $message = trim((string)value($body, 'message', ''));
        if ($message === '' && !$attachment) json_response(['message' => 'Message or attachment is required'], 400);
        $file = isset($_FILES['attachment']) && $attachment ? $_FILES['attachment'] : null;
        $id = db_insert('INSERT INTO messages (customer_id,sender_id,request_id,message,attachment_path,attachment_name,attachment_type) VALUES (?,?,?,?,?,?,?)', [
            $user['id'], $user['id'], value($body, 'request_id') ?: null, $message,
            $attachment,             $file['name'] ?? null, $attachment ? uploaded_mime($attachment) : null,
        ]);
        json_response(['id' => (int)$id, 'message' => 'Message sent'], 201);
    }

    if ($path === '/messages' && $method === 'GET') {
        require_admin_role(['customer_support']);
        $status = (string)($_GET['status'] ?? 'all');
        $condition = match ($status) {
            'unread' => ' AND m.read_at IS NULL AND m.sender_id<>m.customer_id',
            'resolved' => ' AND m.resolved_at IS NOT NULL',
            'open' => ' AND m.resolved_at IS NULL',
            default => '',
        };
        $messages = db_all("SELECT m.*,c.name AS customer_name,c.email AS customer_email,s.name AS sender_name,s.role AS sender_role FROM messages m JOIN users c ON c.id=m.customer_id JOIN users s ON s.id=m.sender_id WHERE 1=1{$condition} ORDER BY m.created_at ASC");
        $stats = db_one('SELECT COUNT(*) AS total,SUM(read_at IS NULL AND sender_id<>customer_id) AS unread,SUM(resolved_at IS NULL) AS open_count,SUM(resolved_at IS NULL AND sender_id=customer_id AND read_at IS NULL) AS awaiting_reply,SUM(resolved_at IS NOT NULL) AS resolved FROM messages');
        json_response(['messages' => $messages, 'stats' => $stats]);
    }

    if ($path === '/messages' && $method === 'POST') {
        require_admin_role(['customer_support']);
        $customerId = value($body, 'customer_id');
        $message = trim((string)value($body, 'message', ''));
        if (!$customerId || ($message === '' && empty($_FILES['attachment']))) json_response(['message' => 'Customer and message or attachment are required'], 400);
        $customer = db_one("SELECT id FROM users WHERE id=? AND role='customer' AND status='active'", [$customerId]);
        if (!$customer) json_response(['message' => 'Active customer not found'], 404);
        $attachment = upload_file('attachment', 'messages', $attachmentTypes, 25 * 1024 * 1024);
        $file = isset($_FILES['attachment']) && $attachment ? $_FILES['attachment'] : null;
        $id = db_insert('INSERT INTO messages (customer_id,sender_id,request_id,message,attachment_path,attachment_name,attachment_type) VALUES (?,?,?,?,?,?,?)', [
            $customerId, $user['id'], value($body, 'request_id') ?: null, $message,
            $attachment,             $file['name'] ?? null, $attachment ? uploaded_mime($attachment) : null,
        ]);
        json_response(['id' => (int)$id, 'message' => 'Reply sent'], 201);
    }

    if (preg_match('#^/messages/(\\d+)/(read|resolve)$#', $path, $match) && $method === 'PATCH') {
        require_admin_role(['customer_support']);
        $field = $match[2] === 'read' ? 'read_at' : 'resolved_at';
        $text = $match[2] === 'read' ? 'Message marked as read' : 'Conversation resolved';
        if (!db_exec("UPDATE messages SET {$field}=COALESCE({$field},NOW()) WHERE id=?", [(int)$match[1]])) json_response(['message' => 'Message not found'], 404);
        json_response(['message' => $text]);
    }

    json_response(['message' => 'Route not found'], 404);
}
