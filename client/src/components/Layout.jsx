import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Stethoscope, PhoneCall } from 'lucide-react';
import { clinicConfig } from '../config/clinic.js';
import { useClinicStatus } from '../hooks/useClinicStatus.js';
import DemoBanner from './DemoBanner.jsx';
import OpenStatusBadge from './OpenStatusBadge.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/services', label: 'Services', icon: Stethoscope, end: false },
  { to: '/contact', label: 'Contact', icon: PhoneCall, end: false },
];

export default function Layout() {
  const status = useClinicStatus();
  const { pathname } = useLocation();
  const isContactPage = pathname === '/contact';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <DemoBanner />

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-2xl items-center justify-between gap-3 px-4">
          <Link to="/" className="min-w-0 flex-1">
            <span className="block truncate text-base font-bold leading-tight text-slate-900">
              {clinicConfig.clinic.shortName}
            </span>
            <span className="block truncate text-xs text-slate-600">
              {clinicConfig.clinic.area}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-teal-50 text-teal-800'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {!isContactPage ? (
            <div className="sm:hidden">
              <OpenStatusBadge status={status} variant="compact" />
            </div>
          ) : null}
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-4 pb-6 sm:pb-10">
        <Outlet context={{ status }} />
      </main>

      <footer className="hidden border-t border-slate-200 bg-white sm:block">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4 text-xs font-medium text-slate-700">
          <span>{clinicConfig.clinic.name}</span>
          <span>All timings in IST (Asia/Kolkata)</span>
        </div>
      </footer>

      <nav
        aria-label="Mobile navigation"
        className="sticky bottom-0 z-30 border-t border-slate-200 bg-white sm:hidden"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-3">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex min-h-16 flex-col items-center justify-center gap-1 px-2 py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'text-teal-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-5 w-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
