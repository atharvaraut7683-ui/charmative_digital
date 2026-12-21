'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from 'lucide-react';

function buildInitialState(fields, item = null) {
  const state = {};
  for (const field of fields) {
    const raw = item ? item[field.name] : field.defaultValue;
    if (field.type === 'lines' && Array.isArray(raw)) {
      state[field.name] = raw.join('\n');
    } else if (field.type === 'tags' && Array.isArray(raw)) {
      state[field.name] = raw.join(', ');
    } else if (field.type === 'boolean') {
      state[field.name] = raw !== undefined ? Boolean(raw) : true;
    } else {
      state[field.name] = raw ?? '';
    }
  }
  return state;
}

function renderCell(item, col) {
  const val = item[col.key];
  if (col.kind === 'title') {
    return (
      <div>
        <div className="font-bold text-slate-900">{val}</div>
        {col.subKey && item[col.subKey] && (
          <div className="mt-0.5 line-clamp-2 max-w-xs text-xs text-slate-500">
            {item[col.subKey]}
          </div>
        )}
      </div>
    );
  }
  if (col.kind === 'badge') {
    return (
      <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
        {val || '—'}
      </span>
    );
  }
  if (col.kind === 'status') {
    const active = Boolean(val);
    return (
      <span
        className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
          active
            ? 'bg-emerald-50 text-emerald-700'
            : 'bg-slate-100 text-slate-500'
        }`}
      >
        {active ? col.trueLabel || 'Active' : col.falseLabel || 'Hidden'}
      </span>
    );
  }
  if (col.kind === 'stars') {
    const count = Number(val) || 5;
    return (
      <div className="flex items-center gap-0.5 text-amber-400">
        {Array.from({ length: count }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
        ))}
      </div>
    );
  }
  if (col.kind === 'price') {
    return (
      <span className="font-bold text-slate-900">
        {val}
        {col.subKey && item[col.subKey] ? ` ${item[col.subKey]}` : ''}
      </span>
    );
  }
  if (col.kind === 'thumbnail') {
    return val ? (
      <img
        src={val}
        alt={item.title || 'Thumbnail'}
        className="h-11 w-16 rounded-lg border border-slate-200 object-cover"
      />
    ) : (
      <span className="text-xs text-slate-400">No photo</span>
    );
  }
  return <span className="text-slate-700">{val || '—'}</span>;
}

export default function ResourceManager({
  endpoint,
  itemLabel,
  initialItems = [],
  fields = [],
  columns = [],
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(() => buildInitialState(fields));
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState('');
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  function openCreate() {
    setEditingId(null);
    setForm(buildInitialState(fields));
    setError('');
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditingId(item._id);
    setForm(buildInitialState(fields, item));
    setError('');
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const url = editingId ? `${endpoint}/${editingId}` : endpoint;
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Failed to save ${itemLabel}`);
      }

      if (editingId) {
        setItems((prev) =>
          prev.map((it) => (it._id === editingId ? data.item : it))
        );
        showToast(`${itemLabel} updated successfully.`);
      } else {
        setItems((prev) => [...prev, data.item]);
        showToast(`${itemLabel} added successfully.`);
      }
      setModalOpen(false);
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleImageSelect(fieldName, file) {
    if (!file) return;
    try {
      setError('');
      setUploadingField(fieldName);
      const body = new FormData();
      body.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to upload image.');
      }
      setForm((prev) => ({ ...prev, [fieldName]: data.url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploadingField('');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm(`Delete this ${itemLabel.toLowerCase()}?`)) return;
    try {
      const res = await fetch(`${endpoint}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Delete failed');
      }
      setItems((prev) => prev.filter((it) => it._id !== id));
      showToast(`${itemLabel} deleted.`);
      router.refresh();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">
          Total {itemLabel}s:{' '}
          <strong className="text-slate-900">{items.length}</strong>
        </p>

        <div className="flex items-center gap-3">
          {toast && (
            <span className="rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700">
              {toast}
            </span>
          )}
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600"
          >
            <Plus className="h-4 w-4" /> Add {itemLabel}
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm text-slate-600">
            No {itemLabel.toLowerCase()}s found yet. Click “Add {itemLabel}” to
            create one.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  {columns.map((col) => (
                    <th key={col.key} className="px-5 py-3.5">
                      {col.label}
                    </th>
                  ))}
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/60">
                    {columns.map((col) => (
                      <td key={col.key} className="px-5 py-4 align-top">
                        {renderCell(item, col)}
                      </td>
                    ))}
                    <td className="px-5 py-4 text-right align-top">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item._id)}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-rose-300 hover:text-rose-600"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? `Edit ${itemLabel}` : `Add New ${itemLabel}`}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {fields.map((field) => {
                if (field.type === 'boolean') {
                  return (
                    <label
                      key={field.name}
                      className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(form[field.name])}
                        onChange={(e) =>
                          setForm({ ...form, [field.name]: e.target.checked })
                        }
                        className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                      />
                      {field.label}
                    </label>
                  );
                }

                return (
                  <div key={field.name}>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                      {field.label}
                      {field.required ? ' *' : ''}
                    </label>

                    {field.type === 'image' ? (
                      <div className="space-y-2.5">
                        {form[field.name] ? (
                          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                            <img
                              src={form[field.name]}
                              alt="Uploaded thumbnail preview"
                              className="h-40 w-full object-cover"
                            />
                            <div className="flex items-center justify-between gap-2 border-t border-slate-200 bg-white px-3.5 py-2">
                              <label className="cursor-pointer text-xs font-semibold text-indigo-600 hover:text-indigo-700">
                                {uploadingField === field.name
                                  ? 'Uploading to Cloudinary...'
                                  : 'Replace Photo'}
                                <input
                                  type="file"
                                  accept="image/*"
                                  disabled={uploadingField === field.name}
                                  className="hidden"
                                  onChange={(e) =>
                                    handleImageSelect(
                                      field.name,
                                      e.target.files?.[0]
                                    )
                                  }
                                />
                              </label>
                              <button
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({
                                    ...prev,
                                    [field.name]: '',
                                  }))
                                }
                                className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-4 py-6 text-center transition-colors hover:border-indigo-400 hover:bg-indigo-50/40">
                            {uploadingField === field.name ? (
                              <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
                            ) : (
                              <ImagePlus className="h-6 w-6 text-indigo-600" />
                            )}
                            <span className="text-xs font-semibold text-slate-700">
                              {uploadingField === field.name
                                ? 'Uploading to Cloudinary...'
                                : 'Click to upload thumbnail photo'}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              PNG, JPG, WebP up to 10 MB (hosted on Cloudinary)
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              disabled={uploadingField === field.name}
                              className="hidden"
                              onChange={(e) =>
                                handleImageSelect(
                                  field.name,
                                  e.target.files?.[0]
                                )
                              }
                            />
                          </label>
                        )}
                      </div>
                    ) : field.type === 'select' ? (
                      <select
                        required={field.required}
                        value={form[field.name]}
                        onChange={(e) =>
                          setForm({ ...form, [field.name]: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      >
                        {(field.options || []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : field.type === 'textarea' || field.type === 'lines' ? (
                      <textarea
                        rows={field.rows || 3}
                        required={field.required}
                        value={form[field.name]}
                        onChange={(e) =>
                          setForm({ ...form, [field.name]: e.target.value })
                        }
                        placeholder={field.placeholder || ''}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    ) : (
                      <input
                        type={field.type || 'text'}
                        min={field.min}
                        max={field.max}
                        required={field.required}
                        value={form[field.name]}
                        onChange={(e) =>
                          setForm({ ...form, [field.name]: e.target.value })
                        }
                        placeholder={field.placeholder || ''}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    )}
                  </div>
                );
              })}

              {error && (
                <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || Boolean(uploadingField)}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600 disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingId ? 'Save Changes' : `Create ${itemLabel}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
