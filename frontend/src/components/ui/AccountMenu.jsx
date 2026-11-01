import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    HiBell,
    HiChevronDown,
    HiCog6Tooth,
    HiEnvelope,
    HiInformationCircle,
    HiShoppingCart,
    HiRectangleGroup,
    HiShieldCheck,
    HiArrowsRightLeft,
    HiUser,
    HiUsers,
    HiArrowRightOnRectangle,
} from 'react-icons/hi2';

const apiRoot = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:5001/api').replace(/\/api\/?$/, '');
const mediaUrl = (value) => value ? (value.startsWith('http') ? value : `${apiRoot}${value}`) : '';

const adminItems = [
    { label: 'Account Details', description: 'View account information', icon: HiInformationCircle, to: '/admin/profile' },
    { label: 'User Management', description: 'Manage users and roles', icon: HiUsers, to: '/admin/users' },
    { label: 'Contacts', description: 'View customer contacts', icon: HiRectangleGroup, to: '/admin/customers' },
    { label: 'Account Security', description: 'Review account access', icon: HiShieldCheck, to: '/admin/profile' },
    { label: 'Email History', description: 'View notifications', icon: HiEnvelope, to: '/admin/notifications' },
];

const customerItems = [
    { label: 'Account Details', description: 'View your account information', icon: HiInformationCircle, section: 'profile' },
    { label: 'Your Profile', description: 'Update your personal details', icon: HiUser, section: 'profile' },
    { label: 'Messages', description: 'Talk to the ILPHOTEX team', icon: HiEnvelope, section: 'messages' },
    { label: 'Notifications', description: 'View your latest updates', icon: HiBell, section: 'notifications' },
];

