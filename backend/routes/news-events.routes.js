import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { mkdir, unlink } from 'fs/promises';
import pool from '../config/database.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';

const router = Router();
const uploadDirectory = path.join(process.cwd(), 'uploads', 'news-events');
const allowedImages = ['image/jpeg', 'image/png', 'image/webp'];
const allowedVideos = ['video/mp4', 'video/webm', 'video/quicktime'];
const storage = multer.diskStorage({
    destination: async (req, file, callback) => {
        await mkdir(uploadDirectory, { recursive: true });
        callback(null, uploadDirectory);
    },
    filename: (req, file, callback) => {
        const extension = path.extname(file.originalname).toLowerCase();
        callback(null, `${Date.now()}-${Math.random().toString(36).slice(2, 10)}${extension}`);
    },
});
const upload = multer({
    storage,
    limits: { fileSize: 50 * 1024 * 1024, files: 12 },
    fileFilter: (req, file, callback) => {
        if ((file.fieldname === 'primary_photo' || file.fieldname === 'secondary_photos') && allowedImages.includes(file.mimetype)) return callback(null, true);
        if (file.fieldname === 'video' && allowedVideos.includes(file.mimetype)) return callback(null, true);
        callback(new Error('Upload must be a JPG, PNG, WebP image or MP4, WebM video.'));
    },
});

const toPublicPath = (file) => file ? `/uploads/news-events/${file.filename}` : null;
const parsePhotos = (value) => {
    if (!value) return [];
    try { return Array.isArray(value) ? value : JSON.parse(value); } catch { return []; }
};
const normalizePost = (post) => ({ ...post, secondary_photos: parsePhotos(post.secondary_photos) });

router.get('/', async (req, res) => {
    try {
        const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
        const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 20);
        const offset = (page - 1) * limit;
        const [rows] = await pool.execute('SELECT id, type, title, reference_code, excerpt, body, primary_photo, secondary_photos, video_path, published_at, created_at FROM news_events ORDER BY published_at DESC, id DESC LIMIT ? OFFSET ?', [limit, offset]);
        const [count] = await pool.execute('SELECT COUNT(*) AS total FROM news_events');
        const total = Number(count[0].total);
        res.json({ posts: rows.map(normalizePost), pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
    } catch (error) {
        console.error('Get events/news error:', error);
        res.status(500).json({ message: 'Failed to load events and news' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT id, type, title, reference_code, excerpt, body, primary_photo, secondary_photos, video_path, published_at, created_at FROM news_events WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ message: 'Publication not found' });
        res.json({ post: normalizePost(rows[0]) });
    } catch (error) {
        console.error('Get event/news error:', error);
        res.status(500).json({ message: 'Failed to load publication' });
    }
});

router.post('/', authenticate, authorizeAdmin, (req, res, next) => {
    upload.fields([
        { name: 'primary_photo', maxCount: 1 },
        { name: 'secondary_photos', maxCount: 10 },
        { name: 'video', maxCount: 1 },
    ])(req, res, (error) => {
        if (error) return res.status(400).json({ message: error.message || 'Invalid upload' });
        next();
    });
}, async (req, res) => {
    try {
        const { type, title, reference_code, excerpt, body, published_at } = req.body;
        if (!['UPDATE', 'TRAINING', 'EVENT', 'NEWS'].includes(type) || !title?.trim() || !excerpt?.trim()) return res.status(400).json({ message: 'Type, title and excerpt are required' });
        const primaryPhoto = toPublicPath(req.files?.primary_photo?.[0]);
        const secondaryPhotos = (req.files?.secondary_photos || []).map(toPublicPath);
        const videoPath = toPublicPath(req.files?.video?.[0]);
        const publishDate = published_at ? new Date(published_at) : new Date();
        if (Number.isNaN(publishDate.getTime())) return res.status(400).json({ message: 'Invalid publication date' });
        const [result] = await pool.execute(`INSERT INTO news_events (type, title, reference_code, excerpt, body, primary_photo, secondary_photos, video_path, published_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [type, title.trim(), reference_code?.trim() || null, excerpt.trim(), body?.trim() || null, primaryPhoto, JSON.stringify(secondaryPhotos), videoPath, publishDate, req.user.id]);
        res.status(201).json({ message: 'Publication created', id: result.insertId });
    } catch (error) {
        console.error('Create event/news error:', error);
        res.status(500).json({ message: 'Failed to create publication' });
    }
});

router.delete('/:id', authenticate, authorizeAdmin, async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT primary_photo, secondary_photos, video_path FROM news_events WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ message: 'Publication not found' });
        const post = normalizePost(rows[0]);
        await pool.execute('DELETE FROM news_events WHERE id = ?', [req.params.id]);
        const files = [post.primary_photo, ...post.secondary_photos, post.video_path].filter(Boolean);
        await Promise.all(files.map(async (file) => { try { await unlink(path.join(process.cwd(), file.replace(/^\//, ''))); } catch { /* file may already be absent */ } }));
        res.json({ message: 'Publication deleted' });
    } catch (error) {
        console.error('Delete event/news error:', error);
        res.status(500).json({ message: 'Failed to delete publication' });
    }
});

export default router;
