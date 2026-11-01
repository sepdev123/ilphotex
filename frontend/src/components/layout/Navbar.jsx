import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  HiBars3,
  HiXMark,
  HiChevronRight,
  HiHome,
  HiSquares2X2,
  HiInformationCircle,
  HiChatBubbleLeft,
  HiEnvelope,
  HiCalendarDays,
  HiNewspaper,
  HiLockClosed,
  HiPaperAirplane,
  HiLifebuoy,
  HiUserPlus,
} from 'react-icons/hi2';
import { serviceCategories } from '../../data/servicesData';
import { useLanguage } from '../../context/LanguageContext';

const navLinks = [
  { path: '/', label: 'home', icon: HiHome },
  { path: '/our-market', label: 'ourMarket', icon: HiSquares2X2 },
  { path: '/about', label: 'about', icon: HiInformationCircle },
  { path: '/contact', label: 'contact', icon: HiChatBubbleLeft },
];

const IconBox = ({ icon: Icon, size = 18, active = false }) => (
  <span
    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-all ${active
      ? 'bg-[#E8F1FC] text-[#1554A6]'
      : 'text-[#1554A6]'
      }`}
  >
    <Icon size={size} />
  </span>
);

function DesktopNav({ isActive }) {
  const [openCategory, setOpenCategory] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="hidden md:flex min-w-0 items-center gap-0 whitespace-nowrap">
      <Link
        to="/"
        className={`flex items-center gap-1.5 rounded-xl border-2 px-2 py-1.5 text-[13px] font-semibold transition-colors ${isActive('/')
          ? 'border-[#172033] bg-[#F1F5FB] text-[#1554A6]'
          : 'border-transparent text-[#172033] hover:border-[#CBD5E1] hover:text-[#173A9B] hover:bg-[#0879C9]/5'
          }`}
      >
        <IconBox icon={HiHome} active={isActive('/')} />
        Home
      </Link>

      {serviceCategories.map((category) => {
        const CatIcon = category.icon;
        const isOpen = openCategory === category.id;
        const isCategoryActive = category.items.some((item) => isActive(item.path));
        return (
          <div
            key={category.id}
            className="relative"
            onMouseEnter={() => setOpenCategory(category.id)}
            onMouseLeave={() => setOpenCategory(null)}
          >
            <button
              type="button"
              onClick={() => setOpenCategory(isOpen ? null : category.id)}
              className={`flex items-center gap-1.5 rounded-xl border-2 px-2 py-1.5 text-[13px] font-semibold transition-colors ${isCategoryActive
                ? 'border-[#172033] bg-[#F1F5FB] text-[#1554A6]'
                : 'border-transparent text-[#172033] hover:border-[#CBD5E1] hover:text-[#173A9B] hover:bg-[#0879C9]/5'
                }`}
            >
              <CatIcon size={18} className="text-[#173A9B]" />
              {category.title}
            </button>

            {openCategory === category.id && (
              <div className="absolute left-0 top-full mt-2 w-80 rounded-xl border border-[#E2E8F0] bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-40">
                <div className="p-3">
                  <div className="flex items-center gap-3 px-3 py-2 text-[#12004A] font-semibold">
                    <span
                      className={`h-8 w-8 rounded-lg ${category.color} grid place-items-center text-white`}
                    >
                      <CatIcon size={18} />
                    </span>
                    {category.title}
                  </div>
                  <div className="mt-1 space-y-1">
                    {category.items.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#172033] hover:bg-[#0879C9]/5 hover:text-[#173A9B] transition-colors"
                        >
                          <ItemIcon size={16} className="text-[#173A9B]" />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {navLinks.slice(1).map((item) => {
        const Icon = item.icon;
        if (item.path === '/about') {
          return (
            <div key={item.path} className="relative" onMouseEnter={() => setAboutOpen(true)} onMouseLeave={() => setAboutOpen(false)}>
              <button type="button" onClick={() => setAboutOpen((open) => !open)} aria-expanded={aboutOpen} className={`flex items-center gap-1.5 rounded-xl border-2 px-2 py-1.5 text-[13px] font-semibold transition-colors ${isActive(item.path) || aboutOpen ? 'border-[#172033] bg-[#F1F5FB] text-[#1554A6]' : 'border-transparent text-[#172033] hover:border-[#CBD5E1] hover:bg-[#0879C9]/5 hover:text-[#173A9B]'}`}>
                <IconBox icon={Icon} active={isActive(item.path) || aboutOpen} />
                About Us
                <HiChevronRight size={14} className={`transition-transform ${aboutOpen ? 'rotate-90' : ''}`} />
              </button>
              {aboutOpen && <div className="absolute left-0 top-full z-40 mt-2 w-64 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-2xl ring-1 ring-black/5">
                <Link to="/about" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#172033] transition hover:bg-[#F1F5FB] hover:text-[#1554A6]"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8F1FC] text-[#1554A6]"><HiInformationCircle size={18} /></span><span><span className="block">About Us</span><span className="mt-0.5 block text-xs font-normal text-[#64748B]">Our story and values</span></span></Link>
                <Link to="/events-news" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#172033] transition hover:bg-[#F1F5FB] hover:text-[#1554A6]"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8F1FC] text-[#1554A6]"><HiNewspaper size={18} /></span><span><span className="block">Event & News</span><span className="mt-0.5 block text-xs font-normal text-[#64748B]">Updates from ILPHOTEX</span></span></Link>
              </div>}
            </div>
          );
        }
        if (item.path === '/contact') {
          return (
            <div
              key={item.path}
              className="relative"
              onMouseEnter={() => setContactOpen(true)}
              onMouseLeave={() => setContactOpen(false)}
            >
              <button
                type="button"
                onClick={() => setContactOpen((open) => !open)}
                aria-expanded={contactOpen}
                className={`flex items-center gap-1.5 rounded-xl border-2 px-2 py-1.5 text-[13px] font-semibold transition-colors ${isActive(item.path) || contactOpen
                  ? 'border-[#172033] bg-[#F1F5FB] text-[#1554A6]'
                  : 'border-transparent text-[#172033] hover:border-[#CBD5E1] hover:bg-[#0879C9]/5 hover:text-[#173A9B]'
                  }`}
              >
                <IconBox icon={Icon} active={isActive(item.path) || contactOpen} />
                Contact Us
                <HiChevronRight size={14} className={`transition-transform ${contactOpen ? 'rotate-90' : ''}`} />
              </button>
              {contactOpen && (
                <div className="absolute right-0 top-full z-40 mt-2 w-64 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-2xl ring-1 ring-black/5">
                  <Link to="/portal" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#172033] transition hover:bg-[#F1F5FB] hover:text-[#1554A6]">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8F1FC] text-[#1554A6]"><HiLifebuoy size={18} /></span>
                    <span><span className="block">Support Portal</span><span className="mt-0.5 block text-xs font-normal text-[#64748B]">Access customer support</span></span>
                  </Link>
                  <Link to="/contact#contact-form" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#172033] transition hover:bg-[#F1F5FB] hover:text-[#1554A6]">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8F1FC] text-[#1554A6]"><HiPaperAirplane size={18} /></span>
                    <span><span className="block">Send Your Letter</span><span className="mt-0.5 block text-xs font-normal text-[#64748B]">Write to the ILPHOTEX team</span></span>
                  </Link>
                  <a href="mailto:ilphotechltd@gmail.com" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#172033] transition hover:bg-[#F1F5FB] hover:text-[#1554A6]">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8F1FC] text-[#1554A6]"><HiEnvelope size={18} /></span>
                    <span><span className="block">Staff Webmail</span><span className="mt-0.5 block text-xs font-normal text-[#64748B]">ilphotechltd@gmail.com</span></span>
                  </a>
                </div>
              )}
            </div>
          );
        }
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-1.5 rounded-xl border-2 px-2 py-1.5 text-[13px] font-semibold transition-colors ${isActive(item.path)
              ? 'border-[#172033] bg-[#F1F5FB] text-[#1554A6]'
              : 'border-transparent text-[#172033] hover:border-[#CBD5E1] hover:text-[#173A9B] hover:bg-[#0879C9]/5'
              }`}
          >
            <IconBox icon={Icon} active={isActive(item.path)} />
            {t(item.label)}
          </Link>
        );
      })}
    </div>
  );
}

