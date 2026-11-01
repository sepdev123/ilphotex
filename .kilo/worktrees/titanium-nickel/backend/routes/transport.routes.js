import { Router } from 'express';
import pool from '../config/database.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';
import { sendTransportBookingEmail, sendTransportPriceEmail } from '../config/mailer.js';

const router = Router();

const bookingNumber = () => `ILP-TRP-${Date.now().toString().slice(-8)}`;
const deliveryNumber = () => `ILP-DEL-${Date.now().toString().slice(-8)}`;
const customerOnly = (req, res, next) => {
  if (!['customer', 'admin'].includes(req.user?.role)) return res.status(403).json({ message: 'Customer or admin access required' });
  next();
};

// Customers may create and view only their own transport bookings.
router.post('/bookings', authenticate, customerOnly, async (req, res) => {
  try {
    const { pickup_location, destination, scheduled_at, passengers = [], cargo_details, customer_email, customer_phone } = req.body;
    const [users] = await pool.execute('SELECT name, email, phone FROM users WHERE id = ? AND role = \'customer\'', [req.user.id]);
    const { name } = users[0] || {};
    const email = customer_email?.trim().toLowerCase() || users[0]?.email;
    const phone = customer_phone?.trim() || users[0]?.phone;
    if (!pickup_location || !destination || (req.user.role === 'customer' && (!email || !phone))) return res.status(400).json({ message: 'Pickup, destination, email and phone are required' });
    const passengerList = Array.isArray(passengers) ? passengers.filter((passenger) => passenger.name?.trim() || passenger.phone?.trim()) : [];
    if (passengerList.some((passenger) => !passenger.name?.trim() || !passenger.phone?.trim())) return res.status(400).json({ message: 'Every passenger needs a name and phone number' });
    const number = bookingNumber();
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      const [result] = await connection.execute('INSERT INTO transport_bookings (booking_number, customer_id, customer_name, customer_email, customer_phone, pickup_location, destination, scheduled_at, passengers, cargo_details) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [number, req.user.role === 'customer' ? req.user.id : null, name || null, email || null, phone || null, pickup_location.trim(), destination.trim(), scheduled_at || null, passengerList.length || null, cargo_details || null]);
      for (const passenger of passengerList) await connection.execute('INSERT INTO transport_passengers (booking_id, passenger_name, passenger_phone, destination) VALUES (?, ?, ?, ?)', [result.insertId, passenger.name.trim(), passenger.phone.trim(), passenger.destination?.trim() || destination.trim()]);
      await connection.commit();
      await sendTransportBookingEmail({ email, name, bookingNumber: number });
      res.status(201).json({ message: 'Transport booking created', bookingNumber: number });
    } catch (error) { await connection.rollback(); throw error; } finally { connection.release(); }
  } catch (error) {
    console.error('Customer transport booking error:', error);
    res.status(500).json({ message: 'Failed to create transport booking' });
  }
});

router.get('/mine', authenticate, async (req, res) => {
  try {
    const [bookings] = await pool.execute('SELECT b.*, v.plate_number, dr.name AS driver_name FROM transport_bookings b LEFT JOIN vehicles v ON v.id = b.vehicle_id LEFT JOIN drivers dr ON dr.id = b.driver_id WHERE b.customer_id = ? ORDER BY b.created_at DESC', [req.user.id]);
    for (const booking of bookings) {
      const [passengers] = await pool.execute('SELECT * FROM transport_passengers WHERE booking_id = ? ORDER BY id', [booking.id]);
      booking.passenger_list = passengers;
    }
    res.json({ bookings });
  } catch (error) { res.status(500).json({ message: 'Failed to load your transport bookings' }); }
});

