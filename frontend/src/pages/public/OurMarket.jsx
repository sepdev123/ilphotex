import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    HiArrowLongRight,
    HiArrowPath,
    HiBolt,
    HiBookmark,
    HiCheckCircle,
    HiChevronDown,
    HiCpuChip,
    HiMagnifyingGlass,
    HiMinus,
    HiPlus,
    HiTrash,
    HiXMark,
    HiShieldCheck,
    HiShoppingCart,
    HiStar,
    HiTag,
} from 'react-icons/hi2';
import { HiAcademicCap, HiChatBubbleLeftRight, HiSparkles, HiUsers } from 'react-icons/hi2';
import api from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:5001/api').replace(/\/api$/, '');

const resolveAssetUrl = (url) => {
    if (!url) return 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80';
    if (url.startsWith('http')) return url;
    return `${API_ORIGIN}${url}`;
};

const formatPrice = (value) => `RWF ${Number(value || 0).toLocaleString()}`;

const marketNavLinks = [
    { label: 'Shop', icon: HiShoppingCart, href: '#products' },
    { label: 'Learn', icon: HiAcademicCap, href: '#learn' },
    { label: 'Careers', icon: HiUsers, href: '#careers' },
    { label: 'Hot Deals', icon: HiTag, href: '#deals' },
    { label: 'Messages', icon: HiChatBubbleLeftRight, href: '#messages' },
    { label: 'Ask AI', icon: HiSparkles, href: '#ask-ai' },
];

