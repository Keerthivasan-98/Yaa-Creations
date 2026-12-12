import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { budgets, emptyEnquiry, validate, type Enquiry } from '@/lib/enquiry';

export const runtime = 'nodejs';

// In-memory rate limit: enough for a single server instance.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const fail = (error: string, status: number, extra = {}) => NextResponse.json({ error, ...extra }, { status });

export async function POST(req: Request) {
  if (limited(req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local')) return fail('Too many requests. Please try again later.', 429);

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 20_000) return fail('Request too large.', 413);
    body = JSON.parse(raw);
    if (!body || typeof body !== 'object') throw new Error();
  } catch {
    return fail('Invalid request.', 400);
  }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot

  const data = Object.fromEntries(
    Object.keys(emptyEnquiry).map((k) => [k, typeof body[k] === 'string' ? (body[k] as string).trim() : '']),
  ) as Enquiry;
  const fields = validate(data);
  if (Object.keys(fields).length) return fail('Please check the highlighted fields.', 422, { fields });
  if (data.budget && !budgets.includes(data.budget)) return fail('Invalid budget.', 422);

  const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_TO = 'info@yaacreations.com' } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Contact form: SMTP is not configured (see .env.example).');
    return fail('Online submission is not available right now.', 503);
  }

  const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 200);
  try {
    await nodemailer
      .createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === '465', auth: { user: SMTP_USER, pass: SMTP_PASS } })
      .sendMail({
        from: SMTP_FROM || SMTP_USER,
        to: CONTACT_TO,
        replyTo: data.email,
        subject: oneLine(`Website enquiry: ${data.service} – ${data.company}`),
        text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCompany: ${data.company}\nService: ${data.service}\nBudget: ${data.budget || '-'}\n\n${data.message}`,
      });
  } catch (err) {
    console.error('Contact form delivery failed:', err);
    return fail('We could not send your message.', 502);
  }
  return NextResponse.json({ ok: true });
}