router.patch('/bookings/:id/connect', authenticate, async (req, res) => {
  try {
    const [result] = await pool.execute('UPDATE transport_bookings SET customer_connected = 1 WHERE id = ? AND customer_id = ?', [req.params.id, req.user.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Booking not found' });
    res.json({ message: 'Connection request sent to ILPHOTEX' });
  } catch (error) { res.status(500).json({ message: 'Failed to enable connection' }); }
});

router.use(authenticate, authorizeAdmin);

router.get('/', async (req, res) => {
  try {
    const [vehicles] = await pool.execute('SELECT * FROM vehicles ORDER BY created_at DESC');
    const [drivers] = await pool.execute(`SELECT dr.*, v.plate_number FROM drivers dr LEFT JOIN vehicles v ON v.id = dr.vehicle_id ORDER BY dr.created_at DESC`);
    const [bookings] = await pool.execute(`SELECT b.*, v.plate_number, dr.name AS driver_name FROM transport_bookings b LEFT JOIN vehicles v ON v.id = b.vehicle_id LEFT JOIN drivers dr ON dr.id = b.driver_id ORDER BY b.created_at DESC`);
    const [deliveries] = await pool.execute('SELECT * FROM deliveries ORDER BY created_at DESC');
    res.json({ vehicles, drivers, bookings, deliveries });
  } catch (error) {
    console.error('Get transport data error:', error);
    res.status(500).json({ message: 'Failed to get transport data' });
  }
});

router.post('/vehicles', async (req, res) => {
  try {
    const { plate_number, type, capacity, status = 'available' } = req.body;
    if (!plate_number || !type) return res.status(400).json({ message: 'Plate number and vehicle type are required' });
    const [result] = await pool.execute('INSERT INTO vehicles (plate_number, type, capacity, status) VALUES (?, ?, ?, ?)', [plate_number.trim().toUpperCase(), type.trim(), capacity || null, status]);
    const [vehicles] = await pool.execute('SELECT * FROM vehicles WHERE id = ?', [result.insertId]);
    res.status(201).json({ vehicle: vehicles[0] });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'That plate number is already registered' });
    res.status(500).json({ message: 'Failed to register vehicle' });
  }
});

router.post('/drivers', async (req, res) => {
  try {
    const { name, phone, vehicle_id, status = 'available' } = req.body;
    if (!name) return res.status(400).json({ message: 'Driver name is required' });
    const [result] = await pool.execute('INSERT INTO drivers (name, phone, vehicle_id, status) VALUES (?, ?, ?, ?)', [name.trim(), phone || null, vehicle_id || null, status]);
    const [drivers] = await pool.execute(`SELECT dr.*, v.plate_number FROM drivers dr LEFT JOIN vehicles v ON v.id = dr.vehicle_id WHERE dr.id = ?`, [result.insertId]);
    res.status(201).json({ driver: drivers[0] });
  } catch (error) {
    res.status(500).json({ message: 'Failed to register driver' });
  }
});

router.post('/admin/bookings', async (req, res) => {
  try {
    const { customer_id, pickup_location, destination, scheduled_at, passengers, cargo_details } = req.body;
    if (!pickup_location || !destination) return res.status(400).json({ message: 'Pickup and destination are required' });
    const [result] = await pool.execute('INSERT INTO transport_bookings (booking_number, customer_id, pickup_location, destination, scheduled_at, passengers, cargo_details) VALUES (?, ?, ?, ?, ?, ?, ?)', [bookingNumber(), customer_id || null, pickup_location.trim(), destination.trim(), scheduled_at || null, passengers || null, cargo_details || null]);
    const [bookings] = await pool.execute('SELECT * FROM transport_bookings WHERE id = ?', [result.insertId]);
    res.status(201).json({ booking: bookings[0] });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create transport booking' });
  }
});

