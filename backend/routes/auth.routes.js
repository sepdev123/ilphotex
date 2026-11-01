import { Router } from 'express';
import pool from '../config/database.js';
import { generateToken } from '../config/jwt.js';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { validateRegistration, validateLogin } from '../middleware/validate.middleware.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { sendOtpEmail } from '../config/mailer.js';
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

const OTP_MINUTES = 10;
const createOtp = () => String(crypto.randomInt(100000, 1000000));
const hashOtp = (code) => crypto.createHash('sha256').update(code).digest('hex');

const issueOtp = async (user, purpose) => {
  const code = createOtp();
  await pool.execute('UPDATE auth_otps SET used_at = NOW() WHERE user_id = ? AND purpose = ? AND used_at IS NULL', [user.id, purpose]);
  const [result] = await pool.execute(
    `INSERT INTO auth_otps (user_id, purpose, code_hash, expires_at) VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL ${OTP_MINUTES} MINUTE))`,
    [user.id, purpose, hashOtp(code)]
  );

  try {
    await sendOtpEmail({ email: user.email, name: user.name, code, purpose });
    console.info(`[OTP:${purpose}] Email sent successfully to ${user.email}`);
  } catch (error) {
    await pool.execute('UPDATE auth_otps SET used_at = NOW() WHERE id = ?', [result.insertId]);
    console.error(`[OTP:${purpose}] Email delivery failed for ${user.email}:`, error.message);
    const deliveryError = new Error('OTP email delivery failed');
    deliveryError.code = 'OTP_EMAIL_DELIVERY_FAILED';
    throw deliveryError;
  }

  return result.insertId;
};

const verifyOtp = async (challengeId, code, purpose) => {
  const [rows] = await pool.execute('SELECT * FROM auth_otps WHERE id = ? AND purpose = ? AND used_at IS NULL', [challengeId, purpose]);
  const challenge = rows[0];
  if (!challenge || new Date(challenge.expires_at) < new Date() || challenge.attempts >= 5) return null;
  await pool.execute('UPDATE auth_otps SET attempts = attempts + 1 WHERE id = ?', [challengeId]);
  if (!crypto.timingSafeEqual(Buffer.from(challenge.code_hash), Buffer.from(hashOtp(String(code))))) return null;
  await pool.execute('UPDATE auth_otps SET used_at = NOW() WHERE id = ?', [challengeId]);
  return challenge.user_id;
};

