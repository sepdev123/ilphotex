<?php
declare(strict_types=1);

function academy_normalize_phone(mixed $value): string
{
    $phone = preg_replace('/[\s()-]/', '', (string)$value);
    if (str_starts_with($phone, '+250')) return $phone;
    if (str_starts_with($phone, '250')) return '+' . $phone;
    if (str_starts_with($phone, '0')) return '+250' . substr($phone, 1);
    if (str_starts_with($phone, '7')) return '+250' . $phone;
    return $phone;
}

function academy_application_settings(): array
{
    $settings = db_one('SELECT applications_open FROM academy_settings WHERE id=1');
    if (!$settings) throw new RuntimeException('Academy settings are missing from the database.');
    return ['applications_open' => (bool)$settings['applications_open']];
}

function academy_gallery_default_photos(): array
{
    return [
        [
            'id' => 'default-academy-community',
            'title' => 'Academy Community',
            'caption' => 'A group celebration with the ILPHOTEX and Hanga Hubs community.',
            'image_path' => '/academy-gallery/academy-default-1.jpg',
            'created_at' => null,
            'is_default' => true,
        ],
        [
            'id' => 'default-academy-gathering',
            'title' => 'Academy Gathering',
            'caption' => 'ILPHOTEX Academy team and community gathered together.',
            'image_path' => '/academy-gallery/academy-default-2.jpg',
            'created_at' => null,
            'is_default' => true,
        ],
    ];
}

function academy_gallery_upload(): string
{
    $file = $_FILES['image'] ?? null;
    if (!$file || $file['error'] === UPLOAD_ERR_NO_FILE) {
        json_response(['message' => 'Choose an image to upload.'], 400);
    }
    if ($file['error'] !== UPLOAD_ERR_OK || $file['size'] > 10 * 1024 * 1024 || !is_uploaded_file($file['tmp_name'])) {
        json_response(['message' => 'The image upload is invalid or exceeds the 10 MB limit.'], 400);
    }

    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    $imageInfo = getimagesize($file['tmp_name']);
    $extensions = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
    if (!is_string($mime) || !isset($extensions[$mime]) || !$imageInfo || $imageInfo['mime'] !== $mime) {
        json_response(['message' => 'Upload a valid JPG, PNG, or WebP image.'], 400);
    }
    if ($imageInfo[0] > 12000 || $imageInfo[1] > 12000 || $imageInfo[0] * $imageInfo[1] > 40000000) {
        json_response(['message' => 'The image dimensions are too large. Use an image under 40 megapixels.'], 400);
    }

    $directory = dirname(__DIR__, 2) . '/uploads/academy-gallery';
    if (!is_dir($directory) && !mkdir($directory, 0750, true) && !is_dir($directory)) {
        throw new RuntimeException('Unable to create Academy Gallery upload directory.');
    }
    $filename = bin2hex(random_bytes(16)) . '.' . $extensions[$mime];
    if (!move_uploaded_file($file['tmp_name'], $directory . DIRECTORY_SEPARATOR . $filename)) {
        throw new RuntimeException('Unable to save Academy Gallery image.');
    }
    return '/uploads/academy-gallery/' . $filename;
}

function academy_gallery_remove_upload(string $publicPath): void
{
    if (!str_starts_with($publicPath, '/uploads/academy-gallery/')) return;
    $uploadRoot = realpath(dirname(__DIR__, 2) . '/uploads/academy-gallery');
    $realPath = realpath(dirname(__DIR__, 2) . $publicPath);
    if ($uploadRoot && $realPath && str_starts_with($realPath, $uploadRoot . DIRECTORY_SEPARATOR) && is_file($realPath)) {
        if (!unlink($realPath)) error_log('Unable to remove Academy Gallery upload: ' . $realPath);
    }
}

