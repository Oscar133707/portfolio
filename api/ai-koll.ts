/* ==========================================================================
   /api/ai-koll — receives the AI review form ("Gratis AI-genomgång") (public/ai-koll/index.html), filled
   in by clients before an AI workshop, and emails the answers to Oscar as
   plain text with replyTo = the respondent. Same Gmail setup as api/contact.ts.

   GMAIL_USER and GMAIL_APP_PASSWORD are Vercel environment variables and must
   never end up in client code or in the repo.
   ========================================================================== */
import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

const TO = 'oscarjohansson07@gmail.com'; // same recipient as api/contact.ts

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trim, drop \r and cap the length. */
const clean = (value: unknown, max = 2000): string =>
  String(value ?? '').replace(/\r/g, '').trim().slice(0, max);

/** Single-line fields end up in mail headers (subject, reply-to): no line breaks. */
const oneLine = (value: unknown, max: number): string =>
  clean(value, max).replace(/\s*\n\s*/g, ' ');

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'method_not_allowed' });
  }

  let body: unknown = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  const data = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;

  // Honeypot: only bots fill in this field. Pretend it worked.
  if (data.botcheck) return res.status(200).json({ success: true });

  const name = oneLine(data.name, 120);
  const email = oneLine(data.email, 200);
  const company = oneLine(data.company, 200);
  const text = clean(data.text, 8000);

  if (!name || !text || !EMAIL_RE.test(email)) {
    return res.status(400).json({ success: false, error: 'validation_failed' });
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error('GMAIL_USER eller GMAIL_APP_PASSWORD saknas i miljövariablerna');
    return res.status(500).json({ success: false, error: 'not_configured' });
  }

  const firstName = name.split(/\s+/)[0];

  try {
    await transporter.sendMail({
      from: `"AI-genomgång" <${process.env.GMAIL_USER}>`,
      to: TO,
      replyTo: { name, address: email },
      subject: `AI-genomgång: ${name}${company ? `, ${company}` : ''}`,
      text: `${text}\n\n--\nSkickat via oscarjohansson.eu/ai-koll. Svara på mejlet så går svaret direkt till ${firstName}.`,
    });
  } catch (error) {
    console.error('Kunde inte skicka AI-koll:', error instanceof Error ? error.message : error);
    return res.status(502).json({ success: false, error: 'send_failed' });
  }

  return res.status(200).json({ success: true });
}
