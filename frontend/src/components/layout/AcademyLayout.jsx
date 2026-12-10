import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  HiArrowLeft,
  HiBriefcase,
  HiClipboardDocumentCheck,
  HiPhoto,
} from 'react-icons/hi2';
import ContactBar from './ContactBar';

const academyLinks = [
  {
    label: 'Internship Program',
    path: '/academy/internship-program',
    Icon: HiClipboardDocumentCheck,
  },
  { label: 'Our Work', path: '/academy/our-work', Icon: HiBriefcase },
  { label: 'Gallery', path: '/academy/gallery', Icon: HiPhoto },
];

export default function AcademyLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FB]">
      <ContactBar />
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
        <div className="h-1 w-full bg-gradient-to-r from-[#12004A] via-[#0879C9] to-[#244BCB]" />
        <nav
          aria-label="Academy navigation"
          className="mx-auto flex min-h-20 max-w-[1480px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3 sm:px-8 lg:flex-nowrap lg:px-10"
        >
          <Link
            to="/academy"
            className="inline-flex shrink-0 items-center gap-3 text-[#12004A]"
            aria-label="Academy home"
          >
            <img
              src="/logo.jpg"
              alt=""
              className="h-12 w-auto max-w-[110px] object-contain"
            />
            <span className="hidden border-l border-slate-200 pl-3 text-sm font-bold sm:block">
              Academy
            </span>
          </Link>

          <div className="order-3 flex w-full items-center gap-1 overflow-x-auto pb-1 lg:order-2 lg:w-auto lg:justify-center lg:pb-0">
            {academyLinks.map(({ label, path, Icon }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors sm:px-4 ${
                    isActive
                      ? 'bg-[#E8F1FC] text-[#1554A6]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#1554A6]'
                  }`
                }
              >
                <Icon size={17} />
                {label}
              </NavLink>
            ))}
          </div>

          <div className="order-2 flex shrink-0 items-center gap-2 lg:order-3">
            <Link
              to="/academy/login"
              className="rounded-xl border border-[#0879C9] px-3 py-2.5 text-sm font-bold text-[#0879C9] transition hover:bg-[#E8F1FC] sm:px-4"
            >
              Login
            </Link>
            <Link
              to="/academy/apply"
              className="rounded-xl bg-[#0879C9] px-3 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1554A6] sm:px-4"
            >
              Apply Now
            </Link>
          </div>

          <Link
            to="/"
            className="order-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#1554A6] lg:order-4"
          >
            <HiArrowLeft size={17} />
            <span className="hidden sm:inline">Back to Public</span>
            <span className="sm:hidden">Public</span>
          </Link>
        </nav>
      </header>

      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