function route_academy(string $method, string $path, array $body): bool
{
    if (!str_starts_with($path, '/academy/')) return false;

    if ($path === '/academy/gallery' && $method === 'GET') {
        $uploadedPhotos = db_all('SELECT id,title,caption,image_path,created_at FROM academy_gallery ORDER BY created_at DESC,id DESC LIMIT 200');
        $uploadedPhotos = array_map(static fn(array $photo): array => [...$photo, 'is_default' => false], $uploadedPhotos);
        json_response(['photos' => [...$uploadedPhotos, ...academy_gallery_default_photos()]]);
    }

    if ($path === '/academy/admin/gallery' && $method === 'POST') {
        $admin = require_admin_role(['marketing']);
        $title = clean_text(value($body, 'title'), 160);
        $caption = clean_text(value($body, 'caption'), 1000);
        if ($title === '') json_response(['message' => 'Enter a title for this photo.'], 400);

        $imagePath = academy_gallery_upload();
        try {
            $id = db_insert(
                'INSERT INTO academy_gallery (title,caption,image_path,created_by) VALUES (?,?,?,?)',
                [$title, $caption ?: null, $imagePath, (int)$admin['id']]
            );
        } catch (Throwable $error) {
            academy_gallery_remove_upload($imagePath);
            throw $error;
        }

        json_response([
            'message' => 'Academy Gallery photo added.',
            'photo' => db_one('SELECT id,title,caption,image_path,created_at FROM academy_gallery WHERE id=?', [(int)$id]),
        ], 201);
    }

    if (preg_match('#^/academy/admin/gallery/(\\d+)$#', $path, $match) && $method === 'DELETE') {
        require_admin_role(['marketing']);
        $id = (int)$match[1];
        $photo = db_one('SELECT image_path FROM academy_gallery WHERE id=?', [$id]);
        if (!$photo) json_response(['message' => 'Gallery photo not found.'], 404);
        db_exec('DELETE FROM academy_gallery WHERE id=?', [$id]);
        academy_gallery_remove_upload((string)$photo['image_path']);
        json_response(['message' => 'Academy Gallery photo deleted.']);
    }

    if ($path === '/academy/settings' && $method === 'GET') {
        json_response(academy_application_settings());
    }

    if ($path === '/academy/apply' && $method === 'POST') {
        if (!academy_application_settings()['applications_open']) {
            json_response(['message' => 'Academy applications are currently closed. Please check again later.'], 403);
        }

        $firstName = clean_text(value($body, 'first_name'), 60);
        $lastName = clean_text(value($body, 'last_name'), 60);
        $username = strtolower(trim((string)value($body, 'username', '')));
        $email = strtolower(trim((string)value($body, 'email', '')));
        $phone = academy_normalize_phone(value($body, 'phone'));
        $password = (string)value($body, 'password', '');
        $applicationType = value($body, 'application_type');
        $institutionName = clean_text(value($body, 'institution_name'), 150);
        $academicLevel = clean_text(value($body, 'academic_level'), 80);
        $specialization = clean_text(value($body, 'specialization'), 120);
        $campus = value($body, 'campus');
        $startDate = value($body, 'start_date');
        $endDate = value($body, 'end_date');
        $hasSchool = value($body, 'has_school', true);
        $hasComputer = value($body, 'has_computer');
        $guardianContact = academy_normalize_phone(value($body, 'guardian_contact', ''));

        if ($firstName === '' || $lastName === '') json_response(['message' => 'First and last name are required.'], 400);
        if (!preg_match('/^[a-zA-Z0-9_]{3,30}$/', $username)) json_response(['message' => 'Username must be 3–30 characters using letters, numbers, or underscores.'], 400);
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) json_response(['message' => 'Enter a valid email address.'], 400);
        if (!preg_match('/^\\+2507[0-9]{8}$/', $phone)) json_response(['message' => 'Enter a valid Rwanda phone number.'], 400);
        if (!in_array($applicationType, ['individual', 'company', 'school'], true)) json_response(['message' => 'Select an application type.'], 400);
        if (!in_array($campus, ['Kigali Campus', 'Musanze Campus', 'Nyagatare Campus'], true)) json_response(['message' => 'Select a preferred campus.'], 400);
        if (!in_array($hasSchool, [true, false, 0, 1, '0', '1'], true)) json_response(['message' => 'Choose whether you currently attend a school.'], 400);
        $hasSchool = filter_var($hasSchool, FILTER_VALIDATE_BOOLEAN);
        if (!in_array($hasComputer, [true, false, 0, 1, '0', '1'], true)) json_response(['message' => 'Choose whether you have a personal computer.'], 400);
        if ($academicLevel === '' || $specialization === '') json_response(['message' => 'Academic level and specialization are required.'], 400);
        if ($applicationType !== 'individual' && $institutionName === '') json_response(['message' => 'Company or school name is required for this application type.'], 400);
        if (!$hasSchool && $institutionName === '') json_response(['message' => 'Enter the school or institution name requested.'], 400);
        if (!is_string($startDate) || !is_string($endDate)) json_response(['message' => 'Start and end dates are required.'], 400);
        $start = DateTimeImmutable::createFromFormat('!Y-m-d', $startDate);
        $end = DateTimeImmutable::createFromFormat('!Y-m-d', $endDate);
        if (!$start || $start->format('Y-m-d') !== $startDate || !$end || $end->format('Y-m-d') !== $endDate || $end < $start) {
            json_response(['message' => 'Enter valid dates and make sure the end date is not before the start date.'], 400);
        }
        if ($guardianContact !== '' && !preg_match('/^\\+2507[0-9]{8}$/', $guardianContact)) json_response(['message' => 'Enter a valid parent or guardian phone number.'], 400);
        if (strlen($password) < 8 || !preg_match('/(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)/', $password)) {
            json_response(['message' => 'Password must be at least 8 characters and contain uppercase, lowercase, and a number.'], 400);
        }

        try {
            $id = db_insert(
                'INSERT INTO academy_applications (first_name,last_name,username,email,phone,password_hash,application_type,institution_name,academic_level,specialization,start_date,end_date,campus,has_school,has_computer,guardian_contact,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
                [
                    $firstName, $lastName, $username, $email, $phone, hash_password($password),
                    $applicationType, $institutionName ?: null, $academicLevel, $specialization,
                    $startDate, $endDate, $campus, $hasSchool ? 1 : 0,
                    filter_var($hasComputer, FILTER_VALIDATE_BOOLEAN) ? 1 : 0,
                    $guardianContact ?: null, 'pending',
                ]
            );
        } catch (PDOException $error) {
            if ($error->getCode() === '23000') json_response(['message' => 'That username, email, or phone number is already registered.'], 409);
            throw $error;
        }
        $application = db_one(
            'SELECT id,first_name,last_name,username,email,phone,application_type,institution_name,academic_level,specialization,start_date,end_date,campus,has_school,has_computer,guardian_contact,status,review_note,created_at FROM academy_applications WHERE id=?',
            [(int)$id]
        );
        $token = issue_token(['id' => (int)$id, 'token_type' => 'academy']);
        json_response(['message' => 'Application submitted. You can now sign in to follow its status.', 'token' => $token, 'application' => $application], 201);
    }

    if ($path === '/academy/login' && $method === 'POST') {
          $identifier = trim((string)value($body, 'identifier', ''));
        $password = (string)value($body, 'password', '');
        if ($identifier === '' || $password === '') json_response(['message' => 'Enter your email or phone number and password.'], 400);
        $user = db_one(
            'SELECT id,password_hash FROM academy_applications WHERE email=? OR phone=?',
            [strtolower($identifier), academy_normalize_phone($identifier)]
        );
        if (!$user || !password_verify($password, $user['password_hash'])) json_response(['message' => 'Invalid email/phone or password.'], 401);
        $application = db_one(
            'SELECT id,first_name,last_name,username,email,phone,application_type,institution_name,academic_level,specialization,start_date,end_date,campus,has_school,has_computer,guardian_contact,status,review_note,created_at FROM academy_applications WHERE id=?',
            [(int)$user['id']]
        );
        json_response(['token' => issue_token(['id' => (int)$user['id'], 'token_type' => 'academy']), 'application' => $application]);
    }

    if ($path === '/academy/me' && $method === 'GET') {
        json_response(['application' => require_academy_user()]);
    }

    if ($path === '/academy/admin/settings' && $method === 'GET') {
        require_super_admin();
        json_response(academy_application_settings());
    }

    if ($path === '/academy/admin/settings' && $method === 'PATCH') {
        require_super_admin();
        $open = value($body, 'applications_open');
        if (!is_bool($open)) json_response(['message' => 'Applications open must be true or false.'], 400);
        db_exec('UPDATE academy_settings SET applications_open=? WHERE id=1', [$open ? 1 : 0]);
        json_response(['message' => 'Academy application availability updated.', ...academy_application_settings()]);
    }

    if ($path === '/academy/admin/applications' && $method === 'GET') {
        require_super_admin();
        $status = (string)($_GET['status'] ?? 'all');
        $params = [];
        $where = '';
        if (in_array($status, ['pending', 'approved', 'rejected'], true)) {
            $where = ' WHERE status=?';
            $params[] = $status;
        }
        $applications = db_all(
            "SELECT id,first_name,last_name,username,email,phone,application_type,institution_name,academic_level,specialization,start_date,end_date,campus,has_school,has_computer,guardian_contact,status,review_note,created_at FROM academy_applications{$where} ORDER BY created_at DESC",
            $params
        );
        $stats = db_one("SELECT COUNT(*) AS total,SUM(status='pending') AS pending,SUM(status='approved') AS approved,SUM(status='rejected') AS rejected FROM academy_applications");
        json_response(['applications' => $applications, 'stats' => $stats, ...academy_application_settings()]);
    }

    if (preg_match('#^/academy/admin/applications/(\\d+)$#', $path, $match) && $method === 'PATCH') {
        require_super_admin();
        $status = value($body, 'status');
        $reviewNote = clean_text(value($body, 'review_note'), 1000);
        if (!in_array($status, ['pending', 'approved', 'rejected'], true)) json_response(['message' => 'Select a valid application status.'], 400);
        if (!db_exec('UPDATE academy_applications SET status=?,review_note=? WHERE id=?', [$status, $reviewNote ?: null, (int)$match[1]])) {
            if (!db_one('SELECT id FROM academy_applications WHERE id=?', [(int)$match[1]])) json_response(['message' => 'Application not found.'], 404);
        }
        json_response(['message' => 'Application status updated.']);
    }

    return false;
}
