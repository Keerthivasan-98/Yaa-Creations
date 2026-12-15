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

  const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  const port = process.env.SMTP_PORT || '587';
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Contact form: SMTP is not configured (see .env.example).');
    return fail('Online submission is not available right now.', 503);
  }

  const gmail = /(^|\.)(gmail|googlemail)\.com$/i.test(SMTP_HOST);
  const secure = port === '465'; // 465 is encrypted from the start; any other port has to switch to TLS before signing in
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 200);
  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port: Number(port),
        secure,
        requireTLS: !secure,
        // Google shows its app passwords in groups of four; the spaces are not part of the password.
        auth: { user: SMTP_USER, pass: gmail ? SMTP_PASS.replace(/\s/g, '') : SMTP_PASS },
        // Give up within seconds when the mail server cannot be reached, so the visitor is offered email instead of a long wait.
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
      })
      .sendMail({
        from: SMTP_FROM || SMTP_USER,
        to: process.env.CONTACT_TO || 'info@yaacreations.com',
        replyTo: data.email, // replying to the enquiry writes to the visitor
        subject: oneLine(`Website enquiry: ${data.service} – ${data.company}`),
        text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCompany: ${data.company}\nService: ${data.service}\nBudget: ${data.budget || '-'}\n\n${data.message}`,
      });
  } catch (err) {
    console.error('Contact form delivery failed:', err);
    if (gmail && (err as { code?: string }).code === 'EAUTH') {
      console.error('Gmail refused the sign-in: SMTP_PASS has to be an App Password created for the SMTP_USER account, not its normal password.');
    }
    return fail('We could not send your message.', 502);
  }
  return NextResponse.json({ ok: true });
}
