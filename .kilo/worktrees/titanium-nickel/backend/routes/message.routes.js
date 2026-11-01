import { Router } from 'express';
import pool from '../config/database.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';
import multer from 'multer';
import path from 'path';
import { mkdir } from 'fs/promises';

const router = Router();
const uploadDirectory = path.join(process.cwd(), 'uploads', 'messages');
const upload = multer({
  dest: uploadDirectory,
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    const allowed = file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/') || file.mimetype.startsWith('audio/') || ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.mimetype);
    callback(null, allowed);
  },
});

router.get('/mine', authenticate, async (req, res) => {
  try {
    const [messages] = await pool.execute(`SELECT m.*, s.name AS sender_name, s.role AS sender_role FROM messages m JOIN users s ON s.id = m.sender_id WHERE m.customer_id = ? ORDER BY m.created_at ASC`, [req.user.id]);
    await pool.execute('UPDATE messages SET read_at = NOW() WHERE customer_id = ? AND sender_id <> ? AND read_at IS NULL', [req.user.id, req.user.id]);
    res.json({ messages });
  } catch (error) { res.status(500).json({ message: 'Failed to load messages' }); }
});

router.post('/mine', authenticate, async (req, res) => {
  await mkdir(uploadDirectory, { recursive: true });
  upload.single('attachment')(req, res, async (uploadError) => {
    if (uploadError) return res.status(400).json({ message: 'Attachment must be a supported file under 25MB.' });
  try {
    const { message, request_id } = req.body;
    if (!message?.trim() && !req.file) return res.status(400).json({ message: 'Message or attachment is required' });
    const [result] = await pool.execute('INSERT INTO messages (customer_id, sender_id, request_id, message, attachment_path, attachment_name, attachment_type) VALUES (?, ?, ?, ?, ?, ?, ?)', [req.user.id, req.user.id, request_id || null, message?.trim() || '', req.file ? `/uploads/messages/${req.file.filename}` : null, req.file?.originalname || null, req.file?.mimetype || null]);
    res.status(201).json({ id: result.insertId, message: 'Message sent' });
  } catch (error) { res.status(500).json({ message: 'Failed to send message' }); }
  });
});

router.get('/', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { status = 'all' } = req.query;
    const condition = status === 'unread' ? 'AND m.read_at IS NULL AND m.sender_id <> m.customer_id' : status === 'resolved' ? 'AND m.resolved_at IS NOT NULL' : status === 'open' ? 'AND m.resolved_at IS NULL' : '';
    const [messages] = await pool.execute(`SELECT m.*, c.name AS customer_name, c.email AS customer_email, s.name AS sender_name, s.role AS sender_role FROM messages m JOIN users c ON c.id = m.customer_id JOIN users s ON s.id = m.sender_id WHERE 1=1 ${condition} ORDER BY m.created_at ASC`, []);
    const [stats] = await pool.execute("SELECT COUNT(*) total, SUM(read_at IS NULL AND sender_id <> customer_id) unread, SUM(resolved_at IS NULL) open_count, SUM(resolved_at IS NULL AND sender_id = customer_id AND read_at IS NULL) awaiting_reply, SUM(resolved_at IS NOT NULL) resolved FROM messages");
    res.json({ messages, stats: stats[0] });
  } catch (error) { res.status(500).json({ message: 'Failed to load messages' }); }
});

router.post('/', authenticate, authorizeAdmin, async (req, res) => {
  await mkdir(uploadDirectory, { recursive: true });
  upload.single('attachment')(req, res, async (uploadError) => {
    if (uploadError) return res.status(400).json({ message: 'Attachment must be a supported file under 25MB.' });
  try {
    const { customer_id, message, request_id } = req.body;
    if (!customer_id || (!message?.trim() && !req.file)) return res.status(400).json({ message: 'Customer and message or attachment are required' });
    const [result] = await pool.execute('INSERT INTO messages (customer_id, sender_id, request_id, message, attachment_path, attachment_name, attachment_type) SELECT ?, ?, ?, ?, ?, ?, ? FROM users WHERE id = ? AND role = \'customer\' AND status = \'active\'', [customer_id, req.user.id, request_id || null, message?.trim() || '', req.file ? `/uploads/messages/${req.file.filename}` : null, req.file?.originalname || null, req.file?.mimetype || null, customer_id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Active customer not found' });
    res.status(201).json({ id: result.insertId, message: 'Reply sent' });
  } catch (error) { res.status(500).json({ message: 'Failed to send reply' }); }
  });
});

router.patch('/:id/read', authenticate, authorizeAdmin, async (req, res) => {
  try { const [result] = await pool.execute('UPDATE messages SET read_at = COALESCE(read_at, NOW()) WHERE id = ?', [req.params.id]); if (!result.affectedRows) return res.status(404).json({ message: 'Message not found' }); res.json({ message: 'Message marked as read' }); } catch (error) { res.status(500).json({ message: 'Failed to mark message as read' }); }
});

router.patch('/:id/resolve', authenticate, authorizeAdmin, async (req, res) => {
  try { const [result] = await pool.execute('UPDATE messages SET resolved_at = COALESCE(resolved_at, NOW()) WHERE id = ?', [req.params.id]); if (!result.affectedRows) return res.status(404).json({ message: 'Message not found' }); res.json({ message: 'Conversation resolved' }); } catch (error) { res.status(500).json({ message: 'Failed to resolve conversation' }); }
});

export default router;
