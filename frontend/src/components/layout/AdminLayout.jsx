import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';
import AccountMenu from '../ui/AccountMenu';
import api from '../../utils/api';

export default function AdminLayout() {
  const { isAuthenticated, isAdmin, loading, user, logout } = useAuth();
  const [notificationCount, setNotificationCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || !isAdmin || user?.role !== 'super_admin') return undefined;
    const loadNotifications = () => api.get('/admin/notifications').then((response) => setNotificationCount(Number(response.data.stats?.unread || 0))).catch(() => setNotificationCount(0));
    loadNotifications();
    const timer = window.setInterval(loadNotifications, 60000);
    return () => window.clearInterval(timer);
  }, [isAuthenticated, isAdmin, user?.role]);

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#F5F7FB]">
        <div className="w-10 h-10 border-4 border-[#0879C9] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="admin-layout flex min-h-screen bg-[#F5F7FB]">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <header className="sticky top-0 z-40 flex min-h-[76px] items-center justify-end border-b border-white/10 bg-[#082B78] px-4 shadow-lg sm:px-8">
          <AccountMenu user={user} role={user?.role} notificationCount={notificationCount} onNotificationClick={() => navigate('/admin/notifications')} onLogout={logout} />
        </header>
        <Outlet />
      </div>
    </div>
  );
}
