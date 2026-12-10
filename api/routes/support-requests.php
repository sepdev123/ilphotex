<?php
declare(strict_types=1);

function route_support_requests(string $method, string $path, array $body): bool
{
    if ($path === '/support-requests' && $method === 'POST') {
        $phone = preg_replace('/[\s-]+/', '', trim((string)value($body, 'phone', '')));
        $message = trim((string)value($body, 'message', ''));
        $messageLength = function_exists('mb_strlen') ? mb_strlen($message) : strlen($message);
        if (!preg_match('/^(\\+?250|0)?[7][0-9]{8}$/', (string)$phone)) {
            json_response(['message' => 'Andika nimero ya telefoni yo mu Rwanda ikora.'], 400);
        }
        if ($messageLength < 10 || $messageLength > 2000) {
            json_response(['message' => 'Sobanura ikibazo cyawe ukoresheje inyuguti 10 kugeza kuri 2000.'], 400);
        }
        $message = clean_text($message, 2000);
        $id = db_insert('INSERT INTO support_requests (phone,message) VALUES (?,?)', [$phone, $message]);
        json_response(['message' => 'Ubusabe bwawe bwakiriwe. Abakozi bacu bazaguhamagara.', 'id' => (int)$id], 201);
    }

    if ($path === '/admin/support-requests' && $method === 'GET') {
        require_admin_role(['customer_support']);
        $requests = db_all('SELECT id,phone,message,status,created_at,updated_at FROM support_requests ORDER BY created_at DESC LIMIT 200');
        json_response(['requests' => $requests]);
    }

    if (preg_match('#^/admin/support-requests/(\\d+)$#', $path, $match) && $method === 'PATCH') {
        require_admin_role(['customer_support']);
        $status = value($body, 'status');
        if (!in_array($status, ['new', 'contacted', 'resolved'], true)) {
            json_response(['message' => 'Door xaalad sax ah oo codsiga ah.'], 400);
        }
        $id = (int)$match[1];
        if (!db_exec('UPDATE support_requests SET status=? WHERE id=?', [$status, $id])) {
            if (!db_one('SELECT id FROM support_requests WHERE id=?', [$id])) {
                json_response(['message' => 'Codsiga lama helin.'], 404);
            }
        }
        json_response(['message' => 'Xaaladda codsiga waa la cusboonaysiiyay.']);
    }

    return false;
}
