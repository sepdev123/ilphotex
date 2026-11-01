import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import PublicMarket from '../../public/OurMarket';

export default function CustomerMarket() {
    const { isAuthenticated, isAdmin, loading } = useAuth();

    if (loading) return <div className="min-h-screen grid place-items-center bg-[#F5F7FB]">Loading...</div>;
    if (!isAuthenticated || isAdmin) return <Navigate to="/login" replace />;

    return <PublicMarket />;
}