function AuthButtons({ isAuthenticated, isAdmin, user, logout }) {
  const [loginOpen, setLoginOpen] = useState(false);

  if (isAuthenticated) {
    return (
      <div className="hidden md:flex shrink-0 items-center gap-2">
        {isAdmin && (
          <Link
            to="/admin"
            className="rounded-lg bg-[#1554A6] px-3 py-2 text-sm font-semibold text-white hover:bg-[#0D47A1] transition-colors"
          >
            Dashboard
          </Link>
        )}
        <span className="text-[#64748B] text-sm">Hi, {user?.name?.split(' ')[0]}</span>
        <button
          onClick={logout}
          className="rounded-lg border border-[#1554A6] px-3 py-2 text-sm font-semibold text-[#1554A6] hover:bg-[#E8F1FC] transition-colors"
        >
          Logout
        </button>
      </div>
    );
  }
  return (
    <div
      className="relative hidden shrink-0 md:block"
      onMouseEnter={() => setLoginOpen(true)}
      onMouseLeave={() => setLoginOpen(false)}
    >
      <button
        type="button"
        onClick={() => setLoginOpen((open) => !open)}
        className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-sm font-bold transition-colors ${loginOpen
          ? 'border-[#0D47A1] bg-[#0D47A1] text-white'
          : 'border-[#0879C9] bg-[#0879C9] text-white hover:border-[#0D47A1] hover:bg-[#0D47A1]'
          }`}
      >
        <HiLockClosed size={17} />
        Login
      </button>
      {loginOpen && (
        <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-xl">
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172033] transition-colors hover:bg-[#F1F5FB] hover:text-[#1554A6]"
          >
            <HiLockClosed size={17} className="text-[#1554A6]" />
            Continue with Login
          </Link>
          <Link
            to="/register"
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172033] transition-colors hover:bg-[#F1F5FB] hover:text-[#1554A6]"
          >
            <HiUserPlus size={17} className="text-[#1554A6]" /> Register
          </Link>
        </div>
      )}
    </div>
  );
}

function MobileToggle({ mobileOpen, setMobileOpen }) {
  return (
    <button
      onClick={() => setMobileOpen(!mobileOpen)}
      className="md:hidden text-[#172033] p-2"
      aria-label="Toggle menu"
    >
      {mobileOpen ? <HiXMark size={24} /> : <HiBars3 size={24} />}
    </button>
  );
}

function MobileNav({ isActive, isAuthenticated, isAdmin, logout, setMobileOpen }) {
  const [openCategory, setOpenCategory] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const { t } = useLanguage();
  const close = () => setMobileOpen(false);

  return (
    <div className="space-y-2 border-t border-[#E2E8F0] bg-white px-6 py-4">
      {navLinks.map((item) => {
        const Icon = item.icon;
        if (item.path === '/about') {
          return (
            <div key={item.path}>
              <button type="button" onClick={() => setAboutOpen((open) => !open)} aria-expanded={aboutOpen} className="flex w-full items-center justify-between py-2 text-sm font-medium text-[#172033]"><span className="flex items-center gap-3"><IconBox icon={Icon} size={16} active={isActive(item.path) || aboutOpen} />About Us</span><HiChevronRight size={16} className={`text-[#173A9B] transition-transform ${aboutOpen ? 'rotate-90' : ''}`} /></button>
              {aboutOpen && <div className="mt-1 space-y-1 rounded-xl bg-[#F5F7FB] p-2 pl-4"><Link to="/about" onClick={close} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172033]"><HiInformationCircle className="text-[#1554A6]" size={17} />About Us</Link><Link to="/events-news" onClick={close} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172033]"><HiNewspaper className="text-[#1554A6]" size={17} />Event & News</Link></div>}
            </div>
          );
        }
        if (item.path === '/contact') {
          return (
            <div key={item.path}>
              <button type="button" onClick={() => setContactOpen((open) => !open)} aria-expanded={contactOpen} className="flex w-full items-center justify-between py-2 text-sm font-medium text-[#172033]">
                <span className="flex items-center gap-3"><IconBox icon={Icon} size={16} active={isActive(item.path) || contactOpen} />Contact Us</span>
                <HiChevronRight size={16} className={`text-[#173A9B] transition-transform ${contactOpen ? 'rotate-90' : ''}`} />
              </button>
              {contactOpen && <div className="mt-1 space-y-1 rounded-xl bg-[#F5F7FB] p-2 pl-4">
                <Link to="/portal" onClick={close} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172033]"><HiLifebuoy className="text-[#1554A6]" size={17} />Support Portal</Link>
                <Link to="/contact#contact-form" onClick={close} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172033]"><HiPaperAirplane className="text-[#1554A6]" size={17} />Send Your Letter</Link>
                <a href="mailto:ilphotechltd@gmail.com" onClick={close} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172033]"><HiEnvelope className="text-[#1554A6]" size={17} />Staff Webmail</a>
              </div>}
            </div>
          );
        }
        return (
          <Link key={item.path} to={item.path} onClick={close} className="flex items-center gap-3 py-2 text-sm font-medium text-[#172033]">
            <IconBox icon={Icon} size={16} active={isActive(item.path)} />
            {t(item.label)}
          </Link>
        );
      })}

      {serviceCategories.map((category) => {
        const CatIcon = category.icon;
        const isOpen = openCategory === category.id;
        return (
          <div key={category.id}>
            <button type="button" onClick={() => setOpenCategory(isOpen ? null : category.id)} className="flex w-full items-center justify-between py-2 text-sm font-medium text-[#172033]">
              <span className="flex items-center gap-3">
                <span className={`grid h-6 w-6 place-items-center rounded ${category.color} text-white`}><CatIcon size={14} /></span>
                {category.title}
              </span>
              <HiChevronRight size={16} className={`text-[#173A9B] transition-transform ${isOpen ? 'rotate-90' : ''}`} />
            </button>
            {isOpen && <div className="mt-1 space-y-1 pl-6">
              {category.items.map((item) => <Link key={item.path} to={item.path} onClick={close} className="block py-2 text-sm text-[#64748B]">{item.name}</Link>)}
            </div>}
          </div>
        );
      })}

      <div className="space-y-2 border-t border-[#E2E8F0] pt-3">
        {isAuthenticated ? (
          <>
            {isAdmin && <Link to="/admin" onClick={close} className="block rounded-lg bg-[#1554A6] px-5 py-2.5 text-center font-medium text-white">Dashboard</Link>}
            <button onClick={() => { logout(); close(); }} className="w-full rounded-lg border border-[#E2E8F0] px-5 py-2.5 font-medium text-[#172033]">Logout</button>
          </>
        ) : (
          <>
            <button type="button" onClick={() => setLoginOpen((open) => !open)} className="flex w-full items-center justify-between rounded-lg border-2 border-[#1554A6] px-5 py-2.5 font-semibold text-[#1554A6]">
              <span className="inline-flex items-center gap-2"><HiLockClosed size={17} /> Login</span>
              <HiChevronRight size={18} className={`transition-transform ${loginOpen ? 'rotate-90' : ''}`} />
            </button>
            {loginOpen && <div className="space-y-2 pl-3">
              <Link to="/login" onClick={close} className="block rounded-lg bg-[#1554A6] px-5 py-2.5 text-center font-semibold text-white">Continue with Login</Link>
              <Link to="/register" onClick={close} className="flex items-center justify-center gap-2 rounded-lg bg-[#0879C9] px-5 py-2.5 text-center font-semibold text-white"><HiUserPlus size={18} /> Register</Link>
            </div>}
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
    <header className="sticky top-0 z-50 border-t border-[#172033] bg-white shadow-[0_1px_0_rgba(13,71,161,.08),0_4px_18px_rgba(13,71,161,.05)]">
      <nav className="mx-auto flex h-[78px] max-w-[1480px] items-center gap-3 px-5 xl:gap-5 xl:px-7">
        <Link to="/" className="flex items-center">
          <img
            src="/logo.jpg"
            alt="ILPHOTEX LTD Logo"
            className="h-14 w-auto max-w-[135px] object-contain"
            onError={(e) => {
              e.target.style.display = 'none';
              const fallback = e.target.parentNode.querySelector('.logo-fallback');
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div className="logo-fallback w-14 h-14 rounded-xl bg-[#12004A] grid place-items-center hidden">
            <span className="text-white font-bold text-xl">IL</span>
          </div>
        </Link>
        <DesktopNav isActive={isActive} />
        <AuthButtons
          isAuthenticated={isAuthenticated}
          isAdmin={isAdmin}
          user={user}
          logout={logout}
        />
        <MobileToggle mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      </nav>
      <div className="h-1 w-full bg-[linear-gradient(90deg,#00A1DE_0%,#00A1DE_33.33%,#FAD201_33.33%,#FAD201_66.66%,#20603D_66.66%,#20603D_100%)]" />
      {mobileOpen && (
        <MobileNav
          isActive={isActive}
          isAuthenticated={isAuthenticated}
          isAdmin={isAdmin}
          logout={logout}
          setMobileOpen={setMobileOpen}
        />
      )}
    </header>
  );
}
