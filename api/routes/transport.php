<?php
declare(strict_types=1);

function route_transport(string $method, string $path, array $body): bool
{
    if (!str_starts_with($path, '/transport')) return false;
    $customer = $path === '/transport/bookings' && $method === 'POST'
        || $path === '/transport/mine' && $method === 'GET'
        || preg_match('#^/transport/bookings/\\d+/connect$#', $path) === 1;
    if ($customer) {
        $user = require_user();
        if (!in_array($user['role'] ?? '', ['customer', 'admin', 'super_admin'], true)) json_response(['message' => 'Customer or admin access required'], 403);
        if ($path === '/transport/bookings' && $method === 'POST') {
            $userData = db_one("SELECT name,email,phone FROM users WHERE id=? AND role='customer'", [$user['id']]);
            $email = strtolower(trim((string)value($body, 'customer_email', $userData['email'] ?? '')));
            $phone = trim((string)value($body, 'customer_phone', $userData['phone'] ?? ''));
            $pickup = trim((string)value($body, 'pickup_location', ''));
            $destination = trim((string)value($body, 'destination', ''));
            if ($pickup === '' || $destination === '' || (($user['role'] ?? '') === 'customer' && ($email === '' || $phone === ''))) {
                json_response(['message' => 'Pickup, destination, email and phone are required'], 400);
            }
            $passengers = value($body, 'passengers', []);
            if (!is_array($passengers)) $passengers = [];
            $passengers = array_values(array_filter($passengers, static fn($passenger) => is_array($passenger) && (trim((string)($passenger['name'] ?? '')) !== '' || trim((string)($passenger['phone'] ?? '')) !== '')));
            foreach ($passengers as $passenger) {
                if (trim((string)($passenger['name'] ?? '')) === '' || trim((string)($passenger['phone'] ?? '')) === '') json_response(['message' => 'Every passenger needs a name and phone number'], 400);
            }
            $number = transport_reference('ILP-TRP-');
            $db = db();
            $db->beginTransaction();
            try {
                $id = db_insert('INSERT INTO transport_bookings (booking_number,customer_id,customer_name,customer_email,customer_phone,pickup_location,destination,scheduled_at,passengers,cargo_details) VALUES (?,?,?,?,?,?,?,?,?,?)', [
                    $number, ($user['role'] ?? '') === 'customer' ? $user['id'] : null, $userData['name'] ?? null,
                    $email ?: null, $phone ?: null, $pickup, $destination, value($body, 'scheduled_at') ?: null,
                    count($passengers) ?: null, value($body, 'cargo_details') ?: null,
                ]);
                foreach ($passengers as $passenger) {
                    db_exec('INSERT INTO transport_passengers (booking_id,passenger_name,passenger_phone,destination) VALUES (?,?,?,?)', [
                        $id, trim((string)$passenger['name']), trim((string)$passenger['phone']),
                        trim((string)value($passenger, 'destination', '')) ?: $destination,
                    ]);
                }
                $db->commit();
            } catch (Throwable $error) {
                $db->rollBack();
                throw $error;
            }
            send_transport_email($email, $userData['name'] ?? '', $number, null);
            json_response(['message' => 'Transport booking created', 'bookingNumber' => $number], 201);
        }
        if ($path === '/transport/mine' && $method === 'GET') {
            $bookings = db_all('SELECT b.*,v.plate_number,dr.name AS driver_name FROM transport_bookings b LEFT JOIN vehicles v ON v.id=b.vehicle_id LEFT JOIN drivers dr ON dr.id=b.driver_id WHERE b.customer_id=? ORDER BY b.created_at DESC', [$user['id']]);
            foreach ($bookings as &$booking) $booking['passenger_list'] = db_all('SELECT * FROM transport_passengers WHERE booking_id=? ORDER BY id', [$booking['id']]);
            unset($booking);
            json_response(['bookings' => $bookings]);
        }
        if (preg_match('#^/transport/bookings/(\\d+)/connect$#', $path, $match) && $method === 'PATCH') {
            if (!db_exec('UPDATE transport_bookings SET customer_connected=1 WHERE id=? AND customer_id=?', [(int)$match[1], $user['id']])) json_response(['message' => 'Booking not found'], 404);
            json_response(['message' => 'Connection request sent to ILPHOTEX']);
        }
    }

    $user = require_admin_role([]);
    if ($path === '/transport' && $method === 'GET') {
        json_response([
            'vehicles' => db_all('SELECT * FROM vehicles ORDER BY created_at DESC'),
            'drivers' => db_all('SELECT dr.*,v.plate_number FROM drivers dr LEFT JOIN vehicles v ON v.id=dr.vehicle_id ORDER BY dr.created_at DESC'),
            'bookings' => db_all('SELECT b.*,v.plate_number,dr.name AS driver_name FROM transport_bookings b LEFT JOIN vehicles v ON v.id=b.vehicle_id LEFT JOIN drivers dr ON dr.id=b.driver_id ORDER BY b.created_at DESC'),
            'deliveries' => db_all('SELECT * FROM deliveries ORDER BY created_at DESC'),
        ]);
    }
    if ($path === '/transport/vehicles' && $method === 'POST') {
        $plate = strtoupper(trim((string)value($body, 'plate_number', '')));
        $type = trim((string)value($body, 'type', ''));
        if ($plate === '' || $type === '') json_response(['message' => 'Plate number and vehicle type are required'], 400);
        try {
            $id = db_insert('INSERT INTO vehicles (plate_number,type,capacity,status) VALUES (?,?,?,?)', [$plate, $type, value($body, 'capacity') ?: null, value($body, 'status', 'available')]);
        } catch (PDOException $error) {
            if ($error->getCode() === '23000') json_response(['message' => 'That plate number is already registered'], 409);
            throw $error;
        }
        json_response(['vehicle' => db_one('SELECT * FROM vehicles WHERE id=?', [$id])], 201);
    }
    if ($path === '/transport/drivers' && $method === 'POST') {
        $name = trim((string)value($body, 'name', ''));
        if ($name === '') json_response(['message' => 'Driver name is required'], 400);
        $id = db_insert('INSERT INTO drivers (name,phone,vehicle_id,status) VALUES (?,?,?,?)', [$name, value($body, 'phone'), value($body, 'vehicle_id') ?: null, value($body, 'status', 'available')]);
        json_response(['driver' => db_one('SELECT dr.*,v.plate_number FROM drivers dr LEFT JOIN vehicles v ON v.id=dr.vehicle_id WHERE dr.id=?', [$id])], 201);
    }
    if ($path === '/transport/admin/bookings' && $method === 'POST') {
        $pickup = trim((string)value($body, 'pickup_location', ''));
        $destination = trim((string)value($body, 'destination', ''));
        if ($pickup === '' || $destination === '') json_response(['message' => 'Pickup and destination are required'], 400);
        $id = db_insert('INSERT INTO transport_bookings (booking_number,customer_id,pickup_location,destination,scheduled_at,passengers,cargo_details) VALUES (?,?,?,?,?,?,?)', [
            transport_reference('ILP-TRP-'), value($body, 'customer_id') ?: null, $pickup, $destination,
            value($body, 'scheduled_at') ?: null, value($body, 'passengers') ?: null, value($body, 'cargo_details') ?: null,
        ]);
        json_response(['booking' => db_one('SELECT * FROM transport_bookings WHERE id=?', [$id])], 201);
    }
    if (preg_match('#^/transport/bookings/(\\d+)$#', $path, $match) && $method === 'PATCH') {
        $id = (int)$match[1];
        $vehicleId = value($body, 'vehicle_id');
        $driverId = value($body, 'driver_id');
        $status = value($body, 'status');
        if ($status !== null && !in_array($status, ['requested','confirmed','assigned','on_trip','completed','cancelled'], true)) json_response(['message' => 'Invalid trip status'], 400);
        if ($vehicleId) {
            $booking = db_one('SELECT passengers FROM transport_bookings WHERE id=?', [$id]);
            $vehicle = db_one('SELECT capacity FROM vehicles WHERE id=?', [$vehicleId]);
            if ($vehicle && $vehicle['capacity'] && $booking && $booking['passengers'] > $vehicle['capacity']) json_response(['message' => "This vehicle can carry {$vehicle['capacity']} passenger(s), but this booking has {$booking['passengers']}."], 400);
        }
        db_exec('UPDATE transport_bookings SET vehicle_id=COALESCE(?,vehicle_id),driver_id=COALESCE(?,driver_id),status=COALESCE(?,status) WHERE id=?', [$vehicleId ?: null, $driverId ?: null, $status, $id]);
        $booking = db_one('SELECT b.*,v.plate_number,dr.name AS driver_name FROM transport_bookings b LEFT JOIN vehicles v ON v.id=b.vehicle_id LEFT JOIN drivers dr ON dr.id=b.driver_id WHERE b.id=?', [$id]);
        if (!$booking) json_response(['message' => 'Booking not found'], 404);
        json_response(['booking' => $booking]);
    }
    if (preg_match('#^/transport/bookings/(\\d+)/passengers$#', $path, $match) && $method === 'GET') {
        json_response(['passengers' => db_all('SELECT * FROM transport_passengers WHERE booking_id=? ORDER BY id', [(int)$match[1]])]);
    }
    if (preg_match('#^/transport/bookings/(\\d+)/price$#', $path, $match) && $method === 'PATCH') {
        $amount = value($body, 'quoted_amount');
        if (!is_numeric($amount) || (float)$amount < 0) json_response(['message' => 'A valid price is required'], 400);
        $connected = value($body, 'customer_connected');
        db_exec("UPDATE transport_bookings SET quoted_amount=?,customer_connected=COALESCE(?,customer_connected),status=IF(status='requested','confirmed',status) WHERE id=?", [(float)$amount, $connected === null ? null : (int)(bool)$connected, (int)$match[1]]);
        $booking = db_one('SELECT booking_number,customer_name,customer_email FROM transport_bookings WHERE id=?', [(int)$match[1]]);
        if (!$booking) json_response(['message' => 'Booking not found'], 404);
        if ($booking['customer_email']) send_transport_email($booking['customer_email'], $booking['customer_name'] ?? '', $booking['booking_number'], (float)$amount);
        json_response(['message' => 'Transport price saved']);
    }
    if (preg_match('#^/transport/bookings/(\\d+)/passengers/(\\d+)$#', $path, $match) && $method === 'PATCH') {
        $attendance = value($body, 'attendance');
        $fare = value($body, 'fare_amount');
        if (!in_array($attendance, ['not_road','still_road','on_board','absent'], true)) json_response(['message' => 'Invalid passenger attendance'], 400);
        if ($fare !== null && (!is_numeric($fare) || (float)$fare < 0)) json_response(['message' => 'Fare must be a valid non-negative amount'], 400);
        if (!db_exec('UPDATE transport_passengers SET attendance=?,fare_amount=COALESCE(?,fare_amount) WHERE id=? AND booking_id=?', [$attendance, $fare === null ? null : (float)$fare, (int)$match[2], (int)$match[1]])) json_response(['message' => 'Passenger not found'], 404);
        json_response(['message' => 'Passenger attendance updated']);
    }
    if (preg_match('#^/transport/bookings/(\\d+)/connect$#', $path, $match) && $method === 'PATCH') {
        if (!db_exec('UPDATE transport_bookings SET customer_connected=1 WHERE id=?', [(int)$match[1]])) json_response(['message' => 'Booking not found'], 404);
        json_response(['message' => 'Customer connection enabled']);
    }
    if ($path === '/transport/deliveries' && $method === 'POST') {
        $id = db_insert('INSERT INTO deliveries (delivery_number,order_id,sender,receiver,pickup_address,dropoff_address) VALUES (?,?,?,?,?,?)', [
            transport_reference('ILP-DEL-'), value($body, 'order_id') ?: null,
            value($body, 'sender'), value($body, 'receiver'), value($body, 'pickup_address'), value($body, 'dropoff_address'),
        ]);
        json_response(['delivery' => db_one('SELECT * FROM deliveries WHERE id=?', [$id])], 201);
    }
    if (preg_match('#^/transport/deliveries/(\\d+)$#', $path, $match) && $method === 'PATCH') {
        $status = value($body, 'status');
        if (!in_array($status, ['pending','dispatched','delivered','cancelled'], true)) json_response(['message' => 'Invalid delivery status'], 400);
        $id = (int)$match[1];
        db_exec("UPDATE deliveries SET status=?,proof_of_delivery=?,delivered_at=CASE WHEN ?='delivered' THEN NOW() ELSE delivered_at END WHERE id=?", [$status, value($body, 'proof_of_delivery') ?: null, $status, $id]);
        $delivery = db_one('SELECT * FROM deliveries WHERE id=?', [$id]);
        if (!$delivery) json_response(['message' => 'Delivery not found'], 404);
        json_response(['delivery' => $delivery]);
    }
    json_response(['message' => 'Route not found'], 404);
}

