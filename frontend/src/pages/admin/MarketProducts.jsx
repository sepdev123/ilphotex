import { useEffect, useMemo, useState } from 'react';
import { HiPlus, HiTrash, HiPencil, HiCheckCircle, HiPhoto, HiVideoCamera, HiShoppingBag, HiArrowPath } from 'react-icons/hi2';
import api from '../../utils/api';

const emptyForm = {
    name: '',
    category_id: '',
    category_name: '',
    short_description: '',
    description: '',
    price: '',
    stock_quantity: '0',
    sku: '',
    is_featured: false,
};

const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:5001/api').replace(/\/api$/, '');

const resolveAssetUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    return `${API_ORIGIN}${url}`;
};

export default function MarketProducts() {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [primaryImage, setPrimaryImage] = useState(null);
    const [galleryImages, setGalleryImages] = useState([]);
    const [videoFile, setVideoFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [editingId, setEditingId] = useState(null);

    const categoryOptions = useMemo(() => categories, [categories]);

    const loadData = async () => {
        try {
            const [categoryRes, productRes] = await Promise.all([
                api.get('/admin/market/categories'),
                api.get('/admin/market/products'),
            ]);
            setCategories(categoryRes.data.categories || []);
            setProducts(productRes.data.products || []);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load market data');
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const resetForm = () => {
        setForm(emptyForm);
        setPrimaryImage(null);
        setGalleryImages([]);
        setVideoFile(null);
        setEditingId(null);
        setError('');
    };

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const payload = new FormData();
            Object.entries(form).forEach(([key, value]) => {
                if (value !== '' && value !== null && value !== undefined) {
                    payload.append(key, value);
                }
            });

            if (primaryImage) payload.append('primaryImage', primaryImage);
            if (videoFile) payload.append('videoFile', videoFile);
            galleryImages.forEach((file) => payload.append('galleryImages', file));

            if (editingId) {
                await api.patch(`/admin/market/products/${editingId}`, payload, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                setSuccess('Product updated successfully');
            } else {
                await api.post('/admin/market/products', payload, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                setSuccess('Product created successfully');
            }

            resetForm();
            await loadData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save product');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (product) => {
        setEditingId(product.id);
        setForm({
            name: product.name || '',
            category_id: product.category_id || '',
            category_name: '',
            short_description: product.short_description || '',
            description: product.description || '',
            price: String(product.price || ''),
            stock_quantity: String(product.stock_quantity || 0),
            sku: product.sku || '',
            is_featured: Boolean(product.is_featured),
        });
        setError('');
        setSuccess('');
    };

    const handleDelete = async (productId) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await api.delete(`/admin/market/products/${productId}`);
            setSuccess('Product deleted');
            await loadData();
            if (editingId === productId) resetForm();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete product');
        }
    };

    return (
        <div className="p-6 lg:p-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0879C9]">Admin marketplace</p>
                    <h1 className="mt-2 text-3xl font-black text-[#172033]">Our Market Products</h1>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl bg-[#EAF5FF] px-4 py-2 text-sm font-semibold text-[#0D6ECF]">
                    <HiShoppingBag size={18} /> {products.length} products
                </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
                <form onSubmit={handleSubmit} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-[#172033]">{editingId ? 'Edit product' : 'Add new product'}</h2>
                        {editingId && (
                            <button type="button" onClick={resetForm} className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D6ECF]">
                                <HiArrowPath size={16} /> Reset
                            </button>
                        )}
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="mb-1.5 block text-sm font-semibold text-[#172033]">Product name</label>
                            <input name="name" value={form.name} onChange={handleChange} className="w-full rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2.5 text-sm outline-none ring-0 transition focus:border-[#0D6ECF]" placeholder="IoT Trainer Kit 100" required />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold text-[#172033]">Category</label>
                                <select name="category_id" value={form.category_id} onChange={handleChange} className="w-full rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2.5 text-sm outline-none focus:border-[#0D6ECF]">
                                    <option value="">Create new category</option>
                                    {categoryOptions.map((category) => (
                                        <option key={category.id} value={category.id}>{category.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold text-[#172033]">New category name</label>
                                <input name="category_name" value={form.category_name} onChange={handleChange} className="w-full rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2.5 text-sm outline-none focus:border-[#0D6ECF]" placeholder="Starter Kits" />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-semibold text-[#172033]">Short description</label>
                            <textarea name="short_description" value={form.short_description} onChange={handleChange} rows="2" className="w-full rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2.5 text-sm outline-none focus:border-[#0D6ECF]" placeholder="Short description shown on product cards" />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-semibold text-[#172033]">Full description</label>
                            <textarea name="description" value={form.description} onChange={handleChange} rows="4" className="w-full rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2.5 text-sm outline-none focus:border-[#0D6ECF]" placeholder="Detailed product information" required />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold text-[#172033]">Price (RWF)</label>
                                <input name="price" value={form.price} onChange={handleChange} type="number" min="0" className="w-full rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2.5 text-sm outline-none focus:border-[#0D6ECF]" placeholder="350000" required />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold text-[#172033]">Stock</label>
                                <input name="stock_quantity" value={form.stock_quantity} onChange={handleChange} type="number" min="0" className="w-full rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2.5 text-sm outline-none focus:border-[#0D6ECF]" placeholder="10" />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold text-[#172033]">SKU</label>
                                <input name="sku" value={form.sku} onChange={handleChange} className="w-full rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2.5 text-sm outline-none focus:border-[#0D6ECF]" placeholder="IOT-001" />
                            </div>
                        </div>

                        <label className="flex items-center gap-3 rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-3 text-sm font-medium text-[#172033]">
                            <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={handleChange} className="h-4 w-4 rounded border-[#0D6ECF] text-[#0D6ECF]" />
                            Mark as featured product
                        </label>

                        <div className="grid gap-4">
                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[#172033]">
                                    <HiPhoto size={16} /> Primary image
                                </label>
                                <input type="file" accept="image/*" onChange={(e) => setPrimaryImage(e.target.files?.[0] || null)} className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-xl file:border-0 file:bg-[#0D6ECF] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white" />
                            </div>

                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[#172033]">
                                    <HiPhoto size={16} /> Additional gallery images
                                </label>
                                <input type="file" accept="image/*" multiple onChange={(e) => setGalleryImages(Array.from(e.target.files || []))} className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-xl file:border-0 file:bg-[#EAF5FF] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#0D6ECF]" />
                            </div>

                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[#172033]">
                                    <HiVideoCamera size={16} /> Product video
                                </label>
                                <input type="file" accept="video/*" onChange={(e) => setVideoFile(e.target.files?.[0] || null)} className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-xl file:border-0 file:bg-[#EAF5FF] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#0D6ECF]" />
                            </div>
                        </div>

                        {error && (
                            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
                        )}
                        {success && (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{success}</div>
                        )}

                        <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D6ECF] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0A5CB5] disabled:cursor-not-allowed disabled:opacity-70">
                            {loading ? 'Saving...' : editingId ? 'Update product' : 'Save product'}
                        </button>
                    </div>
                </form>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-[#172033]">Existing products</h2>
                        <button onClick={loadData} className="inline-flex items-center gap-2 rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2 text-sm font-semibold text-[#0D6ECF]">
                            <HiArrowPath size={16} /> Refresh
                        </button>
                    </div>

                    <div className="space-y-4">
                        {products.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-[#DDE7F3] bg-[#F8FBFF] p-8 text-center text-sm text-slate-500">
                                No products yet. Add your first product from the form.
                            </div>
                        ) : (
                            products.map((product) => (
                                <div key={product.id} className="rounded-2xl border border-[#E2E8F0] p-3 shadow-sm">
                                    <div className="flex flex-col gap-3 sm:flex-row">
                                        <div className="h-24 w-full overflow-hidden rounded-xl bg-[#F4F7FB] sm:w-28">
                                            {product.image_url ? (
                                                <img src={resolveAssetUrl(product.image_url)} alt={product.name} className="h-full w-full object-cover" />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-slate-400">
                                                    <HiPhoto size={28} />
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div>
                                                    <h3 className="text-lg font-bold text-[#172033]">{product.name}</h3>
                                                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0D6ECF]">{product.category_name || 'Uncategorized'}</p>
                                                </div>
                                                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                                    <HiCheckCircle size={13} /> {product.stock_quantity || 0} in stock
                                                </div>
                                            </div>

                                            <p className="mt-2 text-sm text-slate-600">{product.short_description || product.description}</p>

                                            <div className="mt-3 flex items-center justify-between gap-3">
                                                <div className="text-xl font-black text-[#0B4F9D]">RWF {Number(product.price || 0).toLocaleString()}</div>
                                                <div className="flex items-center gap-2">
                                                    <button type="button" onClick={() => handleEdit(product)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2 text-sm font-semibold text-[#0D6ECF]">
                                                        <HiPencil size={14} /> Edit
                                                    </button>
                                                    <button type="button" onClick={() => handleDelete(product.id)} className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">
                                                        <HiTrash size={14} /> Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
