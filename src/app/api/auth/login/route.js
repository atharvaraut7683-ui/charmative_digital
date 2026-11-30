import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE,
  createSessionToken,
  getAdminCredentials,
} from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const body = await request.json();
    const email = (body.email || '').trim().toLowerCase();
    const password = body.password || '';

    const admin = getAdminCredentials();
    if (
      email !== admin.email.toLowerCase() ||
      password !== admin.password
    ) {
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const token = createSessionToken(admin.email);
    const response = NextResponse.json({ ok: true, email: admin.email });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    );
  }
}