router.patch('/bookings/:id', async (req, res) => {
  try {
    const { vehicle_id, driver_id, status } = req.body;
    const allowedStatuses = ['requested', 'confirmed', 'assigned', 'on_trip', 'completed', 'cancelled'];
    if (status && !allowedStatuses.includes(status)) return res.status(400).json({ message: 'Invalid trip status' });
    if (vehicle_id) {
      const [[booking]] = await pool.execute('SELECT passengers FROM transport_bookings WHERE id = ?', [req.params.id]);
      const [[vehicle]] = await pool.execute('SELECT capacity FROM vehicles WHERE id = ?', [vehicle_id]);
      if (vehicle?.capacity && booking?.passengers > vehicle.capacity) return res.status(400).json({ message: `This vehicle can carry ${vehicle.capacity} passenger(s), but this booking has ${booking.passengers}.` });
    }
    const [result] = await pool.execute('UPDATE transport_bookings SET vehicle_id = COALESCE(?, vehicle_id), driver_id = COALESCE(?, driver_id), status = COALESCE(?, status) WHERE id = ?', [vehicle_id || null, driver_id || null, status || null, req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Booking not found' });
    const [bookings] = await pool.execute(`SELECT b.*, v.plate_number, dr.name AS driver_name FROM transport_bookings b LEFT JOIN vehicles v ON v.id = b.vehicle_id LEFT JOIN drivers dr ON dr.id = b.driver_id WHERE b.id = ?`, [req.params.id]);
    res.json({ booking: bookings[0] });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update booking' });
  }
});

router.get('/bookings/:id/passengers', async (req, res) => {
  try {
    const [passengers] = await pool.execute('SELECT * FROM transport_passengers WHERE booking_id = ? ORDER BY id', [req.params.id]);
    res.json({ passengers });
  } catch (error) { res.status(500).json({ message: 'Failed to load passengers' }); }
});

router.patch('/bookings/:id/price', async (req, res) => {
  try {
    const { quoted_amount, customer_connected } = req.body;
    if (quoted_amount === undefined || Number(quoted_amount) < 0) return res.status(400).json({ message: 'A valid price is required' });
    const [result] = await pool.execute('UPDATE transport_bookings SET quoted_amount = ?, customer_connected = COALESCE(?, customer_connected), status = IF(status = \'requested\', \'confirmed\', status) WHERE id = ?', [Number(quoted_amount), customer_connected === undefined ? null : Boolean(customer_connected), req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Booking not found' });
    const [[booking]] = await pool.execute('SELECT booking_number, customer_name, customer_email FROM transport_bookings WHERE id = ?', [req.params.id]);
    if (booking?.customer_email) await sendTransportPriceEmail({ email: booking.customer_email, name: booking.customer_name, bookingNumber: booking.booking_number, amount: quoted_amount });
    res.json({ message: 'Transport price saved' });
  } catch (error) { res.status(500).json({ message: 'Failed to save transport price' }); }
});

router.patch('/bookings/:id/passengers/:passengerId', async (req, res) => {
  try {
    const { attendance } = req.body;
    const fareAmount = req.body.fare_amount === undefined ? null : Number(req.body.fare_amount);
    if (!['not_road', 'still_road', 'on_board', 'absent'].includes(attendance)) return res.status(400).json({ message: 'Invalid passenger attendance' });
    if (fareAmount !== null && (!Number.isFinite(fareAmount) || fareAmount < 0)) return res.status(400).json({ message: 'Fare must be a valid non-negative amount' });
    const [result] = await pool.execute('UPDATE transport_passengers SET attendance = ?, fare_amount = COALESCE(?, fare_amount) WHERE id = ? AND booking_id = ?', [attendance, fareAmount, req.params.passengerId, req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Passenger not found' });
    res.json({ message: 'Passenger attendance updated' });
  } catch (error) { res.status(500).json({ message: 'Failed to update passenger attendance' }); }
});

router.patch('/bookings/:id/connect', async (req, res) => {
  try {
    const [result] = await pool.execute('UPDATE transport_bookings SET customer_connected = 1 WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Booking not found' });
    res.json({ message: 'Customer connection enabled' });
  } catch (error) { res.status(500).json({ message: 'Failed to enable customer connection' }); }
});

router.post('/deliveries', async (req, res) => {
  try {
    const { order_id, sender, receiver, pickup_address, dropoff_address } = req.body;
    const [result] = await pool.execute('INSERT INTO deliveries (delivery_number, order_id, sender, receiver, pickup_address, dropoff_address) VALUES (?, ?, ?, ?, ?, ?)', [deliveryNumber(), order_id || null, sender || null, receiver || null, pickup_address || null, dropoff_address || null]);
    const [deliveries] = await pool.execute('SELECT * FROM deliveries WHERE id = ?', [result.insertId]);
    res.status(201).json({ delivery: deliveries[0] });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create delivery' });
  }
});

router.patch('/deliveries/:id', async (req, res) => {
  try {
    const { status, proof_of_delivery } = req.body;
    const allowedStatuses = ['pending', 'dispatched', 'delivered', 'cancelled'];
    if (!allowedStatuses.includes(status)) return res.status(400).json({ message: 'Invalid delivery status' });
    const [result] = await pool.execute('UPDATE deliveries SET status = ?, proof_of_delivery = ?, delivered_at = CASE WHEN ? = \'delivered\' THEN NOW() ELSE delivered_at END WHERE id = ?', [status, proof_of_delivery || null, status, req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Delivery not found' });
    const [deliveries] = await pool.execute('SELECT * FROM deliveries WHERE id = ?', [req.params.id]);
    res.json({ delivery: deliveries[0] });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update delivery' });
  }
});

export default router;
