import { Router } from 'express';
import fs from 'fs/promises';
import multer from 'multer';
import path from 'path';
import pool from '../config/database.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';

const router = Router();
const marketUploadDir = path.join(process.cwd(), 'uploads', 'market');

await fs.mkdir(marketUploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (_, __, cb) => cb(null, marketUploadDir),
    filename: (_, file, cb) => {
        const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '-');
        const unique = `${Date.now()}-${Math.round(Math.random() * 100000)}-${safe}`;
        cb(null, unique);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 15 * 1024 * 1024 },
    fileFilter: (_, file, cb) => {
        const allowedImages = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
        const allowedVideos = ['video/mp4', 'video/webm', 'video/quicktime'];
        const allowed = [...allowedImages, ...allowedVideos];

        if (allowed.includes(file.mimetype)) {
            cb(null, true);
            return;
        }

        cb(new Error('Only JPG, PNG, WEBP images and MP4, WEBM, MOV video files are allowed.'));
    },
});

const normalizeProduct = (row) => ({
    id: row.id,
    category_id: row.category_id,
    category_name: row.category_name || 'Uncategorized',
    name: row.name,
    short_description: row.short_description || '',
    description: row.description || '',
    price: Number(row.price || 0),
    stock_quantity: Number(row.stock_quantity || 0),
    reviews: Number(row.reviews_count || 0),
    sku: row.sku || '',
    image_url: row.image_url || '',
    gallery_images: Array.isArray(row.gallery_images) ? row.gallery_images : parseJsonArray(row.gallery_images),
    video_url: row.video_url || '',
    is_featured: Boolean(row.is_featured),
    is_active: Boolean(row.is_active),
    created_at: row.created_at,
    updated_at: row.updated_at,
});

