import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  {
    to: '/',
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M3 12.75V7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v5.25" />
        <path d="M3 12.75h18" />
        <path d="M9 12.75V19h6v-6.25" />
      </svg>
    )
  },
  {
    to: '/Category',
    label: 'Category',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z" />
        <path d="M8 5v14" />
        <path d="M16 5v14" />
      </svg>
    )
  },
  {
    to: '/Product',
    label: 'Product',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M4 8.5 12 3l8 5.5v7L12 21l-8-5.5v-7Z" />
        <path d="M12 3v18" />
        <path d="m4 8.5 8 5.5 8-5.5" />
      </svg>
    )
  },
  {
    to: '/Users',
    label: 'Users',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1" />
        <circle cx="10" cy="7" r="3" />
        <path d="M20 19v-1a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    to: '/Banner',
    label: 'Banner',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M7 9h10" />
        <path d="M7 15h6" />
      </svg>
    )
  }
];

const Sidebar = () => {
  return (
    <>
      <button
        type="button"
        className="ms-3 mt-3 inline-flex rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-sm hover:bg-slate-50 sm:hidden"
        aria-label="Open sidebar"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
          <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <aside
        id="logo-sidebar"
        className="fixed left-0 top-0 z-40 h-screen w-64 -translate-x-full border-r border-slate-200 bg-white/90 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-transform duration-200 sm:translate-x-0"
        aria-label="Sidebar"
      >
        <div className="flex h-full flex-col px-4 py-5">
          <div className="mb-8 flex items-center gap-3 px-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eeedff] text-[#635BFF] shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path d="M6 7h12l-1.5 12h-9L6 7Z" />
                <path d="M9 7V5.5A3 3 0 0 1 12 2.5a3 3 0 0 1 3 3V7" />
              </svg>
            </div>
            <div>
              <div className="font-display text-[1.5rem] font-bold tracking-[-0.04em] text-slate-900">
                Shop<span className="text-[#635BFF]">Tech</span>
              </div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.20em] text-slate-500">
                Admin
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#eeedff] text-[#635BFF] shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-current shadow-sm ring-1 ring-slate-100">
                  {icon}
                </span>
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-slate-200 pt-4">
            <a
              href="/login"
              className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-current shadow-sm ring-1 ring-slate-100">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M10 17v-1a4 4 0 0 1 4-4h2" />
                  <path d="M10 17H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />
                  <path d="M18 3v6" />
                  <path d="m21 6-3 3" />
                </svg>
              </span>
              <span>Logout</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;