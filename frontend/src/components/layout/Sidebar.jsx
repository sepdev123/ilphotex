import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getStaffPermissionRole, hasFullAdminAccess } from '../../config/staffRoles';
import {
  HiHome,
  HiDocumentText,
  HiUsers,
  HiCog6Tooth,
  HiArrowRightOnRectangle,
  HiChartBarSquare,
  HiClipboardDocumentList,
  HiTruck,
  HiChatBubbleLeftRight,
  HiBell,
  HiNewspaper,
  HiAcademicCap,
  HiPhoto,
  HiBookOpen,
} from 'react-icons/hi2';

const menuItems = [
  { path: '/admin', label: 'Dashboard', icon: HiHome, roles: ['customer_support'] },
  { path: '/admin/requests', label: 'Service Requests', icon: HiClipboardDocumentList, roles: ['customer_support'] },
  { path: '/admin/quotations', label: 'Quotations', icon: HiDocumentText, roles: ['customer_support'] },
  { path: '/admin/customers', label: 'Customers', icon: HiUsers, roles: ['customer_support'] },
  { path: '/admin/services', label: 'Services & Categories', icon: HiClipboardDocumentList, roles: ['marketing', 'developer'] },
  { path: '/admin/orders', label: 'Orders / Projects', icon: HiClipboardDocumentList },
  { path: '/admin/transport', label: 'Transport', icon: HiTruck },
  { path: '/admin/deliveries', label: 'Deliveries', icon: HiTruck },
  { path: '/admin/messages', label: 'Messages', icon: HiChatBubbleLeftRight, roles: ['customer_support'] },
  { path: '/admin/support-requests', label: 'Ubusabe bw\'ubufasha', icon: HiChatBubbleLeftRight, roles: ['customer_support'] },
  { path: '/admin/notifications', label: 'Notifications', icon: HiBell, superAdminOnly: true },
  { path: '/admin/events-news', label: 'Events & News', icon: HiNewspaper, roles: ['marketing'] },
  { path: '/admin/reports', label: 'Reports', icon: HiChartBarSquare },
  { path: '/admin/users', label: 'Users & Roles', icon: HiUsers, superAdminOnly: true },
  { path: '/admin/academy-applications', label: 'Academy Applications', icon: HiAcademicCap, superAdminOnly: true },
  { path: '/admin/academy-gallery', label: 'Academy Gallery', icon: HiPhoto, roles: ['marketing'] },
  { path: '/admin/recent-documents', label: 'Recent Documents', icon: HiBookOpen, superAdminOnly: true },
  { path: '/admin/settings', label: 'Settings', icon: HiCog6Tooth, roles: ['developer'] },
];

export default function Sidebar() {
  const location = useLocation();
  const { logout, user } = useAuth();
  const hasFullAccess = hasFullAdminAccess(user?.role);
  const permissionRole = getStaffPermissionRole(user?.role);
  const visibleItems = menuItems.filter((item) => {
    if (item.superAdminOnly) return user?.role === 'super_admin';
    return hasFullAccess || (item.roles ? item.roles.includes(permissionRole) : false);
  });

  const isActive = (path) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="min-h-screen w-64 bg-[#12004A] text-white flex flex-col shrink-0">
      {/* Brand */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="h-9 w-9 rounded-lg object-contain" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
          <div className="w-9 h-9 rounded-lg bg-[#0879C9] grid place-items-center hidden">
            <span className="text-white font-bold text-sm">IL</span>
          </div>
          <div>
            <span className="font-bold text-lg block leading-tight">ILPHOTEX</span>
            <span className="text-slate-300 text-xs">Admin Panel</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${active
                ? 'bg-[#173A9B] text-white'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="p-3 border-t border-white/10">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-8 h-8 rounded-full bg-[#0879C9] grid place-items-center">
            <span className="text-white text-sm font-medium">
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.name || 'Admin'}</p>
            <p className="text-xs text-slate-400 truncate">{user?.email || 'admin@ilphotex.rw'}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/70 hover:bg-red-500/20 hover:text-red-300 w-full transition-all"
        >
          <HiArrowRightOnRectangle size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