export default function OurMarket() {
    const navigate = useNavigate();
    const { isAuthenticated, user } = useAuth();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeProduct, setActiveProduct] = useState(null);
    const [showCart, setShowCart] = useState(false);
    const [includeVat, setIncludeVat] = useState(false);
    const [savedItems, setSavedItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('market_saved_items') || '[]');
        } catch {
            return [];
        }
    });
    const [promoCode, setPromoCode] = useState('');
    const [promoApplied, setPromoApplied] = useState(false);
    const [cartItems, setCartItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('market_cart') || '[]');
        } catch {
            return [];
        }
    });

    const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    const saveCart = (nextCart) => {
        setCartItems(nextCart);
        localStorage.setItem('market_cart', JSON.stringify(nextCart));
        window.dispatchEvent(new Event('market-cart-updated'));
    };

    const saveForLater = (item) => {
        const nextSavedItems = savedItems.some((savedItem) => savedItem.id === item.id)
            ? savedItems
            : [...savedItems, item];
        setSavedItems(nextSavedItems);
        localStorage.setItem('market_saved_items', JSON.stringify(nextSavedItems));
        updateCartQuantity(item.id, 0);
    };

    const removeSavedItem = (itemId) => {
        const nextSavedItems = savedItems.filter((item) => item.id !== itemId);
        setSavedItems(nextSavedItems);
        localStorage.setItem('market_saved_items', JSON.stringify(nextSavedItems));
    };

    const addToCart = (product) => {
        const existingItem = cartItems.find((item) => item.id === product.id);
        const nextCart = existingItem
            ? cartItems.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
            : [...cartItems, { id: product.id, name: product.name, price: product.price, image_url: product.image_url, quantity: 1 }];
        saveCart(nextCart);
    };

    const updateCartQuantity = (productId, quantity) => {
        const nextCart = quantity < 1
            ? cartItems.filter((item) => item.id !== productId)
            : cartItems.map((item) => item.id === productId ? { ...item, quantity } : item);
        saveCart(nextCart);
    };

    const getCartQuantity = (productId) => cartItems.find((item) => item.id === productId)?.quantity || 0;
    const cartSubtotal = cartItems.reduce((total, item) => total + Number(item.price || 0) * item.quantity, 0);
    const cartVat = includeVat ? cartSubtotal * 0.18 : 0;
    const cartDiscount = promoApplied ? cartSubtotal * 0.1 : 0;
    const cartTotal = cartSubtotal + cartVat - cartDiscount;

    const openProductDetails = async (product) => {
        let visitorKey = localStorage.getItem('market_visitor_key');
        if (!visitorKey) {
            visitorKey = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
            localStorage.setItem('market_visitor_key', visitorKey);
        }

        try {
            const response = await api.post(`/market/products/${product.id}/view`, { visitorKey });
            const viewedProduct = response.data.product;
            setProducts((currentProducts) => currentProducts.map((item) => item.id === viewedProduct.id ? viewedProduct : item));
            setActiveProduct(viewedProduct);
        } catch (error) {
            console.error('Failed to record product view:', error);
            setActiveProduct(product);
        }
    };

    useEffect(() => {
        const loadData = async () => {
            try {
                const [categoriesRes, productsRes] = await Promise.all([
                    api.get('/market/categories'),
                    api.get('/market/products'),
                ]);

                const categoryList = [{ id: 'all', name: 'All' }, ...(categoriesRes.data.categories || [])];
                setCategories(categoryList);
                setProducts(productsRes.data.products || []);
            } catch (error) {
                console.error('Failed to load marketplace data:', error);
            }
        };

        loadData();
    }, []);

    const displayedProducts = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLowerCase();

        return products.filter((product) => {
            const matchesCategory = selectedCategory === 'all'
                || product.category_name?.toLowerCase() === String(selectedCategory).toLowerCase();
            const searchableText = [
                product.name,
                product.category_name,
                product.short_description,
                product.description,
                product.sku,
            ].filter(Boolean).join(' ').toLowerCase();
            const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch);

            return matchesCategory && matchesSearch;
        });
    }, [products, searchTerm, selectedCategory]);

    const featuredProduct = products.find((product) => product.is_featured) || products[0];

    return (
        <div className="min-h-screen bg-[#eaf5ff] text-[#0f172a]">
            <div className="bg-[#0b4f9d] px-4 py-3 text-white text-sm">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#48d597]" />
                        City Plaza, Kigali, Rwanda
                    </div>
                    <div className="flex items-center gap-4 text-white/90">
                        <span>0793360920</span>
                        <span className="flex items-center gap-2 font-semibold text-[#f7d24c]">
                            <HiBolt size={16} /> Working Hours 8H - 19H30 • Closed Sun
                        </span>
                    </div>
                </div>
            </div>

            <section className="border-b border-blue-100 bg-white/80 backdrop-blur-sm">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-4">
                        <img
                            src="/logo.jpg"
                            alt="ILPHOTEX LTD logo"
                            className="h-14 w-14 rounded-full border-2 border-[#0d6ecf] bg-[#edf6ff] object-contain"
                        />
                        <div className="text-3xl font-black tracking-tight text-[#0b4f9d]">ILPHOTEX LTD</div>
                    </div>

                    <form
                        className="flex flex-1 items-center gap-3 lg:max-w-3xl"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border-2 border-[#0d6ecf] bg-[#eaf5ff] px-4 py-2 shadow-inner shadow-blue-200/40">
                            <div className="relative shrink-0">
                                <button
                                    type="button"
                                    onClick={() => setCategoryMenuOpen((isOpen) => !isOpen)}
                                    className="flex min-w-32 items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-left text-sm font-bold text-[#0d6ecf] shadow-sm"
                                    aria-haspopup="listbox"
                                    aria-expanded={categoryMenuOpen}
                                >
                                    {categories.find((category) => (category.id === 'all' ? 'all' : category.name) === selectedCategory)?.name || 'All'}
                                    <HiChevronDown className={`transition-transform ${categoryMenuOpen ? 'rotate-180' : ''}`} size={14} />
                                </button>
                                {categoryMenuOpen && (
                                    <div className="absolute left-0 top-full z-50 mt-2 max-h-72 w-64 overflow-y-auto rounded-xl border border-blue-200 bg-[#eaf5ff] py-1 shadow-xl" role="listbox">
                                        {categories.map((category) => {
                                            const categoryValue = category.id === 'all' ? 'all' : category.name;
                                            return (
                                                <button
                                                    key={category.id}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedCategory(categoryValue);
                                                        setCategoryMenuOpen(false);
                                                    }}
                                                    className={`block w-full px-5 py-2.5 text-left text-base transition hover:bg-[#d5eaff] ${selectedCategory === categoryValue ? 'bg-[#2469c9] font-bold text-white' : 'text-[#0879c9]'}`}
                                                    role="option"
                                                    aria-selected={selectedCategory === categoryValue}
                                                >
                                                    {category.name}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                            <input
                                value={searchTerm}
                                onChange={(event) => setSearchTerm(event.target.value)}
                                className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                                placeholder="Search Arduino, Raspberry Pi, ESP..."
                                aria-label="Search marketplace products"
                            />
                            <HiMagnifyingGlass className="text-[#0d6ecf]" size={22} />
                        </div>
                        <button type="submit" className="rounded-2xl bg-[#0d6ecf] px-6 py-3 text-base font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-[#0b5db5]">
                            Search
                        </button>
                    </form>

                    <div className="flex items-center gap-3">
                        {isAuthenticated ? (
                            <Link to="/portal" className="flex items-center gap-3 rounded-2xl border border-blue-200 bg-white px-4 py-2.5 shadow-sm transition hover:bg-blue-50">
                                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#edf6ff] font-black text-[#0d6ecf]">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</span>
                                <span className="flex flex-col items-start leading-tight"><span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0d6ecf]">My account</span><span className="max-w-28 truncate text-sm font-black text-[#172033]">{user?.name || 'Customer'}</span></span>
                            </Link>
                        ) : (
                            <>
                                <Link to="/login" className="rounded-2xl border border-[#0d6ecf] bg-white px-5 py-3 font-bold text-[#0d6ecf] shadow-sm transition hover:bg-blue-50">Login</Link>
                                <Link to="/register" className="rounded-2xl bg-[#0d6ecf] px-5 py-3 font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-[#0b5db5]">Register</Link>
                            </>
                        )}
                        <button onClick={() => setShowCart(true)} className="relative flex items-center gap-2 rounded-2xl border border-[#0d6ecf] bg-white px-4 py-2.5 font-bold text-[#0d6ecf] shadow-sm transition hover:bg-blue-50">
                            <HiShoppingCart size={18} />
                            <span className="flex flex-col items-start leading-tight">
                                <span>Cart</span>
                                <span className="text-[11px] font-semibold text-slate-500">{cartItemCount} item{cartItemCount === 1 ? '' : 's'}</span>
                            </span>
                            <span className="absolute -right-2 -top-2 min-w-5 rounded-full bg-red-500 px-1.5 py-0.5 text-center text-[11px] font-black text-white">{cartItemCount}</span>
                        </button>
                    </div>
                </div>
            </section>

            <nav className="sticky top-0 z-30 border-b border-blue-100 bg-white shadow-sm" aria-label="Market navigation">
                <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4">
                    {marketNavLinks.map(({ label, icon: Icon, href }, index) => (
                        <a
                            key={label}
                            href={href}
                            className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-bold transition ${index === 0
                                ? 'border-[#0d6ecf] bg-[#edf6ff] text-[#0d6ecf]'
                                : 'border-transparent text-slate-600 hover:border-[#0d6ecf] hover:bg-[#f5faff] hover:text-[#0d6ecf]'
                                }`}
                        >
                            <Icon size={18} />
                            {label}
                            {label === 'Careers' && <span className="rounded-full bg-orange-500 px-1.5 py-0.5 text-[9px] text-white">new</span>}
                        </a>
                    ))}
                </div>
            </nav>

            <main className="mx-auto max-w-7xl px-4 py-8">
                {featuredProduct && (
                    <section className="mb-8 overflow-hidden rounded-[28px] bg-gradient-to-r from-[#0d6ecf] via-[#1b7fd8] to-[#2c95e6] p-6 shadow-xl shadow-blue-500/20 lg:p-8">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
                            <div className="flex-1">
                                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold text-white/95">
                                    <HiShieldCheck size={16} /> Admin-managed marketplace
                                </div>
                                <h1 className="text-4xl font-black tracking-tight text-white md:text-5xl">Our Market</h1>
                                <p className="mt-4 max-w-xl text-base text-blue-50 md:text-lg">
                                    Categories, prices, descriptions, images and video content are managed by the admin and shown live to customers.
                                </p>
                                <div className="mt-6 flex flex-wrap gap-3">
                                    <button onClick={() => openProductDetails(featuredProduct)} className="inline-flex items-center gap-2 rounded-xl bg-[#f4b21a] px-5 py-3 font-bold text-[#0b1f3a] shadow-lg shadow-yellow-500/20 transition hover:bg-[#ffbf2e]">
                                        View featured product <HiArrowLongRight size={18} />
                                    </button>
                                    <Link to="/discover-more" className="rounded-xl border border-white/50 bg-white/10 px-5 py-3 font-bold text-white transition hover:bg-white/15">
                                        View categories
                                    </Link>
                                </div>
                            </div>

                            <div className="grid w-full max-w-xl grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="rounded-3xl bg-white p-4 shadow-xl shadow-blue-900/10">
                                    <img
                                        src={resolveAssetUrl(featuredProduct.image_url)}
                                        alt={featuredProduct.name}
                                        className="h-56 w-full rounded-2xl object-cover"
                                    />
                                    <div className="mt-4">
                                        <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#0d6ecf]">Featured</div>
                                        <h2 className="mt-2 text-2xl font-black text-[#0f172a]">{featuredProduct.name}</h2>
                                        <p className="mt-2 text-sm text-slate-600">{featuredProduct.short_description || featuredProduct.description}</p>
                                        <div className="mt-4 flex items-center justify-between">
                                            <span className="text-2xl font-black text-[#0b4f9d]">{formatPrice(featuredProduct.price)}</span>
                                            <button onClick={() => openProductDetails(featuredProduct)} className="rounded-xl bg-[#0d6ecf] px-4 py-2 font-bold text-white">View product</button>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-3xl bg-white/10 p-4 text-white ring-1 ring-white/20 backdrop-blur-sm">
                                    <div className="mb-4 flex items-center justify-between">
                                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-100">Quick stats</span>
                                        <HiTag size={18} className="text-[#f7d24c]" />
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="text-3xl font-black">{products.length}</div>
                                            <div className="text-sm text-blue-100">Live products</div>
                                        </div>
                                        <div>
                                            <div className="text-3xl font-black">{categories.length - 1}</div>
                                            <div className="text-sm text-blue-100">Categories</div>
                                        </div>
                                        <div>
                                            <div className="text-3xl font-black">{products.filter((p) => p.stock_quantity > 0).length}</div>
                                            <div className="text-sm text-blue-100">In stock</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                <section id="products" className="mt-10 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
                    <aside className="h-[360px] rounded-[28px] border border-blue-100 bg-white p-4 shadow-sm lg:h-[420px]">
                        <div className="mb-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eaf5ff] text-[#0d6ecf]">
                                    <HiCpuChip size={18} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black leading-tight text-[#0f172a]">Categories</h3>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">Browse catalog</p>
                                </div>
                            </div>
                        </div>

                        <div className="h-[275px] overflow-y-auto pr-1 lg:h-[335px]">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setSelectedCategory(category.id === 'all' ? 'all' : category.name)}
                                    className={`flex w-full items-center justify-between border-b border-blue-50 px-3 py-2.5 text-left text-sm font-semibold transition ${selectedCategory === (category.id === 'all' ? 'all' : category.name) ? 'bg-[#eaf5ff] text-[#0b4f9d]' : 'text-slate-600 hover:bg-slate-50'}`}
                                >
                                    <span className="truncate pr-2">{category.name}</span>
                                    <span className="shrink-0 rounded-full bg-[#edf4ff] px-2 py-0.5 text-xs text-[#0d6ecf]">
                                        {category.id === 'all' ? products.length : products.filter((product) => product.category_name?.toLowerCase() === String(category.name).toLowerCase()).length}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </aside>

                    <div>
                        <div className="relative mb-6 overflow-hidden rounded-[24px] bg-[linear-gradient(115deg,#0b8de8,#075985)] px-5 py-5 text-white shadow-xl shadow-blue-500/20 md:px-7">
                            <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:18px_18px]" />
                            <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-lg">
                                        <img src="/logo.jpg" alt="ILPHOTEX LTD logo" className="h-full w-full rounded-xl object-contain" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black leading-tight md:text-3xl">Recommended For You</h2>
                                        <p className="mt-1 text-sm font-semibold text-blue-100 md:text-base">
                                            {searchTerm.trim() ? `${displayedProducts.length} result${displayedProducts.length === 1 ? '' : 's'} for "${searchTerm.trim()}"` : 'Sign in for picks based on your activity'}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchTerm('');
                                            setSelectedCategory('all');
                                        }}
                                        className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-[#0879c9] shadow-md transition hover:bg-blue-50"
                                    >
                                        <HiArrowPath size={18} /> Refresh
                                    </button>
                                    <button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-[#0879c9] shadow-md transition hover:bg-blue-50">
                                        <HiChatBubbleLeftRight size={18} /> Ask AI
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {displayedProducts.map((product) => (
                                <article key={product.id} className="overflow-hidden rounded-[26px] border border-blue-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
                                    <div className="relative">
                                        <img
                                            src={resolveAssetUrl(product.image_url)}
                                            alt={product.name}
                                            className="h-64 w-full object-cover"
                                        />
                                        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#0d6ecf] backdrop-blur-sm">
                                            {product.category_name}
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                                            <span>{product.category_name}</span>
                                            <span className="inline-flex items-center gap-1 text-[#f59e0b]">
                                                <HiStar size={14} /> {4.8}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl font-black leading-tight text-[#0f172a]">{product.name}</h3>
                                        <p className="mt-3 text-sm leading-6 text-slate-600">{product.short_description || product.description}</p>

                                        <div className="mt-4 flex items-center justify-between gap-2 text-sm text-slate-500">
                                            <span className="inline-flex items-center gap-1.5">
                                                <HiStar size={14} className="text-[#f59e0b]" /> {product.reviews || 0} reviews
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-emerald-600">
                                                <HiCheckCircle size={14} /> {product.stock_quantity > 0 ? 'In stock' : 'Out of stock'}
                                            </span>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between gap-3">
                                            <span className="text-2xl font-black text-[#0b4f9d]">{formatPrice(product.price)}</span>
                                            <button className="rounded-xl bg-[#f97316] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-[#ea580c]">
                                                Buy Now
                                            </button>
                                        </div>

                                        {getCartQuantity(product.id) > 0 && (
                                            <div className="mt-3 flex items-center justify-between rounded-xl border border-blue-100 bg-[#f8fbff] px-3 py-2">
                                                <span className="text-xs font-bold text-slate-500">In cart</span>
                                                <div className="flex items-center gap-3">
                                                    <button type="button" onClick={() => updateCartQuantity(product.id, getCartQuantity(product.id) - 1)} className="grid h-7 w-7 place-items-center rounded-lg bg-blue-50 text-[#0d6ecf]" aria-label={`Decrease ${product.name} quantity`}><HiMinus size={14} /></button>
                                                    <span className="min-w-4 text-center text-sm font-black text-[#172033]">{getCartQuantity(product.id)}</span>
                                                    <button type="button" onClick={() => updateCartQuantity(product.id, getCartQuantity(product.id) + 1)} className="grid h-7 w-7 place-items-center rounded-lg bg-blue-50 text-[#0d6ecf]" aria-label={`Increase ${product.name} quantity`}><HiPlus size={14} /></button>
                                                </div>
                                            </div>
                                        )}
                                        <button onClick={() => openProductDetails(product)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0d6ecf] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0b5db5]">
                                            <HiShoppingCart size={16} /> View details
                                        </button>
                                        <button onClick={() => addToCart(product)} className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition ${getCartQuantity(product.id) > 0 ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#0d6ecf] hover:bg-[#0b5db5]'}`}>
                                            <HiShoppingCart size={16} /> {getCartQuantity(product.id) > 0 ? 'Added to Cart' : 'Add to Cart'}
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                        {!displayedProducts.length && (
                            <div className="rounded-2xl border border-dashed border-blue-200 bg-white p-10 text-center">
                                <HiMagnifyingGlass className="mx-auto text-[#0d6ecf]" size={32} />
                                <h3 className="mt-3 text-xl font-black text-[#172033]">No products found</h3>
                                <p className="mt-2 text-sm text-slate-500">Try another product name, category, or SKU.</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>

            {showCart && (
                <div className="fixed inset-0 z-[60] overflow-y-auto bg-[#eef7ff]">
                    <div className="mx-auto min-h-screen max-w-7xl px-4 py-6 md:px-8">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <HiShoppingCart className="text-[#0d6ecf]" size={34} />
                                <h2 className="text-3xl font-black text-[#172033]">My Cart</h2>
                                <span className="text-lg font-semibold text-slate-500">({cartItems.length})</span>
                            </div>
                            <button type="button" onClick={() => setShowCart(false)} className="font-bold text-[#0d6ecf] hover:underline">
                                Continue shopping
                            </button>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
                            <section className="overflow-hidden rounded-[24px] bg-white shadow-sm ring-1 ring-blue-100">
                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-100 px-6 py-5">
                                    <h3 className="text-xl font-black text-[#172033]">Products ({cartItems.length})</h3>
                                    <div className="flex items-center gap-4">
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={includeVat}
                                            onClick={() => setIncludeVat((value) => !value)}
                                            className="inline-flex items-center gap-3 rounded-xl border border-blue-100 bg-[#f8fbff] px-3 py-2 text-sm font-bold text-[#172033]"
                                        >
                                            Include VAT (18%)
                                            <span className={`relative h-7 w-12 rounded-full transition ${includeVat ? 'bg-[#0d8de0]' : 'bg-slate-300'}`}>
                                                <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${includeVat ? 'left-6' : 'left-1'}`} />
                                            </span>
                                        </button>
                                        <button type="button" onClick={() => saveCart([])} className="inline-flex items-center gap-2 font-bold text-red-500 hover:text-red-600">
                                            <HiTrash size={18} /> Clear
                                        </button>
                                    </div>
                                </div>

                                {cartItems.length ? cartItems.map((item) => (
                                    <div key={item.id} className="flex flex-col gap-4 border-b border-blue-100 p-5 sm:flex-row sm:items-center">
                                        <img src={resolveAssetUrl(item.image_url)} alt={item.name} className="h-24 w-24 rounded-xl bg-[#f8fbff] object-contain" />
                                        <div className="min-w-0 flex-1">
                                            <h4 className="text-lg font-black text-[#172033]">{item.name}</h4>
                                            <p className="mt-1 text-xl font-black text-[#0d6ecf]">{formatPrice(Number(item.price) * (includeVat ? 1.18 : 1))} <span className="text-xs font-normal text-slate-500">each {includeVat ? 'incl. VAT' : 'excl. VAT'}</span></p>
                                            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-500">
                                                <button type="button" onClick={() => saveForLater(item)} className="inline-flex items-center gap-1.5 hover:text-[#0d6ecf]"><HiBookmark size={15} /> Save for later</button>
                                                <span className="text-slate-300">•</span>
                                                <button type="button" onClick={() => updateCartQuantity(item.id, 0)} className="inline-flex items-center gap-1.5 hover:text-red-500"><HiTrash size={15} /> Remove</button>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center overflow-hidden rounded-xl border border-blue-200">
                                                <button type="button" onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="grid h-10 w-10 place-items-center bg-blue-50 text-[#0d6ecf]" aria-label={`Decrease ${item.name} quantity`}><HiMinus size={16} /></button>
                                                <span className="grid h-10 w-12 place-items-center font-black text-[#172033]">{item.quantity}</span>
                                                <button type="button" onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="grid h-10 w-10 place-items-center bg-blue-50 text-[#0d6ecf]" aria-label={`Increase ${item.name} quantity`}><HiPlus size={16} /></button>
                                            </div>
                                            <strong className="min-w-24 text-right text-xl font-black text-[#172033]">{formatPrice(Number(item.price || 0) * item.quantity * (includeVat ? 1.18 : 1))}</strong>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="px-6 py-16 text-center">
                                        <HiShoppingCart className="mx-auto text-blue-300" size={48} />
                                        <h3 className="mt-4 text-xl font-black text-[#172033]">Your cart is empty</h3>
                                        <p className="mt-2 text-slate-500">Add products from the marketplace to see them here.</p>
                                    </div>
                                )}
                                {savedItems.length > 0 && (
                                    <div className="border-t border-blue-100 bg-[#f8fbff] px-6 py-5">
                                        <h4 className="font-black text-[#172033]">Saved for later ({savedItems.length})</h4>
                                        <div className="mt-3 space-y-2">
                                            {savedItems.map((item) => (
                                                <div key={item.id} className="flex items-center justify-between gap-3 text-sm">
                                                    <span className="truncate font-semibold text-slate-600">{item.name}</span>
                                                    <div className="flex shrink-0 items-center gap-3">
                                                        <button type="button" onClick={() => { addToCart(item); removeSavedItem(item.id); }} className="font-bold text-[#0d6ecf] hover:underline">Move to cart</button>
                                                        <button type="button" onClick={() => removeSavedItem(item.id)} className="text-red-500" aria-label={`Remove ${item.name} from saved items`}><HiXMark size={16} /></button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </section>

                            <aside className="h-fit rounded-[24px] border-t-4 border-[#0d6ecf] bg-white p-6 shadow-sm ring-1 ring-blue-100">
                                <h3 className="text-xl font-black text-[#172033]">Basket Totals</h3>
                                <div className="mt-6 flex items-center justify-between border-b border-blue-100 pb-4 text-slate-500">
                                    <span>Subtotal {includeVat ? '(excl. VAT)' : ''}</span>
                                    <strong className="text-[#172033]">{formatPrice(cartSubtotal)}</strong>
                                </div>
                                {includeVat && (
                                    <div className="mt-4 flex items-center justify-between border-b border-blue-100 pb-4 text-slate-500">
                                        <span>VAT (18%)</span>
                                        <strong className="text-[#172033]">{formatPrice(cartVat)}</strong>
                                    </div>
                                )}
                                {promoApplied && (
                                    <div className="mt-4 flex items-center justify-between border-b border-blue-100 pb-4 text-emerald-600">
                                        <span>Promo discount (10%)</span>
                                        <strong>- {formatPrice(cartDiscount)}</strong>
                                    </div>
                                )}
                                <div className="mt-4 flex items-center justify-between rounded-xl bg-[#edf6ff] p-4">
                                    <span className="font-bold text-slate-600">Estimated Total {includeVat ? '(incl. VAT)' : '(excl. VAT)'}</span>
                                    <strong className="text-2xl font-black text-[#0d6ecf]">{formatPrice(cartTotal)}</strong>
                                </div>
                                <div className="mt-5 flex overflow-hidden rounded-xl border border-blue-200">
                                    <input value={promoCode} onChange={(event) => { setPromoCode(event.target.value); setPromoApplied(false); }} placeholder="Promo code..." className="min-w-0 flex-1 px-4 py-3 outline-none" aria-label="Promo code" />
                                    <button type="button" onClick={() => setPromoApplied(promoCode.trim().toUpperCase() === 'ILPHOTEX10')} className="bg-[#0d8de0] px-5 py-3 font-bold text-white">Apply</button>
                                </div>
                                {promoCode && <p className={`mt-2 text-xs font-semibold ${promoApplied ? 'text-emerald-600' : 'text-slate-500'}`}>{promoApplied ? 'Promo code applied.' : 'Use ILPHOTEX10 for 10% off.'}</p>}
                                <button
                                    type="button"
                                    disabled={!cartItems.length}
                                    onClick={() => navigate(isAuthenticated ? '/portal/checkout' : '/login', { state: { returnTo: '/portal/checkout', checkout: true } })}
                                    className="mt-6 w-full rounded-xl bg-[#0d6ecf] px-5 py-4 text-lg font-black text-white shadow-lg shadow-blue-500/20 transition hover:bg-[#0b5db5] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Proceed to Checkout
                                </button>
                                <button type="button" onClick={() => setShowCart(false)} className="mt-3 w-full rounded-xl border border-blue-200 bg-white px-5 py-4 font-bold text-slate-600 hover:bg-blue-50">
                                    Continue Shopping
                                </button>
                                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-blue-100 pt-5 text-xs font-bold text-slate-600">
                                    <div className="rounded-xl bg-[#f8fbff] p-4"><HiShieldCheck className="mb-2 text-[#173a9b]" size={18} />Secure SSL checkout</div>
                                    <div className="rounded-xl bg-[#f8fbff] p-4"><HiBolt className="mb-2 text-[#173a9b]" size={18} />2-hour Kigali delivery</div>
                                    <div className="rounded-xl bg-[#f8fbff] p-3">
                                        <div className="mb-2 flex items-center gap-2 text-slate-600"><HiShoppingCart className="text-[#173a9b]" size={18} />Payment methods</div>
                                        <div className="flex flex-wrap gap-1.5 text-[10px] font-black">
                                            <span className="rounded-md bg-[#ffd400] px-2 py-1 text-[#0067a8]">MoMo</span>
                                            <span className="rounded-md bg-[#00a878] px-2 py-1 text-white">Cash</span>
                                            <span className="rounded-md bg-[#173a9b] px-2 py-1 text-white">Bank</span>
                                            <span className="rounded-md bg-[#20256f] px-2 py-1 text-white">VISA</span>
                                            <span className="rounded-md bg-[#151515] px-2 py-1 text-white">MC</span>
                                            <span className="rounded-md bg-[#263445] px-2 py-1 text-white">POS</span>
                                        </div>
                                    </div>
                                    <div className="rounded-xl bg-[#f8fbff] p-4"><HiArrowPath className="mb-2 text-[#173a9b]" size={18} />7-day easy returns</div>
                                </div>
                            </aside>
                        </div>

                        <button type="button" onClick={() => setShowCart(false)} className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white text-slate-500 shadow-sm ring-1 ring-blue-100 hover:text-[#0d6ecf]" aria-label="Close cart">
                            <HiXMark size={22} />
                        </button>
                    </div>
                </div>
            )}

            {activeProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
                    <div className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-[28px] bg-white p-6 shadow-2xl">
                        <div className="mb-4 flex items-center justify-between gap-3">
                            <h3 className="text-2xl font-black text-[#172033]">{activeProduct.name}</h3>
                            <button onClick={() => setActiveProduct(null)} className="rounded-xl border border-[#DDE7F3] bg-[#F8FBFF] px-3 py-2 text-sm font-semibold text-[#172033]">Close</button>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                            <div>
                                <img src={resolveAssetUrl(activeProduct.image_url)} alt={activeProduct.name} className="h-80 w-full rounded-2xl object-cover" />

                                <div className="mt-4 grid grid-cols-3 gap-3">
                                    {((activeProduct.gallery_images && activeProduct.gallery_images.length ? activeProduct.gallery_images : [activeProduct.image_url]) || []).map((image, index) => (
                                        <img key={`${image}-${index}`} src={resolveAssetUrl(image)} alt={`${activeProduct.name}-${index}`} className="h-24 w-full rounded-xl object-cover" />
                                    ))}
                                </div>

                                {activeProduct.video_url && (
                                    <div className="mt-4">
                                        <video controls className="h-64 w-full rounded-2xl bg-slate-900 object-cover">
                                            <source src={resolveAssetUrl(activeProduct.video_url)} />
                                        </video>
                                    </div>
                                )}
                            </div>

                            <div>
                                <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D6ECF]">{activeProduct.category_name}</div>
                                <div className="mt-3 text-3xl font-black text-[#0B4F9D]">{formatPrice(activeProduct.price)}</div>
                                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                                    <HiCheckCircle size={16} /> {activeProduct.stock_quantity > 0 ? 'Available in stock' : 'Currently unavailable'}
                                </div>

                                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-slate-500">
                                    <HiStar className="text-[#f59e0b]" size={16} /> {activeProduct.reviews || 0} reviews
                                </div>
                                <p className="mt-3 text-slate-600">{activeProduct.description || activeProduct.short_description}</p>

                                <button onClick={() => addToCart(activeProduct)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D6ECF] px-4 py-3 font-bold text-white hover:bg-[#0B5CB5]">
                                    <HiShoppingCart size={18} /> {getCartQuantity(activeProduct.id) > 0 ? `Added to Cart (${getCartQuantity(activeProduct.id)})` : 'Add to cart'}
                                </button>
                                <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#f97316] px-4 py-3 font-bold text-white hover:bg-[#ea580c]">
                                    Buy now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
