import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Film,
  Inbox,
  MessageSquareQuote,
  Package,
} from 'lucide-react';
import { requireAdminPageData } from '@/lib/adminGuard';
import AdminShell from '@/components/admin/AdminShell';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const {
    dbConnected,
    dbError,
    services,
    packages,
    workItems,
    testimonials,
    leads,
  } = await requireAdminPageData();

  const newLeads = leads.filter((l) => l.status === 'New').length;

  const cards = [
    {
      label: 'Services',
      count: services.length,
      href: '/admin/services',
      Icon: Briefcase,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'Packages',
      count: packages.length,
      href: '/admin/packages',
      Icon: Package,
      color: 'bg-violet-50 text-violet-600',
    },
    {
      label: 'Reels & Work',
      count: workItems.length,
      href: '/admin/work',
      Icon: Film,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Testimonials',
      count: testimonials.length,
      href: '/admin/testimonials',
      Icon: MessageSquareQuote,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'New Leads',
      count: newLeads,
      href: '/admin/leads',
      Icon: Inbox,
      color: 'bg-rose-50 text-rose-600',
    },
  ];

  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Manage your services, packages, reels, testimonials, and client leads."
      dbConnected={dbConnected}
      dbError={dbError}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(({ label, count, href, Icon, color }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-3xl border border-slate-200 bg-white p-5 transition-all hover:border-slate-300 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-2xl ${color}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <ArrowRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
            </div>
            <div className="mt-4 text-2xl font-extrabold text-slate-900">
              {count}
            </div>
            <div className="text-xs font-medium text-slate-500">{label}</div>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-base font-bold text-slate-900">
            Recent Client Inquiries
          </h2>
          <Link
            href="/admin/leads"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Open Leads Inbox →
          </Link>
        </div>

        {leads.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No inquiries yet. Submissions from the Contact page appear here.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {leads.slice(0, 5).map((lead) => (
              <div
                key={lead._id}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {lead.name}{' '}
                    {lead.businessName && (
                      <span className="font-normal text-slate-500">
                        ({lead.businessName})
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-500">
                    {lead.email} • {lead.phone} •{' '}
                    {lead.packageSelected || lead.serviceInterest || 'General'}
                  </p>
                </div>
                <span className="self-start rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 sm:self-auto">
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
