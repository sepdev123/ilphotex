import { Router } from 'express';
import pool from '../config/database.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';
import bcrypt from 'bcrypt';
import multer from 'multer';
import path from 'path';
import { mkdir } from 'fs/promises';

const router = Router();
const avatarDirectory = path.join(process.cwd(), 'uploads', 'avatars');
const avatarUpload = multer({
  storage: multer.diskStorage({
    destination: async (req, file, callback) => { await mkdir(avatarDirectory, { recursive: true }); callback(null, avatarDirectory); },
    filename: (req, file, callback) => callback(null, `${req.user.id}-${Date.now()}${path.extname(file.originalname).toLowerCase()}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => callback(null, ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)),
});

router.get('/notifications', authenticate, async (req, res) => {
  try {
    const [notifications] = await pool.execute('SELECT id, title, message, read_at, created_at FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50', [req.user.id]);
    res.json({ notifications });
  } catch (error) { console.error('Get customer notifications error:', error); res.status(500).json({ message: 'Failed to get notifications' }); }
});

router.patch('/notifications/:id/read', authenticate, async (req, res) => {
  try {
    const [result] = await pool.execute('UPDATE notifications SET read_at = COALESCE(read_at, NOW()) WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Notification not found' });
    res.json({ message: 'Notification marked as read' });
  } catch (error) { res.status(500).json({ message: 'Failed to update notification' }); }
});

// Get the authenticated customer's own profile.
router.get('/profile', authenticate, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, name, email, phone, avatar_path, role, created_at FROM users WHERE id = ? AND role = \'customer\'',
      [req.user.id]
    );
    if (users.length === 0) return res.status(404).json({ message: 'Profile not found' });
    res.json({ customer: users[0] });
  } catch (error) {
    console.error('Get customer profile error:', error);
    res.status(500).json({ message: 'Failed to get profile' });
  }
});

// Update the authenticated customer's own profile.
router.patch('/profile', authenticate, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) return res.status(400).json({ message: 'Name, email and phone are required' });
    const [result] = await pool.execute(
      'UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ? AND role = \'customer\'',
      [name.trim(), email.trim().toLowerCase(), phone.trim(), req.user.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Profile not found' });
    const [users] = await pool.execute('SELECT id, name, email, phone, avatar_path, role, created_at FROM users WHERE id = ?', [req.user.id]);
    res.json({ message: 'Profile updated', customer: users[0] });
  } catch (error) {
    console.error('Update customer profile error:', error);
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'That email is already in use' });
    res.status(500).json({ message: 'Failed to update profile' });
  }
});

router.post('/profile/avatar', authenticate, (req, res, next) => {
  avatarUpload.single('avatar')(req, res, (error) => {
    if (error || !req.file) return res.status(400).json({ message: 'Please upload a JPG, PNG or WebP image under 5MB.' });
    next();
  });
}, async (req, res) => {
  try {
    const avatarPath = `/uploads/avatars/${req.file.filename}`;
    const [result] = await pool.execute('UPDATE users SET avatar_path = ? WHERE id = ? AND role = \'customer\'', [avatarPath, req.user.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Profile not found' });
    res.json({ message: 'Profile photo updated', avatar_path: avatarPath });
  } catch (error) {
    console.error('Update customer avatar error:', error);
    res.status(500).json({ message: 'Failed to update profile photo' });
  }
});

router.patch('/profile/password', authenticate, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 8 || !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) return res.status(400).json({ message: 'New password must be 8+ characters with uppercase, lowercase and a number.' });
    const [users] = await pool.execute('SELECT password FROM users WHERE id = ? AND role = \'customer\'', [req.user.id]);
    if (!users.length || !(await bcrypt.compare(currentPassword, users[0].password))) return res.status(400).json({ message: 'Current password is incorrect.' });
    await pool.execute('UPDATE users SET password = ? WHERE id = ?', [await bcrypt.hash(newPassword, 12), req.user.id]);
    res.json({ message: 'Password changed successfully.' });
  } catch (error) {
    console.error('Change customer password error:', error);
    res.status(500).json({ message: 'Failed to change password' });
  }
});

// Get all customers (admin only)
router.get('/', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT u.id, u.name, u.email, u.phone, u.role, u.created_at,
             COUNT(q.id) as total_quotations
      FROM users u
      LEFT JOIN quotations q ON u.id = q.customer_id
      WHERE u.role = 'customer'
    `;
    const params = [];

    if (search) {
      query += ' AND (u.name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    query += ' GROUP BY u.id ORDER BY u.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [customers] = await pool.execute(query, params);

    // Get total count
    let countQuery = "SELECT COUNT(*) as total FROM users WHERE role = 'customer'";
    if (search) {
      countQuery += ' AND (name LIKE ? OR email LIKE ? OR phone LIKE ?)';
    }
    const [countResult] = await pool.execute(
      countQuery,
      search ? [`%${search}%`, `%${search}%`, `%${search}%`] : []
    );

    res.json({
      customers,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: countResult[0].total,
        pages: Math.ceil(countResult[0].total / limit),
      },
    });
  } catch (error) {
    console.error('Get customers error:', error);
    res.status(500).json({ message: 'Failed to get customers' });
  }
});

// Get single customer (admin only)
router.get('/:id', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?',
      [req.params.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    // Get customer quotations
    const [quotations] = await pool.execute(
      'SELECT * FROM quotations WHERE customer_id = ? ORDER BY created_at DESC',
      [req.params.id]
    );

    res.json({ customer: users[0], quotations });
  } catch (error) {
    console.error('Get customer error:', error);
    res.status(500).json({ message: 'Failed to get customer' });
  }
});

// Update customer (admin only)
router.patch('/:id', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const [result] = await pool.execute(
      'UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?',
      [name, email, phone, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    res.json({ message: 'Customer updated' });
  } catch (error) {
    console.error('Update customer error:', error);
    res.status(500).json({ message: 'Failed to update customer' });
  }
});

// Delete customer (admin only)
router.delete('/:id', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const [result] = await pool.execute(
      'DELETE FROM users WHERE id = ? AND role = ?',
      [req.params.id, 'customer']
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    res.json({ message: 'Customer deleted' });
  } catch (error) {
    console.error('Delete customer error:', error);
    res.status(500).json({ message: 'Failed to delete customer' });
  }
});

export default router;