function transport_reference(string $prefix): string
{
    return $prefix . substr((string)round(microtime(true) * 1000), -8);
}

function send_transport_email(string $email, string $name, string $bookingNumber, ?float $amount): void
{
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) return;
    $from = getenv('SMTP_FROM') ?: getenv('EMAIL_FROM') ?: getenv('SMTP_USER') ?: '';
    if ($from === '') return;
    if ($amount === null) {
        $subject = 'ILPHOTEX LTD transport booking received';
        $message = "Murakoze gukorana na ILPHOTEX LTD muri Transport, " . ($name ?: 'mukiriya mwiza') . ". Booking {$bookingNumber} yakiriwe. Muzahabwa ibiciro n'amakuru akurikira kuri email yanyu na team yacu.";
    } else {
        $subject = "ILPHOTEX LTD transport price - {$bookingNumber}";
        $message = "Murakoze gukorana na ILPHOTEX LTD, " . ($name ?: 'mukiriya mwiza') . ". Igiciro cya transport kuri booking {$bookingNumber} ni " . number_format($amount) . " RWF. Injira muri system urebe details kandi ukande Allow connect niba wemeye kuvugana na team yacu.";
    }
    if (!mail($email, $subject, $message, 'From: ' . $from)) error_log('Unable to deliver transport notification email to ' . $email);
}
