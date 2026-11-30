'use client';

import { useState } from 'react';
import { Loader2, Save } from 'lucide-react';

export default function SettingsManager({ initialSettings }) {
  const [form, setForm] = useState(initialSettings);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMsg('');

    try {
      const res = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save settings');
      setForm(data.item);
      setMsg('Site settings saved to MongoDB.');
    } catch (err) {
      setMsg(err.message);
    } finally {
      setSaving(false);
    }
  }

  const Input = ({ label, name }) => (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
        {label}
      </label>
      <input
        type="text"
        value={form[name] || ''}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
      />
    </div>
  );

  return (
    <form
      onSubmit={handleSave}
      className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900">Brand & Hero Copy</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Agency Name" name="agencyName" />
          <Input label="Top Badge Tagline" name="tagline" />
        </div>
        <Input label="Hero Main Headline" name="heroTitle" />
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Hero Subtitle
          </label>
          <textarea
            rows={3}
            value={form.heroSubtitle || ''}
            onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
          />
        </div>
      </div>

      <div className="space-y-4 border-t border-slate-100 pt-6">
        <h2 className="text-base font-bold text-slate-900">Homepage Stats</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input label="Stat 1 Value" name="stat1Value" />
          <Input label="Stat 1 Label" name="stat1Label" />
          <Input label="Stat 2 Value" name="stat2Value" />
          <Input label="Stat 2 Label" name="stat2Label" />
          <Input label="Stat 3 Value" name="stat3Value" />
          <Input label="Stat 3 Label" name="stat3Label" />
          <Input label="Stat 4 Value" name="stat4Value" />
          <Input label="Stat 4 Label" name="stat4Label" />
        </div>
      </div>

      <div className="space-y-4 border-t border-slate-100 pt-6">
        <h2 className="text-base font-bold text-slate-900">
          Contact & Social Links
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Contact Email" name="email" />
          <Input label="Phone Number" name="phone" />
          <Input label="WhatsApp Number (with country code)" name="whatsapp" />
          <Input label="Office Location" name="location" />
          <Input label="Instagram URL" name="instagramUrl" />
          <Input label="LinkedIn URL" name="linkedinUrl" />
          <Input label="YouTube URL" name="youtubeUrl" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
        <span className="text-sm font-medium text-emerald-700">{msg}</span>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-600 disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save Settings
        </button>
      </div>
    </form>
  );
}
