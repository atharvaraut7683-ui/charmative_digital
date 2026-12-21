'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';

const STATUS_BADGE = {
  New: 'bg-indigo-50 text-indigo-700',
  Contacted: 'bg-amber-50 text-amber-700',
  Closed: 'bg-emerald-50 text-emerald-700',
};

export default function LeadsManager({ initialLeads = [] }) {
  const router = useRouter();
  const [leads, setLeads] = useState(initialLeads);
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All' ? leads : leads.filter((l) => l.status === filter);

  async function updateStatus(id, status) {
    const res = await fetch(`/api/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      );
      router.refresh();
    }
  }

  async function deleteLead(id) {
    if (!window.confirm('Delete this lead?')) return;
    const res = await fetch(`/api/leads/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setLeads((prev) => prev.filter((item) => item._id !== id));
      router.refresh();
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {['All', 'New', 'Contacted', 'Closed'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                filter === st
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-slate-500">
          Showing {filtered.length} of {leads.length} inquiries
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
          No client inquiries in this status yet.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((lead) => (
            <div
              key={lead._id}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-bold text-slate-900">
                      {lead.name}
                    </h3>
                    {lead.businessName && (
                      <span className="text-xs font-medium text-slate-500">
                        • {lead.businessName}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        STATUS_BADGE[lead.status] || STATUS_BADGE.New
                      }`}
                    >
                      {lead.status}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600">
                    <span>Email: {lead.email}</span>
                    <span>Phone: {lead.phone}</span>
                    {lead.budget && <span>Budget: {lead.budget}</span>}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {lead.serviceInterest && (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                        Service: {lead.serviceInterest}
                      </span>
                    )}
                    {lead.packageSelected && (
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                        Package: {lead.packageSelected}
                      </span>
                    )}
                  </div>

                  {lead.message && (
                    <p className="mt-3 rounded-2xl bg-slate-50 p-3.5 text-sm text-slate-700">
                      {lead.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={lead.status}
                    onChange={(e) => updateStatus(lead._id, e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Closed">Closed</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => deleteLead(lead._id)}
                    className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:border-rose-300 hover:text-rose-600"
                    title="Delete lead"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
