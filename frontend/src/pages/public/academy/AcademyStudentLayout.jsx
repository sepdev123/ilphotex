import { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  HiArrowLeft,
  HiBell,
  HiBookOpen,
  HiClipboardDocumentList,
  HiHome,
  HiLightBulb,
  HiUser,
  HiUserGroup,
} from 'react-icons/hi2';
import academyApi from '../../../utils/academyApi';

const navItems = [
  { label: 'Dashboard', to: '/academy/portal', Icon: HiHome, end: true },
  { label: 'My Learning', to: '/academy/portal/my-learning', Icon: HiBookOpen },
  { label: 'Try it yourself', to: '/academy/portal/try-it-yourself', Icon: HiLightBulb },
  { label: 'Courses', to: '/academy/portal/courses', Icon: HiClipboardDocumentList },
  { label: 'My Portal', to: '/academy/portal/my-portal', Icon: HiUserGroup },
  { label: 'Complete profile', to: '/academy/portal/complete-profile', Icon: HiUser },
];

export default function AcademyStudentLayout() {
  const [application, setApplication] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadApplication = useCallback(async () => {
    try {
      const { data } = await academyApi.get('/academy/me');
      setApplication(data.application);
      localStorage.setItem('academy_user', JSON.stringify(data.application));
    } catch (requestError) {
      if (requestError.response?.status === 401) {
        localStorage.removeItem('academy_token');
        localStorage.removeItem('academy_user');
        navigate('/academy/login', { replace: true });
        return;
      }
      setError(requestError.response?.data?.message || 'Unable to load your Academy portal.');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    if (!localStorage.getItem('academy_token')) {
      navigate('/academy/login', { replace: true });
      return;
    }

    let active = true;
    academyApi.get('/academy/me')
      .then(({ data }) => {
        if (!active) return;
        setApplication(data.application);
        localStorage.setItem('academy_user', JSON.stringify(data.application));
      })
      .catch((requestError) => {
        if (!active) return;
        if (requestError.response?.status === 401) {
          localStorage.removeItem('academy_token');
          localStorage.removeItem('academy_user');
          navigate('/academy/login', { replace: true });
          return;
        }
        setError(requestError.response?.data?.message || 'Unable to load your Academy portal.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem('academy_token');
    localStorage.removeItem('academy_user');
    navigate('/academy/login', { replace: true });
  };

  if (loading || error || !application) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#F5F7FB] px-5 text-[#172033]">
        <section className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-sm">
          <img src="/logo.jpg" alt="ILPHOTEX logo" className="mx-auto mb-4 h-12 w-auto object-contain" />
          <p role={error ? 'alert' : 'status'} className="text-sm text-[#64748B]">
            {error || 'Loading your Academy portal…'}
          </p>
          {error && <button type="button" onClick={() => { setError(''); setLoading(true); void loadApplication(); }} className="mt-4 rounded-lg bg-[#173A9B] px-4 py-2 font-semibold text-white hover:bg-[#12004A]">Try again</button>}
        </section>
      </main>
    );
  }

  const firstName = application.first_name || 'Student';
  const lastName = application.last_name || '';
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#172033]">
      <div className="flex min-h-screen">
        <aside className="flex w-[76px] shrink-0 flex-col bg-[#12004A] text-white sm:w-[250px]">
          <Link to="/academy/portal" className="flex h-[74px] items-center justify-center gap-3 border-b border-white/10 px-2 sm:justify-start sm:px-5" aria-label="ILPHOTEX Academy dashboard">
            <img src="/logo.jpg" alt="ILPHOTEX logo" className="h-10 w-auto max-w-[48px] rounded bg-white p-1 sm:max-w-[76px]" />
            <span className="hidden text-sm font-bold sm:block">Academy Portal</span>
          </Link>
          <nav aria-label="Academy student navigation" className="flex-1 space-y-1 px-2 py-4 sm:px-3">
            {navItems.map(({ label, to, Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                title={label}
                className={({ isActive }) => `flex min-h-11 items-center justify-center gap-3 rounded-xl px-2 text-sm font-semibold transition sm:justify-start sm:px-3 ${isActive ? 'bg-[#0879C9] text-white shadow-lg shadow-blue-950/20' : 'text-slate-200 hover:bg-white/10 hover:text-white'}`}
              >
                <Icon size={20} />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            ))}
          </nav>
          <Link to="/" className="flex min-h-14 items-center justify-center gap-3 border-t border-white/10 px-2 text-sm font-semibold text-slate-200 hover:bg-white/10 sm:justify-start sm:px-5">
            <HiArrowLeft size={19} />
            <span className="hidden sm:inline">Back to Website</span>
          </Link>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="flex min-h-[74px] flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-4 py-3 sm:px-6">
            <h1 className="text-xl font-bold text-[#12004A] sm:text-2xl">Academy Portal</h1>
            <div className="flex items-center gap-2 sm:gap-3">
              <Link to="/academy/portal/my-portal" aria-label="View application status" title="Application status" className="grid h-10 w-10 place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#173A9B] hover:bg-[#EAF5FF]">
                <HiBell size={19} />
              </Link>
              <div className="flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white py-1 pl-1 pr-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#EAF5FF] text-sm font-black text-[#173A9B]">{initials}</span>
                <span className="max-w-36 truncate text-sm font-semibold text-[#12004A]">{firstName} {lastName}</span>
              </div>
              <button type="button" onClick={logout} className="rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm font-semibold text-[#12004A] hover:bg-[#EAF5FF]">Log out</button>
            </div>
          </header>
          <main className="p-4 sm:p-6 lg:p-8">
            <Outlet context={{ application }} />
          </main>
        </div>
      </div>
    </div>
  );
}
