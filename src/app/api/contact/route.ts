import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? '').split(',').filter(Boolean);

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin');
  if (ALLOWED_ORIGINS.length > 0 && (!origin || !ALLOWED_ORIGINS.includes(origin))) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  if (body.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? '').slice(0, 120);
  const email = String(body.email ?? '').slice(0, 200);
  const message = String(body.message ?? '').slice(0, 2000);

  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !message) {
    return NextResponse.json({ error: 'Validation failed' }, { status: 422 });
  }

  // TODO: send via Resend/Postmark and store lead in CRM.
  return NextResponse.json({ ok: true });
}