function parseJsonArray(value) {
    if (!value) return [];
    try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function humanizeSlug(value) {
    return String(value || '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'market-category';
}

async function getOrCreateCategory(categoryName, categoryId) {
    if (categoryId) {
        const [rows] = await pool.execute('SELECT * FROM market_categories WHERE id = ?', [categoryId]);
        if (rows.length) return rows[0].id;
    }

    const trimmedName = String(categoryName || '').trim();
    if (!trimmedName) return null;

    const slug = humanizeSlug(trimmedName);
    const [existing] = await pool.execute('SELECT id FROM market_categories WHERE LOWER(name) = LOWER(?) OR slug = ?', [trimmedName, slug]);
    if (existing.length) return existing[0].id;

    const [result] = await pool.execute(
        'INSERT INTO market_categories (name, slug, description) VALUES (?, ?, ?)',
        [trimmedName, slug, `Products grouped under ${trimmedName}`]
    );

    return result.insertId;
}

router.get('/market/categories', async (req, res) => {
    try {
        const [categories] = await pool.execute(
            'SELECT id, name, slug, description FROM market_categories ORDER BY name ASC'
        );
        res.json({ categories });
    } catch (error) {
        console.error('Get market categories error:', error);
        res.status(500).json({ message: 'Failed to load categories' });
    }
});

router.get('/market/products', async (req, res) => {
    try {
        const { category } = req.query;
        let query = `
      SELECT mp.*, mc.name AS category_name
      FROM market_products mp
      LEFT JOIN market_categories mc ON mc.id = mp.category_id
      WHERE mp.is_active = 1
    `;
        const params = [];

        if (category && category !== 'all') {
            query += ' AND LOWER(mc.name) = LOWER(?)';
            params.push(String(category));
        }

        query += ' ORDER BY mp.is_featured DESC, mp.created_at DESC';

        const [rows] = await pool.execute(query, params);
        res.json({ products: rows.map(normalizeProduct) });
    } catch (error) {
        console.error('Get market products error:', error);
        res.status(500).json({ message: 'Failed to load products' });
    }
});

router.post('/market/products/:id/view', async (req, res) => {
    try {
        const productId = Number(req.params.id);
        const visitorKey = String(req.body.visitorKey || '').trim();

        if (!Number.isInteger(productId) || productId < 1 || !/^[a-zA-Z0-9_-]{16,128}$/.test(visitorKey)) {
            return res.status(400).json({ message: 'A valid product and visitor key are required' });
        }

        const [insertResult] = await pool.execute(
            'INSERT IGNORE INTO market_product_views (product_id, visitor_key) VALUES (?, ?)',
            [productId, visitorKey]
        );

        if (insertResult.affectedRows === 1) {
            await pool.execute('UPDATE market_products SET reviews_count = reviews_count + 1 WHERE id = ? AND is_active = 1', [productId]);
        }

        const [rows] = await pool.execute(`
            SELECT mp.*, mc.name AS category_name
            FROM market_products mp
            LEFT JOIN market_categories mc ON mc.id = mp.category_id
            WHERE mp.id = ? AND mp.is_active = 1
        `, [productId]);

        if (!rows.length) return res.status(404).json({ message: 'Product not found' });
        res.json({ product: normalizeProduct(rows[0]), counted: insertResult.affectedRows === 1 });
    } catch (error) {
        console.error('Record market product view error:', error);
        res.status(500).json({ message: 'Failed to record product view' });
    }
});

router.get('/admin/market/categories', authenticate, authorizeAdmin, async (req, res) => {
    try {
        const [categories] = await pool.execute(
            'SELECT id, name, slug, description FROM market_categories ORDER BY name ASC'
        );
        res.json({ categories });
    } catch (error) {
        console.error('Get admin market categories error:', error);
        res.status(500).json({ message: 'Failed to load categories' });
    }
});

router.get('/admin/market/products', authenticate, authorizeAdmin, async (req, res) => {
    try {
        const [rows] = await pool.execute(`
      SELECT mp.*, mc.name AS category_name
      FROM market_products mp
      LEFT JOIN market_categories mc ON mc.id = mp.category_id
      ORDER BY mp.created_at DESC
    `);

        res.json({ products: rows.map(normalizeProduct) });
    } catch (error) {
        console.error('Get admin market products error:', error);
        res.status(500).json({ message: 'Failed to load products' });
    }
});

router.post(
    '/admin/market/products',
    authenticate,
    authorizeAdmin,
    upload.fields([
        { name: 'primaryImage', maxCount: 1 },
        { name: 'galleryImages', maxCount: 10 },
        { name: 'videoFile', maxCount: 1 },
    ]),
    async (req, res) => {
        try {
            const {
                name,
                category_id,
                category_name,
                short_description,
                description,
                price,
                stock_quantity,
                sku,
                is_featured,
            } = req.body;

            if (!name || !price) {
                return res.status(400).json({ message: 'Product name and price are required' });
            }

            const finalCategoryId = await getOrCreateCategory(category_name || '', category_id || null);

            const primaryImage = req.files?.primaryImage?.[0];
            const videoFile = req.files?.videoFile?.[0];
            const galleryFiles = req.files?.galleryImages || [];
            const normalizedShortDescription = (short_description || description || '').trim().slice(0, 255);
            const normalizedDescription = (description || short_description || '').trim();

            const imageUrl = primaryImage ? `/uploads/market/${primaryImage.filename}` : null;
            const videoUrl = videoFile ? `/uploads/market/${videoFile.filename}` : null;
            const galleryImages = galleryFiles.map((file) => `/uploads/market/${file.filename}`);

            const [result] = await pool.execute(
                `INSERT INTO market_products (
          category_id,
          name,
          short_description,
          description,
          price,
          stock_quantity,
          sku,
          image_url,
          gallery_images,
          video_url,
          is_featured,
          is_active
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
                [
                    finalCategoryId,
                    String(name).trim(),
                    normalizedShortDescription || 'Product available for purchase.',
                    normalizedDescription || 'Product available for purchase.',
                    Number(price),
                    Number(stock_quantity || 0),
                    sku?.trim() || null,
                    imageUrl,
                    galleryImages.length ? JSON.stringify(galleryImages) : null,
                    videoUrl,
                    is_featured === 'true' || is_featured === true ? 1 : 0,
                ]
            );

            const [created] = await pool.execute(
                `SELECT mp.*, mc.name AS category_name
         FROM market_products mp
         LEFT JOIN market_categories mc ON mc.id = mp.category_id
         WHERE mp.id = ?`,
                [result.insertId]
            );

            res.status(201).json({
                message: 'Product created successfully',
                product: normalizeProduct(created[0]),
            });
        } catch (error) {
            console.error('Create market product error:', error);
            res.status(500).json({ message: 'Failed to create product' });
        }
    }
);

router.patch('/admin/market/products/:id', authenticate, authorizeAdmin, upload.fields([
    { name: 'primaryImage', maxCount: 1 },
    { name: 'galleryImages', maxCount: 10 },
    { name: 'videoFile', maxCount: 1 },
]), async (req, res) => {
    try {
        const { id } = req.params;
        const [existingRows] = await pool.execute('SELECT * FROM market_products WHERE id = ?', [id]);
        if (!existingRows.length) {
            return res.status(404).json({ message: 'Product not found' });
        }

        const existing = existingRows[0];
        const {
            name,
            category_id,
            category_name,
            short_description,
            description,
            price,
            stock_quantity,
            sku,
            is_featured,
            keep_existing_image,
            keep_existing_video,
        } = req.body;

        const finalCategoryId = await getOrCreateCategory(category_name || '', category_id || existing.category_id || null);
        const primaryImage = req.files?.primaryImage?.[0];
        const videoFile = req.files?.videoFile?.[0];
        const galleryFiles = req.files?.galleryImages || [];

        const nextImageUrl = primaryImage ? `/uploads/market/${primaryImage.filename}` : keep_existing_image === 'true' ? existing.image_url : null;
        const nextVideoUrl = videoFile ? `/uploads/market/${videoFile.filename}` : keep_existing_video === 'true' ? existing.video_url : null;
        const mergedGallery = [...parseJsonArray(existing.gallery_images), ...galleryFiles.map((file) => `/uploads/market/${file.filename}`)];

        await pool.execute(
            `UPDATE market_products
       SET category_id = ?,
           name = ?,
           short_description = ?,
           description = ?,
           price = ?,
           stock_quantity = ?,
           sku = ?,
           image_url = ?,
           gallery_images = ?,
           video_url = ?,
           is_featured = ?,
           updated_at = NOW()
       WHERE id = ?`,
            [
                finalCategoryId,
                name || existing.name,
                (short_description || description || existing.short_description || '').slice(0, 255),
                description || existing.description || '',
                Number(price || existing.price),
                Number(stock_quantity || existing.stock_quantity || 0),
                sku || existing.sku || null,
                nextImageUrl,
                mergedGallery.length ? JSON.stringify(mergedGallery) : null,
                nextVideoUrl,
                is_featured === 'true' || is_featured === true ? 1 : Number(existing.is_featured || 0),
                id,
            ]
        );

        const [updatedRows] = await pool.execute(
            `SELECT mp.*, mc.name AS category_name FROM market_products mp
       LEFT JOIN market_categories mc ON mc.id = mp.category_id
       WHERE mp.id = ?`,
            [id]
        );

        res.json({ message: 'Product updated successfully', product: normalizeProduct(updatedRows[0]) });
    } catch (error) {
        console.error('Update market product error:', error);
        res.status(500).json({ message: 'Failed to update product' });
    }
});

router.delete('/admin/market/products/:id', authenticate, authorizeAdmin, async (req, res) => {
    try {
        const [result] = await pool.execute('DELETE FROM market_products WHERE id = ?', [req.params.id]);
        if (!result.affectedRows) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Delete market product error:', error);
        res.status(500).json({ message: 'Failed to delete product' });
    }
});

export default router;
