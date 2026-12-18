// Vercel serverless function: POST /api/contact
// Receives the "Book a free discovery call" form and emails it via SendGrid.
// Secrets come from environment variables only (see .env.example).
import sgMail from '@sendgrid/mail';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PACKAGES = ['Not sure yet', 'Launch', 'Insight', 'Operate', 'Maintenance', 'Growth'];
const LIMITS = { name: 100, company: 120, email: 200, message: 3000 };

// Best-effort rate limit: 5 submissions per IP per 10 minutes, per warm instance.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

// Cloudflare Turnstile: check the token the widget gave the browser.
// Without TURNSTILE_SECRET_KEY the check is skipped only in local development (no VERCEL_ENV,
// or VERCEL_ENV=development under `vercel dev`). On Vercel preview and production it is required.
const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    const env = process.env.VERCEL_ENV;
    if (!env || env === 'development') return { ok: true, skipped: true };
    console.error('Contact form: missing TURNSTILE_SECRET_KEY');
    return { ok: false, status: 500, error: 'The contact form is not configured yet.' };
  }
  if (typeof token !== 'string' || !token || token.length > 2048) {
    return { ok: false, status: 400, error: 'Please complete the spam check and try again.' };
  }
  try {
    const form = new URLSearchParams({ secret, response: token });
    if (ip && ip !== 'unknown') form.set('remoteip', ip);
    const r = await fetch(SITEVERIFY_URL, { method: 'POST', body: form, signal: AbortSignal.timeout(8000) });
    const out = await r.json();
    if (out.success) return { ok: true };
    console.warn('Turnstile rejected', out['error-codes']);
    return { ok: false, status: 403, error: 'The spam check failed. Please refresh the page and try again.' };
  } catch (err) {
    console.error('Turnstile error', err?.message);
    return { ok: false, status: 503, error: 'We could not check the form right now. Please try again in a minute.' };
  }
}

function allowedOrigins() {
  return (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function applyCors(req, res) {
  const origin = req.headers.origin;
  if (!origin) return true; // same-origin or server-to-server
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  let sameOrigin = false;
  try {
    sameOrigin = new URL(origin).host === host;
  } catch {
    return false;
  }
  if (sameOrigin || allowedOrigins().includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Max-Age', '86400');
    return true;
  }
  return false;
}

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const clean = (v) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim() : '');

export function validate(body) {
  const data = {
    name: clean(body.name),
    company: clean(body.company),
    email: clean(body.email).toLowerCase(),
    message: clean(body.message),
    package: PACKAGES.includes(body.package) ? body.package : 'Not sure yet',
  };
  const errors = [];
  if (!data.name) errors.push('Please add your name.');
  if (!EMAIL_RE.test(data.email)) errors.push('Please add a valid email address.');
  for (const [k, max] of Object.entries(LIMITS)) {
    if (data[k].length > max) errors.push(`The ${k} field is too long.`);
  }
  if (/[\r\n]/.test(data.name) || /[\r\n]/.test(data.email)) errors.push('Invalid characters in name or email.');
  return { data, errors };
}

export default async function handler(req, res) {
  const corsOk = applyCors(req, res);

  if (req.method === 'OPTIONS') return res.status(corsOk ? 204 : 403).end();
  if (!corsOk) return res.status(403).json({ error: 'Origin not allowed.' });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid request.' });
    }
  }
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'Invalid request.' });

  // Spam checks: honeypot filled, or submitted faster than a person could type.
  // Answer with success so bots get no signal, but send nothing.
  const elapsed = Number(body.elapsedMs);
  if (clean(body.website) || (Number.isFinite(elapsed) && elapsed < 2500)) {
    return res.status(200).json({ ok: true });
  }

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (rateLimited(ip)) {
    return res.status(429).json({ error: 'Too many messages. Please try again in a few minutes.' });
  }

  const { data, errors } = validate(body);
  if (errors.length) return res.status(400).json({ error: errors[0] });

  const human = await verifyTurnstile(body.turnstileToken, ip);
  if (!human.ok) return res.status(human.status).json({ error: human.error });

  const { SENDGRID_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!SENDGRID_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error('Contact form: missing SENDGRID_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL');
    return res.status(500).json({ error: 'The contact form is not configured yet.' });
  }

  sgMail.setApiKey(SENDGRID_API_KEY);

  const rows = [
    ['Name', data.name],
    ['Company', data.company || '-'],
    ['Email', data.email],
    ['Interested in', data.package],
    ['Message', data.message || '-'],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<h2 style="font-family:sans-serif">New discovery call request</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;color:#4a5d75"><b>${k}</b></td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
    )
    .join('')}</table>`;

  try {
    await sgMail.send({
      to: CONTACT_TO_EMAIL,
      from: { email: CONTACT_FROM_EMAIL, name: 'Intelligent Data website' },
      replyTo: { email: data.email, name: data.name },
      subject: `New discovery call request: ${data.name}${data.company ? ` (${data.company})` : ''}`.slice(0, 200),
      text,
      html,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('SendGrid error', err?.response?.body || err?.message);
    return res.status(502).json({ error: 'We could not send your message right now.' });
  }
}
