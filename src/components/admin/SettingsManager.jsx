'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Save } from 'lucide-react';

function SettingField({ label, value, onChange }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
        {label}
      </label>
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
      />
    </div>
  );
}

export default function SettingsManager({ initialSettings }) {
  const router = useRouter();
  const [form, setForm] = useState(initialSettings);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    setError('');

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
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSave}
      className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900">Brand & Hero Copy</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <SettingField
            label="Agency Name"
            value={form.agencyName}
            onChange={(v) => updateField('agencyName', v)}
          />
          <SettingField
            label="Top Badge Tagline"
            value={form.tagline}
            onChange={(v) => updateField('tagline', v)}
          />
        </div>
        <SettingField
          label="Hero Main Headline"
          value={form.heroTitle}
          onChange={(v) => updateField('heroTitle', v)}
        />
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Hero Subtitle
          </label>
          <textarea
            rows={3}
            value={form.heroSubtitle || ''}
            onChange={(e) => updateField('heroSubtitle', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
          />
        </div>
      </div>

      <div className="space-y-4 border-t border-slate-100 pt-6">
        <h2 className="text-base font-bold text-slate-900">Homepage Stats</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SettingField
            label="Stat 1 Value"
            value={form.stat1Value}
            onChange={(v) => updateField('stat1Value', v)}
          />
          <SettingField
            label="Stat 1 Label"
            value={form.stat1Label}
            onChange={(v) => updateField('stat1Label', v)}
          />
          <SettingField
            label="Stat 2 Value"
            value={form.stat2Value}
            onChange={(v) => updateField('stat2Value', v)}
          />
          <SettingField
            label="Stat 2 Label"
            value={form.stat2Label}
            onChange={(v) => updateField('stat2Label', v)}
          />
          <SettingField
            label="Stat 3 Value"
            value={form.stat3Value}
            onChange={(v) => updateField('stat3Value', v)}
          />
          <SettingField
            label="Stat 3 Label"
            value={form.stat3Label}
            onChange={(v) => updateField('stat3Label', v)}
          />
          <SettingField
            label="Stat 4 Value"
            value={form.stat4Value}
            onChange={(v) => updateField('stat4Value', v)}
          />
          <SettingField
            label="Stat 4 Label"
            value={form.stat4Label}
            onChange={(v) => updateField('stat4Label', v)}
          />
        </div>
      </div>

      <div className="space-y-4 border-t border-slate-100 pt-6">
        <h2 className="text-base font-bold text-slate-900">
          Contact & Social Links
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <SettingField
            label="Contact Email"
            value={form.email}
            onChange={(v) => updateField('email', v)}
          />
          <SettingField
            label="Phone Number"
            value={form.phone}
            onChange={(v) => updateField('phone', v)}
          />
          <SettingField
            label="WhatsApp Number (with country code)"
            value={form.whatsapp}
            onChange={(v) => updateField('whatsapp', v)}
          />
          <SettingField
            label="Office Location"
            value={form.location}
            onChange={(v) => updateField('location', v)}
          />
          <SettingField
            label="Instagram URL"
            value={form.instagramUrl}
            onChange={(v) => updateField('instagramUrl', v)}
          />
          <SettingField
            label="LinkedIn URL"
            value={form.linkedinUrl}
            onChange={(v) => updateField('linkedinUrl', v)}
          />
          <SettingField
            label="YouTube URL"
            value={form.youtubeUrl}
            onChange={(v) => updateField('youtubeUrl', v)}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
        <div>
          {msg && (
            <span className="text-sm font-medium text-emerald-700">{msg}</span>
          )}
          {error && (
            <span className="text-sm font-medium text-rose-600">{error}</span>
          )}
        </div>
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
