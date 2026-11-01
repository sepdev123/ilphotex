import { Router } from 'express';
import pool from '../config/database.js';
import { validateQuotation } from '../middleware/validate.middleware.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';
import multer from 'multer';
import path from 'path';
import { mkdir } from 'fs/promises';

const router = Router();

const uploadDirectory = path.join(process.cwd(), 'uploads');
const upload = multer({
  dest: uploadDirectory,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    callback(null, allowedTypes.includes(file.mimetype));
  },
});

// Generate reference code
const generateReferenceCode = () => {
  const date = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ILP-REQ-${date}-${random}`;
};

// Create quotation (public)
router.post('/', async (req, res, next) => {
  await mkdir(uploadDirectory, { recursive: true });
  upload.single('attachment')(req, res, (error) => {
    if (error) return res.status(400).json({ message: 'Attachment must be a PDF, Word document, JPG or PNG under 5MB.' });
    next();
  });
}, validateQuotation, async (req, res) => {
  try {
    const {
      name, email, phone, company, department_id, service_name, specific_service,
      message, quantity, location, preferred_start_date, preferred_completion_date,
      budget, additional_notes,
    } = req.body;

    const referenceCode = generateReferenceCode();
    const [customers] = await pool.execute('SELECT id FROM users WHERE email = ? AND role = \'customer\'', [email]);
    const customerId = customers[0]?.id || null;

    const [result] = await pool.execute(
      `INSERT INTO quotations 
       (reference_code, request_number, customer_id, customer_name, customer_email, customer_phone, company,
         department_id, service_name, specific_service, message, quantity, location, preferred_start_date,
          preferred_completion_date, budget, additional_notes, attachment_path, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
      [referenceCode, referenceCode, customerId, name, email, phone, company || null, department_id,
        service_name, specific_service, message, quantity, location, preferred_start_date || null,
          preferred_completion_date || null, budget, additional_notes, req.file ? `/uploads/${req.file.filename}` : null]
    );

    res.status(201).json({
      message: 'Quotation request submitted successfully',
      referenceCode,
      requestNumber: referenceCode,
      id: result.insertId,
    });
  } catch (error) {
    console.error('Create quotation error:', error);
    res.status(500).json({ message: 'Failed to submit quotation' });
  }
});

// Get all quotations (admin only)
router.get('/', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT q.*, d.name as department_name 
      FROM quotations q 
      LEFT JOIN departments d ON q.department_id = d.id
    `;
    const params = [];

    if (status && status !== 'all') {
      query += ' WHERE q.status = ?';
      params.push(status);
    }

    query += ' ORDER BY q.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [quotations] = await pool.execute(query, params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM quotations';
    if (status && status !== 'all') {
      countQuery += ' WHERE status = ?';
    }
    const [countResult] = await pool.execute(
      countQuery,
      status && status !== 'all' ? [status] : []
    );

    res.json({
      quotations,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: countResult[0].total,
        pages: Math.ceil(countResult[0].total / limit),
      },
    });
  } catch (error) {
    console.error('Get quotations error:', error);
    res.status(500).json({ message: 'Failed to get quotations' });
  }
});

// Get the authenticated customer's requests.
router.get('/mine', authenticate, async (req, res) => {
  try {
    const [quotations] = await pool.execute(
      `SELECT q.*, d.name AS department_name
       FROM quotations q
       LEFT JOIN departments d ON q.department_id = d.id
       WHERE q.customer_id = ? OR q.customer_email = (SELECT email FROM users WHERE id = ?)
       ORDER BY q.created_at DESC`,
      [req.user.id, req.user.id]
    );
    res.json({ quotations });
  } catch (error) {
    console.error('Get customer requests error:', error);
    res.status(500).json({ message: 'Failed to get customer requests' });
  }
});

// Approve or reject a quotation belonging to the authenticated customer.
router.patch('/:id/customer-decision', authenticate, async (req, res) => {
  try {
    const { decision } = req.body;
    if (!['approved', 'rejected'].includes(decision)) {
      return res.status(400).json({ message: 'Decision must be approved or rejected' });
    }

    const [result] = await pool.execute(
      `UPDATE quotations SET status = ?
       WHERE id = ? AND customer_id = ? AND status = 'quotation_sent'`,
      [decision, req.params.id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Quotation not found or no longer available for a decision' });
    }

    await pool.execute(
      'INSERT INTO notifications (user_id, title, message) SELECT id, ?, ? FROM users WHERE role = \'admin\' LIMIT 1',
      ['Customer quotation decision', `A customer ${decision} quotation ${req.params.id}.`]
    );
    res.json({ message: `Quotation ${decision}`, status: decision });
  } catch (error) {
    console.error('Customer quotation decision error:', error);
    res.status(500).json({ message: 'Failed to update quotation decision' });
  }
});

// Get single quotation (admin only)
router.get('/:id', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const [quotations] = await pool.execute(
      `SELECT q.*, d.name as department_name 
       FROM quotations q 
       LEFT JOIN departments d ON q.department_id = d.id 
       WHERE q.id = ?`,
      [req.params.id]
    );

    if (quotations.length === 0) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    res.json({ quotation: quotations[0] });
  } catch (error) {
    console.error('Get quotation error:', error);
    res.status(500).json({ message: 'Failed to get quotation' });
  }
});

// Update quotation status (admin only)
router.patch('/:id/status', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const { status, admin_notes } = req.body;
    const validStatuses = ['new', 'under_review', 'need_more_info', 'quotation_preparing', 'quotation_sent', 'approved', 'rejected', 'in_progress', 'ready', 'dispatched', 'delivered', 'completed', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const [result] = await pool.execute(
      'UPDATE quotations SET status = ?, admin_notes = ? WHERE id = ?',
      [status, admin_notes || null, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    const [quotation] = await pool.execute('SELECT customer_id, customer_name FROM quotations WHERE id = ?', [req.params.id]);
    if (quotation[0]?.customer_id) {
      await pool.execute(
        'INSERT INTO notifications (user_id, title, message) VALUES (?, ?, ?)',
        [quotation[0].customer_id, 'Request status updated', `Request ${req.params.id} is now ${status.replaceAll('_', ' ')}.`]
      );
    }

    res.json({ message: 'Quotation status updated' });
  } catch (error) {
    console.error('Update quotation error:', error);
    res.status(500).json({ message: 'Failed to update quotation' });
  }
});

// Delete quotation (admin only)
router.delete('/:id', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const [result] = await pool.execute(
      'DELETE FROM quotations WHERE id = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Quotation not found' });
    }

    res.json({ message: 'Quotation deleted' });
  } catch (error) {
    console.error('Delete quotation error:', error);
    res.status(500).json({ message: 'Failed to delete quotation' });
  }
});

export default router;