// Register
router.post('/register', validateRegistration, async (req, res) => {
  try {
    const { name, email, phone, password, account_type, business_name, school_name, province, district, sector, cell, latitude, longitude } = req.body;

    // Check if email exists
    const [existing] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert user
    const [result] = await pool.execute(
      'INSERT INTO users (name, email, phone, password, role, account_type, business_name, school_name, province, district, sector, cell, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, email, phone, hashedPassword, 'customer', account_type, business_name, school_name, province, district, sector, cell, latitude, longitude]
    );

    // Generate token
    const token = generateToken({
      id: result.insertId,
      email,
      name,
      role: 'customer',
    });

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: { id: result.insertId, name, email, phone, role: 'customer', account_type, business_name, school_name, province, district, sector, cell, latitude, longitude },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// Login
router.post('/login', validateLogin, async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const [users] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = users[0];

    if (user.status === 'inactive') {
      return res.status(403).json({ message: 'This account is inactive. Please contact an administrator.' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const challengeId = await issueOtp(user, 'login');
    res.json({ message: `A verification code was sent to ${user.email}`, otpRequired: true, challengeId, email: user.email });
  } catch (error) {
    console.error('Login error:', error);
    if (error.code === 'OTP_EMAIL_DELIVERY_FAILED') {
      return res.status(503).json({ message: 'We could not send the verification code. Please try again later.' });
    }
    res.status(500).json({ message: 'Login failed' });
  }
});

router.post('/login/verify-otp', async (req, res) => {
  try {
    const { challengeId, code } = req.body;
    if (!challengeId || !/^\d{6}$/.test(String(code || ''))) return res.status(400).json({ message: 'A valid 6-digit OTP is required' });
    const userId = await verifyOtp(challengeId, code, 'login');
    if (!userId) return res.status(400).json({ message: 'Invalid or expired verification code' });
    const [users] = await pool.execute('SELECT id, name, email, phone, role, account_type, business_name, school_name, province, district, sector, cell, latitude, longitude FROM users WHERE id = ?', [userId]);
    const user = users[0];
    const token = generateToken({ id: user.id, email: user.email, name: user.name, role: user.role });
    res.json({ message: 'Login successful', token, user });
  } catch (error) {
    console.error('Login OTP error:', error);
    res.status(500).json({ message: 'Could not verify login code' });
  }
});

router.post('/password/forgot', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const [users] = await pool.execute('SELECT id, name, email FROM users WHERE email = ?', [email]);
    if (!users.length) return res.status(404).json({ message: 'No account was found with that email' });
    const challengeId = await issueOtp(users[0], 'password_reset');
    res.json({ message: `A password reset code was sent to ${email}`, challengeId, email });
  } catch (error) {
    console.error('Forgot password error:', error);
    if (error.code === 'OTP_EMAIL_DELIVERY_FAILED') {
      return res.status(503).json({ message: 'We could not send the password reset code. Please try again later.' });
    }
    res.status(500).json({ message: 'Could not send password reset code' });
  }
});

router.post('/password/reset', async (req, res) => {
  try {
    const { challengeId, code, password } = req.body;
    if (!challengeId || !/^\d{6}$/.test(String(code || '')) || !password || password.length < 8 || !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      return res.status(400).json({ message: 'Enter a valid OTP and a password with 8+ characters, uppercase, lowercase, and number' });
    }
    const userId = await verifyOtp(challengeId, code, 'password_reset');
    if (!userId) return res.status(400).json({ message: 'Invalid or expired verification code' });
    const hashedPassword = await bcrypt.hash(password, 12);
    await pool.execute('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, userId]);
    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({ message: 'Could not reset password' });
  }
});

// Get current user
router.get('/me', authenticate, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, name, email, phone, avatar_path, role, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user: users[0] });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Failed to get user' });
  }
});

router.get('/profile', authenticate, async (req, res) => {
  try {
    const [users] = await pool.execute('SELECT id, name, email, phone, avatar_path, role, created_at FROM users WHERE id = ?', [req.user.id]);
    if (!users.length) return res.status(404).json({ message: 'Profile not found' });
    res.json({ user: users[0] });
  } catch (error) { res.status(500).json({ message: 'Failed to get profile' }); }
});

router.patch('/profile', authenticate, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    if (!name?.trim() || !email?.trim() || !phone?.trim()) return res.status(400).json({ message: 'Name, email and phone are required' });
    await pool.execute('UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?', [name.trim(), email.trim().toLowerCase(), phone.trim(), req.user.id]);
    const [users] = await pool.execute('SELECT id, name, email, phone, avatar_path, role, created_at FROM users WHERE id = ?', [req.user.id]);
    res.json({ message: 'Profile updated', user: users[0] });
  } catch (error) { if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'That email is already in use' }); res.status(500).json({ message: 'Failed to update profile' }); }
});

router.post('/profile/avatar', authenticate, (req, res, next) => {
  avatarUpload.single('avatar')(req, res, (error) => { if (error || !req.file) return res.status(400).json({ message: 'Please upload a JPG, PNG or WebP image under 5MB.' }); next(); });
}, async (req, res) => {
  try {
    const avatarPath = `/uploads/avatars/${req.file.filename}`;
    await pool.execute('UPDATE users SET avatar_path = ? WHERE id = ?', [avatarPath, req.user.id]);
    res.json({ message: 'Profile photo updated', avatar_path: avatarPath });
  } catch { res.status(500).json({ message: 'Failed to update profile photo' }); }
});

router.patch('/profile/password', authenticate, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 8 || !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) return res.status(400).json({ message: 'New password must be 8+ characters with uppercase, lowercase and a number.' });
    const [users] = await pool.execute('SELECT password FROM users WHERE id = ?', [req.user.id]);
    if (!users.length || !(await bcrypt.compare(currentPassword, users[0].password))) return res.status(400).json({ message: 'Current password is incorrect.' });
    await pool.execute('UPDATE users SET password = ? WHERE id = ?', [await bcrypt.hash(newPassword, 12), req.user.id]);
    res.json({ message: 'Password changed successfully.' });
  } catch { res.status(500).json({ message: 'Failed to change password' }); }
});

export default router;
