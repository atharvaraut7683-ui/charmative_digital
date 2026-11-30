import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ensureSeeded, serializeDoc, serializeDocs } from '@/lib/seed';
import { requireAdmin } from '@/lib/auth';

export function parseLineList(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(value || '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function createCollectionHandlers({
  Model,
  defaultSort = { order: 1, createdAt: 1 },
  activeFilter = true,
  transformBody,
}) {
  async function GET(request) {
    try {
      await ensureSeeded();
      const { searchParams } = new URL(request.url);
      const showAll = searchParams.get('all') === 'true';
      const filter = activeFilter && !showAll ? { active: true } : {};
      const items = await Model.find(filter).sort(defaultSort).lean();
      return NextResponse.json({ items: serializeDocs(items) });
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  async function POST(request) {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    try {
      await connectDB();
      const raw = await request.json();
      const payload = transformBody ? transformBody(raw) : raw;
      const created = await Model.create(payload);
      return NextResponse.json({ item: serializeDoc(created) }, { status: 201 });
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
  }

  return { GET, POST };
}

export function createItemHandlers({ Model, notFoundLabel = 'Item', transformBody }) {
  async function PATCH(request, { params }) {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    try {
      await connectDB();
      const { id } = await params;
      const raw = await request.json();
      const payload = transformBody ? transformBody(raw, true) : raw;
      const updated = await Model.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
      }).lean();
      if (!updated) {
        return NextResponse.json(
          { error: `${notFoundLabel} not found` },
          { status: 404 }
        );
      }
      return NextResponse.json({ item: serializeDoc(updated) });
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
  }

  async function DELETE(_request, { params }) {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    try {
      await connectDB();
      const { id } = await params;
      const deleted = await Model.findByIdAndDelete(id);
      if (!deleted) {
        return NextResponse.json(
          { error: `${notFoundLabel} not found` },
          { status: 404 }
        );
      }
      return NextResponse.json({ ok: true });
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
  }

  return { PATCH, DELETE };
}
