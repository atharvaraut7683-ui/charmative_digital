import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ ok: true, database: 'connected' });
  } catch (err) {
    return NextResponse.json(
      { ok: false, database: 'disconnected', error: err.message },
      { status: 503 }
    );
  }
}
