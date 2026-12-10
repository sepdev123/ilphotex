<?php
declare(strict_types=1);

function recent_document_upload(string $field, string $kind, int $maxBytes): ?array
{
    $file = $_FILES[$field] ?? null;
    if (!$file || $file['error'] === UPLOAD_ERR_NO_FILE) return null;
    if ($file['error'] !== UPLOAD_ERR_OK || $file['size'] < 1 || $file['size'] > $maxBytes || !is_uploaded_file($file['tmp_name'])) {
        json_response(['message' => 'The selected file is invalid or exceeds the size limit.'], 400);
    }

    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if ($kind === 'pdf') {
        $signature = file_get_contents($file['tmp_name'], false, null, 0, 5);
        if ($mime !== 'application/pdf' || $extension !== 'pdf' || $signature !== '%PDF-') {
            json_response(['message' => 'Choose a valid PDF document.'], 400);
        }
        return ['tmp_name' => $file['tmp_name'], 'extension' => 'pdf'];
    }

    $imageExtensions = ['image/jpeg' => ['jpg', 'jpeg'], 'image/png' => ['png'], 'image/webp' => ['webp']];
    $imageInfo = getimagesize($file['tmp_name']);
    if (!is_string($mime) || !isset($imageExtensions[$mime]) || !$imageInfo || $imageInfo['mime'] !== $mime || !in_array($extension, $imageExtensions[$mime], true)) {
        json_response(['message' => 'The cover must be a valid JPG, PNG, or WebP image.'], 400);
    }
    if ($imageInfo[0] > 12000 || $imageInfo[1] > 12000 || $imageInfo[0] * $imageInfo[1] > 40000000) {
        json_response(['message' => 'The cover image dimensions are too large.'], 400);
    }
    return ['tmp_name' => $file['tmp_name'], 'extension' => $mime === 'image/jpeg' ? 'jpg' : $imageExtensions[$mime][0]];
}

function recent_document_store_upload(array $file, string $kind): string
{
    $directory = dirname(__DIR__, 2) . '/uploads/recent-documents';
    if (!is_dir($directory) && !mkdir($directory, 0750, true) && !is_dir($directory)) {
        throw new RuntimeException('Unable to create the Recent Documents upload directory.');
    }
    $filename = bin2hex(random_bytes(16)) . '.' . $file['extension'];
    if (!move_uploaded_file($file['tmp_name'], $directory . DIRECTORY_SEPARATOR . $filename)) {
        throw new RuntimeException('Unable to save the uploaded ' . $kind . '.');
    }
    return '/uploads/recent-documents/' . $filename;
}

function recent_document_remove_upload(?string $publicPath): void
{
    if (!$publicPath || !str_starts_with($publicPath, '/uploads/recent-documents/')) return;
    $uploadRoot = realpath(dirname(__DIR__, 2) . '/uploads/recent-documents');
    $realPath = realpath(dirname(__DIR__, 2) . $publicPath);
    if ($uploadRoot && $realPath && str_starts_with($realPath, $uploadRoot . DIRECTORY_SEPARATOR) && is_file($realPath)) {
        if (!unlink($realPath)) error_log('Unable to remove Recent Documents upload: ' . $realPath);
    }
}