export default function AccountMenu({ user, role = 'customer', onLogout, onSectionChange, notificationCount = 0, onNotificationClick }) {
    const [open, setOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const menuRef = useRef(null);
    const isAdmin = role === 'admin';
    const displayName = user?.name || (isAdmin ? 'Administrator' : 'Customer');
    const firstName = displayName.split(' ')[0];
    const items = isAdmin ? adminItems : customerItems;
    const initials = displayName.slice(0, 1).toUpperCase();
    const avatarUrl = mediaUrl(user?.avatar_path);

    useEffect(() => {
        const closeOnOutsideClick = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) setOpen(false);
        };
        document.addEventListener('mousedown', closeOnOutsideClick);
        return () => document.removeEventListener('mousedown', closeOnOutsideClick);
    }, []);

    useEffect(() => {
        if (isAdmin) return undefined;
        const readCartCount = () => {
            try {
                const cart = JSON.parse(localStorage.getItem('market_cart') || '[]');
                setCartCount(cart.reduce((total, item) => total + Number(item.quantity || 0), 0));
            } catch {
                setCartCount(0);
            }
        };
        readCartCount();
        window.addEventListener('storage', readCartCount);
        window.addEventListener('market-cart-updated', readCartCount);
        return () => {
            window.removeEventListener('storage', readCartCount);
            window.removeEventListener('market-cart-updated', readCartCount);
        };
    }, [isAdmin]);

    const closeMenu = () => setOpen(false);

    return (
        <div ref={menuRef} className="relative z-50">
            <div className="flex items-center gap-2">
                {!isAdmin && <Link to="/portal/our-market" aria-label={`View cart${cartCount ? `, ${cartCount} item${cartCount === 1 ? '' : 's'}` : ''}`} className="relative flex items-center gap-2 rounded-xl px-2 py-2 text-blue-100 transition hover:bg-white/10 hover:text-white">
                    <HiShoppingCart size={23} />
                    <span className="hidden text-sm font-semibold sm:inline">View Cart</span>
                    {cartCount > 0 && <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-[#FACC15] px-1.5 py-0.5 text-center text-[10px] font-black text-[#172033]">{cartCount}</span>}
                </Link>}
                <button type="button" aria-label={`${notificationCount} unread notifications`} onClick={onNotificationClick} className="relative grid h-10 w-10 place-items-center rounded-full text-blue-100 transition hover:bg-white/10 hover:text-white">
                    <HiBell size={23} />
                    {notificationCount > 0 && <span className="absolute -right-0.5 -top-0.5 min-w-5 rounded-full bg-[#FACC15] px-1.5 py-0.5 text-center text-[10px] font-black leading-5 text-[#172033]">{notificationCount > 99 ? '99+' : notificationCount}</span>}
                </button>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-haspopup="menu"
                    onClick={() => setOpen((current) => !current)}
                    className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-left text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                    <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white/30 bg-[#0879C9] text-sm font-black text-white">{avatarUrl ? <img src={avatarUrl} alt={`${displayName} profile`} className="h-full w-full object-cover" /> : initials}</span>
                    <span className="hidden min-w-0 sm:block"><span className="block max-w-36 truncate text-sm font-bold">{firstName}</span><span className="block max-w-36 truncate text-xs text-blue-100">{displayName}</span></span>
                    <HiChevronDown size={17} className={`shrink-0 text-blue-100 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
            </div>

            {open && (
                <div role="menu" className="absolute right-0 top-full mt-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-blue-300/20 bg-[linear-gradient(145deg,#2F5AAA,#173A9B)] text-white shadow-2xl shadow-[#071d57]/40">
                    <div className="border-b border-white/15 bg-[linear-gradient(110deg,rgba(255,255,255,.12),rgba(255,255,255,.02))] px-5 py-5">
                        <p className="text-sm font-semibold text-blue-100">{user?.email || (isAdmin ? 'Admin account' : 'Customer account')}</p>
                        <h2 className="mt-1 text-2xl font-black">{displayName}</h2>
                    </div>
                    <div className="divide-y divide-white/10">
                        {items.map((item) => {
                            const Icon = item.icon;
                            const content = <><span className="grid h-9 w-9 shrink-0 place-items-center text-blue-200"><Icon size={21} /></span><span><span className="block text-sm font-bold">{item.label}</span><span className="mt-0.5 block text-xs text-blue-100/70">{item.description}</span></span></>;
                            if (item.to) return <Link key={item.label} to={item.to} role="menuitem" onClick={closeMenu} className="flex items-center gap-3 px-5 py-3.5 transition hover:bg-white/10">{content}</Link>;
                            return <button key={item.label} type="button" role="menuitem" onClick={() => { onSectionChange?.(item.section); closeMenu(); }} className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition hover:bg-white/10">{content}</button>;
                        })}
                    </div>
                    <div className="divide-y divide-white/10 border-t border-white/10">
                        <button type="button" role="menuitem" onClick={() => { onSectionChange?.(isAdmin ? 'settings' : 'profile'); closeMenu(); }} className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition hover:bg-white/10"><span className="grid h-9 w-9 place-items-center text-blue-200"><HiCog6Tooth size={21} /></span><span><span className="block text-sm font-bold">{isAdmin ? 'Security Settings' : 'Change Password'}</span><span className="mt-0.5 block text-xs text-blue-100/70">Manage your account settings</span></span></button>
                        <button type="button" role="menuitem" onClick={() => { onSectionChange?.('switch-account'); onLogout?.(); closeMenu(); }} className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition hover:bg-white/10"><span className="grid h-9 w-9 place-items-center text-blue-200"><HiArrowsRightLeft size={21} /></span><span className="text-sm font-bold">Switch Account</span></button>
                        <button type="button" role="menuitem" onClick={onLogout} className="flex w-full items-center gap-3 px-5 py-3.5 text-left text-red-100 transition hover:bg-red-500/20"><span className="grid h-9 w-9 place-items-center text-red-200"><HiArrowRightOnRectangle size={21} /></span><span className="text-sm font-bold">Logout</span></button>
                    </div>
                </div>
            )}
        </div>
    );
}
