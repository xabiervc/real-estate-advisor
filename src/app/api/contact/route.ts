import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '../../../lib/validation';

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? '').split(',').filter(Boolean);
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_HITS;
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin');
  if (ALLOWED_ORIGINS.length > 0 && (!origin || !ALLOWED_ORIGINS.includes(origin))) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (limited(ip)) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });

  const raw = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: 'Validation failed' }, { status: 422 });
  if (parsed.data.honeypot) return NextResponse.json({ ok: true });

  // TODO: verify Turnstile token, send email (Resend/Postmark) and store lead in CRM.
  return NextResponse.json({ ok: true });
}