function route_recent_documents(string $method, string $path, array $body): bool
{
    if ($path === '/recent-documents' && $method === 'GET') {
        $documents = db_all(
            'SELECT id,title,description,published_year,file_path,cover_path,is_default,created_at FROM recent_documents WHERE is_published=1 ORDER BY created_at DESC,id DESC LIMIT 100'
        );
        json_response(['documents' => array_map(static fn(array $document): array => [...$document, 'is_default' => (bool)$document['is_default']], $documents)]);
    }

    if ($path === '/admin/recent-documents' && $method === 'GET') {
        require_super_admin();
        $documents = db_all(
            'SELECT id,title,description,published_year,file_path,cover_path,is_published,is_default,created_at FROM recent_documents ORDER BY is_default DESC,created_at DESC,id DESC'
        );
        json_response(['documents' => array_map(static fn(array $document): array => [
            ...$document,
            'is_published' => (bool)$document['is_published'],
            'is_default' => (bool)$document['is_default'],
        ], $documents)]);
    }

    if ($path === '/admin/recent-documents' && $method === 'POST') {
        $admin = require_super_admin();
        $title = clean_text(value($body, 'title'), 180);
        $description = clean_text(value($body, 'description'), 3000);
        $slugBase = strtolower(trim((string)preg_replace('/[^a-z0-9]+/i', '-', $title), '-'));
        $slug = substr($slugBase ?: 'document', 0, 120) . '-' . bin2hex(random_bytes(6));
        $year = filter_var(value($body, 'published_year', (string)date('Y')), FILTER_VALIDATE_INT);
        $published = filter_var(value($body, 'is_published', '0'), FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
        if ($title === '' || $description === '') json_response(['message' => 'A title and description are required.'], 400);
        if ($year === false || $year < 1900 || $year > (int)date('Y') + 1) json_response(['message' => 'Enter a valid publication year.'], 400);
        if ($published === null) json_response(['message' => 'Choose whether this document should appear publicly.'], 400);

        $pdf = recent_document_upload('document', 'pdf', 30 * 1024 * 1024);
        if (!$pdf) json_response(['message' => 'Choose a PDF document to upload.'], 400);
        $cover = recent_document_upload('cover', 'cover', 5 * 1024 * 1024);

        $documentPath = null;
        $coverPath = null;
        try {
            $documentPath = recent_document_store_upload($pdf, 'document');
            if ($cover) $coverPath = recent_document_store_upload($cover, 'cover');
            $id = db_insert(
                'INSERT INTO recent_documents (slug,title,description,published_year,file_path,cover_path,is_published,is_default,created_by) VALUES (?,?,?,?,?,?,?,0,?)',
                [$slug, $title, $description, $year, $documentPath, $coverPath, $published ? 1 : 0, (int)$admin['id']]
            );
        } catch (Throwable $error) {
            recent_document_remove_upload($documentPath);
            recent_document_remove_upload($coverPath);
            throw $error;
        }

        $document = db_one(
            'SELECT id,title,description,published_year,file_path,cover_path,is_published,is_default,created_at FROM recent_documents WHERE id=?',
            [(int)$id]
        );
        $document['is_published'] = (bool)$document['is_published'];
        $document['is_default'] = (bool)$document['is_default'];
        json_response(['message' => 'Document uploaded successfully.', 'document' => $document], 201);
    }

    if (preg_match('#^/admin/recent-documents/(\\d+)$#', $path, $match)) {
        require_super_admin();
        $id = (int)$match[1];
        if ($method === 'PATCH') {
            $published = filter_var(value($body, 'is_published'), FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
            if ($published === null) json_response(['message' => 'Choose whether this document should appear publicly.'], 400);
            $document = db_one('SELECT id FROM recent_documents WHERE id=?', [$id]);
            if (!$document) json_response(['message' => 'Document not found.'], 404);
            db_exec('UPDATE recent_documents SET is_published=? WHERE id=?', [$published ? 1 : 0, $id]);
            json_response(['message' => 'Document publication status updated.']);
        }
        if ($method === 'DELETE') {
            $document = db_one('SELECT file_path,cover_path,is_default FROM recent_documents WHERE id=?', [$id]);
            if (!$document) json_response(['message' => 'Document not found.'], 404);
            if ((bool)$document['is_default']) json_response(['message' => 'The built-in internship curriculum cannot be deleted. You can hide it from the public page instead.'], 403);
            db_exec('DELETE FROM recent_documents WHERE id=?', [$id]);
            recent_document_remove_upload((string)$document['file_path']);
            recent_document_remove_upload($document['cover_path'] ? (string)$document['cover_path'] : null);
            json_response(['message' => 'Document deleted.']);
        }
    }

    return false;
}
