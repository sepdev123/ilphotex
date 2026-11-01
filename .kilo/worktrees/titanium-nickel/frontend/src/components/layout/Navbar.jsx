import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HiBars3, HiXMark } from 'react-icons/hi2';

function DesktopNav({ isActive }) {
  return (
    <div className="hidden md:flex items-center gap-8">
      {['/', '/services', '/about', '/contact'].map((path) => (
        <Link
          key={path}
          to={path}
          className={`font-medium transition-colors ${
            isActive(path) ? 'text-[#173A9B]' : 'text-[#172033] hover:text-[#173A9B]'
          }`}
        >
          {path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
        </Link>
      ))}
    </div>
  );
}

function AuthButtons({ isAuthenticated, isAdmin, user, logout }) {
  if (isAuthenticated) {
    return (
      <div className="hidden md:flex items-center gap-3">
        {isAdmin && (
          <Link to="/admin" className="rounded-lg bg-[#0879C9] px-5 py-2.5 text-white font-medium hover:bg-[#0879C9]/90 transition-colors">
            Dashboard
          </Link>
        )}
        <span className="text-[#64748B] text-sm">Hi, {user?.name?.split(' ')[0]}</span>
        <button onClick={logout} className="rounded-lg border border-[#E2E8F0] px-4 py-2.5 text-[#172033] font-medium hover:bg-[#F5F7FB] transition-colors">
          Logout
        </button>
      </div>
    );
  }
  return (
    <div className="hidden md:flex items-center gap-3">
      <Link to="/login" className="rounded-lg border border-[#E2E8F0] px-5 py-2.5 text-[#172033] font-medium hover:bg-[#F5F7FB] transition-colors">
        Login
      </Link>
      <Link to="/quote" className="rounded-lg bg-[#12004A] px-5 py-2.5 text-white font-medium hover:bg-[#12004A]/90 transition-colors">
        Get a Quote
      </Link>
    </div>
  );
}

function MobileToggle({ mobileOpen, setMobileOpen }) {
  return (
    <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-[#172033] p-2" aria-label="Toggle menu">
      {mobileOpen ? <HiXMark size={24} /> : <HiBars3 size={24} />}
    </button>
  );
}

function MobileNav({ isAuthenticated, isAdmin, logout, setMobileOpen }) {
  const close = () => setMobileOpen(false);
  return (
    <div className="md:hidden border-t border-[#E2E8F0] bg-white px-6 py-4 space-y-3">
      {['/', '/services', '/about', '/contact'].map((path) => (
        <Link key={path} to={path} onClick={close} className="block py-2 text-[#172033] font-medium">
          {path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
        </Link>
      ))}
      <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
        {isAuthenticated ? (
          <>
            {isAdmin && <Link to="/admin" onClick={close} className="block rounded-lg bg-[#0879C9] px-5 py-2.5 text-white text-center font-medium">Dashboard</Link>}
            <button onClick={() => { logout(); close(); }} className="w-full rounded-lg border border-[#E2E8F0] px-5 py-2.5 text-[#172033] font-medium">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={close} className="block rounded-lg border border-[#E2E8F0] px-5 py-2.5 text-[#172033] text-center font-medium">Login</Link>
            <Link to="/quote" onClick={close} className="block rounded-lg bg-[#12004A] px-5 py-2.5 text-white text-center font-medium">Get a Quote</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-50">
      <nav className="mx-auto flex items-center justify-between px-6 py-4 max-w-7xl">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="h-10 w-10 rounded-xl object-contain" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
          <div className="w-10 h-10 rounded-xl bg-[#12004A] grid place-items-center hidden">
            <span className="text-white font-bold text-lg">IL</span>
          </div>
          <span className="text-[#12004A] font-bold text-xl hidden sm:block">ILPHOTEX LTD</span>
        </Link>
        <DesktopNav isActive={isActive} />
        <AuthButtons isAuthenticated={isAuthenticated} isAdmin={isAdmin} user={user} logout={logout} />
        <MobileToggle mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      </nav>
      {mobileOpen && <MobileNav isAuthenticated={isAuthenticated} isAdmin={isAdmin} logout={logout} setMobileOpen={setMobileOpen} />}
    </header>
  );
}
