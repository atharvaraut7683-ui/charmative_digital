'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  Film,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Package,
  Settings,
  X,
} from 'lucide-react';

const ADMIN_NAV = [
  { href: '/admin', label: 'Overview', Icon: LayoutDashboard },
  { href: '/admin/services', label: 'Services', Icon: Briefcase },
  { href: '/admin/packages', label: 'Packages', Icon: Package },
  { href: '/admin/work', label: 'Reels & Work', Icon: Film },
  {
    href: '/admin/testimonials',
    label: 'Testimonials',
    Icon: MessageSquareQuote,
  },
  { href: '/admin/leads', label: 'Leads Inbox', Icon: Inbox },
  { href: '/admin/settings', label: 'Site Settings', Icon: Settings },
];

export default function AdminShell({
  title,
  subtitle,
  dbConnected = true,
  dbError = '',
  children,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  const NavItems = () => (
    <nav className="space-y-1">
      {ADMIN_NAV.map(({ href, label, Icon }) => {
        const active =
          href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
              active
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[#FAFAFA]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-5 lg:flex">
        <div>
          <Link href="/admin" className="flex items-center gap-2.5 px-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white">
              CD
            </span>
            <div>
              <div className="text-sm font-bold text-slate-900">
                Charmative CMS
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                MongoDB Admin
              </div>
            </div>
          </Link>

          <div className="mt-7">
            <NavItems />
          </div>
        </div>

        <div className="space-y-2 border-t border-slate-100 pt-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            View Live Website <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Mobile Header */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
              CD
            </span>
            <span className="text-sm font-bold text-slate-900">
              Charmative Admin
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {mobileOpen && (
          <div className="border-b border-slate-200 bg-white p-4 lg:hidden">
            <NavItems />
            <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
              <Link
                href="/"
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-center text-xs font-semibold text-slate-700"
              >
                Live Site
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600"
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8">
          {!dbConnected && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="font-bold">MongoDB is not connected yet</p>
                <p className="mt-1 text-xs text-amber-800">
                  Start local MongoDB on port 27017 or set your MongoDB Atlas
                  connection string in <code>.env.local</code> as{' '}
                  <code>MONGODB_URI</code>. ({dbError})
                </p>
              </div>
            </div>
          )}

          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
              )}
            </div>
            <span
              className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-xs font-semibold ${
                dbConnected
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  dbConnected ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              {dbConnected ? 'MongoDB Connected' : 'MongoDB Disconnected'}
            </span>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
