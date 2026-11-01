import { Router } from 'express';
import pool from '../config/database.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';
import bcrypt from 'bcrypt';

const router = Router();

router.get('/users', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { search = '', role = 'all', status = 'all' } = req.query;
    const conditions = [];
    const params = [];
    if (search) { conditions.push('(name LIKE ? OR email LIKE ? OR phone LIKE ?)'); const term = `%${search}%`; params.push(term, term, term); }
    if (role !== 'all') { conditions.push('role = ?'); params.push(role); }
    if (status !== 'all') { conditions.push('status = ?'); params.push(status); }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const [users] = await pool.execute(`SELECT id, name, email, phone, role, status, created_at FROM users ${where} ORDER BY created_at DESC`, params);
    const [stats] = await pool.execute("SELECT COUNT(*) total, SUM(role = 'customer') customers, SUM(role = 'admin') staff, SUM(status = 'inactive') inactive FROM users");
    res.json({ users, stats: stats[0] });
  } catch (error) { console.error('Get users error:', error); res.status(500).json({ message: 'Failed to get users' }); }
});

router.post('/users', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { name, email, phone, password, role = 'customer' } = req.body;
    if (!name || !email || !password || !['admin', 'customer'].includes(role)) return res.status(400).json({ message: 'Name, email, password and valid role are required' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' });
    const hashedPassword = await bcrypt.hash(password, 12);
    const [result] = await pool.execute('INSERT INTO users (name, email, phone, password, role, status) VALUES (?, ?, ?, ?, ?, \'active\')', [name.trim(), email.trim().toLowerCase(), phone || null, hashedPassword, role]);
    res.status(201).json({ user: { id: result.insertId, name, email: email.trim().toLowerCase(), phone, role, status: 'active' } });
  } catch (error) { if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Email is already registered' }); res.status(500).json({ message: 'Failed to create user' }); }
});

router.patch('/users/:id', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { role, status } = req.body;
    if (role && !['admin', 'customer'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
    if (status && !['active', 'inactive'].includes(status)) return res.status(400).json({ message: 'Invalid status' });
    if (Number(req.params.id) === Number(req.user.id) && status === 'inactive') return res.status(400).json({ message: 'You cannot deactivate your own account' });
    const [result] = await pool.execute('UPDATE users SET role = COALESCE(?, role), status = COALESCE(?, status) WHERE id = ?', [role || null, status || null, req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User updated' });
  } catch (error) { res.status(500).json({ message: 'Failed to update user' }); }
});

router.post('/users/:id/reset-password', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { password } = req.body;
    if (!password || password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' });
    const [result] = await pool.execute('UPDATE users SET password = ?, status = \'active\' WHERE id = ?', [await bcrypt.hash(password, 12), req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Password reset successfully' });
  } catch (error) { res.status(500).json({ message: 'Failed to reset password' }); }
});

router.get('/notifications', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { unread = 'all', type = 'all' } = req.query;
    const conditions = [];
    const params = [];
    if (unread === 'unread') conditions.push('n.read_at IS NULL');
    if (type !== 'all') { conditions.push('u.role = ?'); params.push(type === 'customer' ? 'customer' : 'admin'); }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const [notifications] = await pool.execute(`SELECT n.id, n.title, n.message, n.read_at, n.created_at, u.name AS recipient_name, u.email AS recipient_email, u.role AS recipient_role FROM notifications n JOIN users u ON u.id = n.user_id ${where} ORDER BY n.created_at DESC LIMIT 100`, params);
    const [stats] = await pool.execute("SELECT COUNT(*) total, SUM(read_at IS NULL) unread, SUM(created_at >= CURDATE()) today, SUM(user_id IN (SELECT id FROM users WHERE role = 'customer')) customer_alerts FROM notifications");
    const [settings] = await pool.execute('SELECT setting_key, setting_value FROM notification_settings ORDER BY setting_key');
    res.json({ notifications, stats: stats[0], settings });
  } catch (error) { console.error('Get notifications error:', error); res.status(500).json({ message: 'Failed to get notifications' }); }
});

router.post('/notifications', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { user_id, title, message } = req.body;
    if (!user_id || !title?.trim() || !message?.trim()) return res.status(400).json({ message: 'Recipient, title and message are required' });
    const [result] = await pool.execute("INSERT INTO notifications (user_id, title, message) SELECT id, ?, ? FROM users WHERE id = ? AND status = 'active'", [title.trim(), message.trim(), user_id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Active recipient not found' });
    res.status(201).json({ message: 'Notification sent' });
  } catch (error) { res.status(500).json({ message: 'Failed to send notification' }); }
});

router.patch('/notifications/read-all', authenticate, authorizeAdmin, async (req, res) => {
  try { await pool.execute('UPDATE notifications SET read_at = NOW() WHERE read_at IS NULL'); res.json({ message: 'All notifications marked as read' }); } catch (error) { res.status(500).json({ message: 'Failed to mark notifications as read' }); }
});

router.patch('/notifications/:id/read', authenticate, authorizeAdmin, async (req, res) => {
  try { const [result] = await pool.execute('UPDATE notifications SET read_at = COALESCE(read_at, NOW()) WHERE id = ?', [req.params.id]); if (!result.affectedRows) return res.status(404).json({ message: 'Notification not found' }); res.json({ message: 'Notification marked as read' }); } catch (error) { res.status(500).json({ message: 'Failed to update notification' }); }
});

router.patch('/notification-settings/:key', authenticate, authorizeAdmin, async (req, res) => {
  try { const { enabled } = req.body; if (typeof enabled !== 'boolean') return res.status(400).json({ message: 'Enabled must be boolean' }); const [result] = await pool.execute('UPDATE notification_settings SET setting_value = ? WHERE setting_key = ?', [enabled ? '1' : '0', req.params.key]); if (!result.affectedRows) return res.status(404).json({ message: 'Setting not found' }); res.json({ message: 'Notification setting updated' }); } catch (error) { res.status(500).json({ message: 'Failed to update notification setting' }); }
});

// Dashboard stats (admin only)
router.get('/dashboard', authenticate, authorizeAdmin, async (req, res) => {
  try {
    // Total quotations
    const [quotationStats] = await pool.execute(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) as new_count,
        SUM(CASE WHEN status IN ('under_review', 'need_more_info', 'quotation_preparing', 'quotation_sent') THEN 1 ELSE 0 END) as pending_count,
        SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved_count,
        SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected_count,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_count,
        SUM(CASE WHEN status IN ('under_review', 'need_more_info', 'quotation_preparing', 'quotation_sent', 'approved', 'in_progress', 'ready', 'dispatched', 'delivered') THEN 1 ELSE 0 END) as active_count
      FROM quotations
    `);

    // Total customers
    const [customerStats] = await pool.execute(
      "SELECT COUNT(*) as total FROM users WHERE role = 'customer'"
    );

    // Recent quotations
    const [recentQuotations] = await pool.execute(`
      SELECT q.*, d.name as department_name 
      FROM quotations q 
      LEFT JOIN departments d ON q.department_id = d.id
      ORDER BY q.created_at DESC LIMIT 10
    `);

    // Department stats
    const [departmentStats] = await pool.execute(`
      SELECT d.name, d.color, COUNT(q.id) as quotation_count
      FROM departments d
      LEFT JOIN quotations q ON d.id = q.department_id
      GROUP BY d.id
      ORDER BY quotation_count DESC
    `);

    // Monthly stats (last 6 months)
    const [monthlyStats] = await pool.execute(`
      SELECT 
        DATE_FORMAT(created_at, '%Y-%m') as month,
        COUNT(*) as count
      FROM quotations
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
      GROUP BY month
      ORDER BY month ASC
    `);

    res.json({
      stats: {
        quotations: quotationStats[0],
        customers: customerStats[0].total,
        activeRequests: quotationStats[0].active_count || 0,
      },
      recentQuotations,
      departmentStats,
      monthlyStats,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Failed to get dashboard data' });
  }
});

// Get departments
router.get('/departments', authenticate, async (req, res) => {
  try {
    const [departments] = await pool.execute('SELECT * FROM departments ORDER BY name');
    res.json({ departments });
  } catch (error) {
    console.error('Get departments error:', error);
    res.status(500).json({ message: 'Failed to get departments' });
  }
});

// Get services by department
router.get('/services/:departmentId', authenticate, async (req, res) => {
  try {
    const [services] = await pool.execute(
      'SELECT * FROM services WHERE department_id = ? ORDER BY name',
      [req.params.departmentId]
    );
    res.json({ services });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: 'Failed to get services' });
  }
});

// Update quotation notes (admin only)
router.patch('/quotations/:id/notes', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { admin_notes } = req.body;

    const [result] = await pool.execute(
      'UPDATE quotations SET admin_notes = ? WHERE id = ?',
      [admin_notes, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    res.json({ message: 'Notes updated' });
  } catch (error) {
    console.error('Update notes error:', error);
    res.status(500).json({ message: 'Failed to update notes' });
  }
});

export default router;
