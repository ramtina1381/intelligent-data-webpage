import { useRef, useState } from 'react';
import { company } from '../config.js';
import { packageOptions } from '../data.js';
import Turnstile from './Turnstile.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PREVIEW = import.meta.env.VITE_HASH_ROUTER === '1';
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';
// The spam check is skipped in `npm run dev` and the Claude preview when no site key is set.
// A production build without a key keeps the form closed instead of sending unprotected.
const TS_ON = Boolean(SITE_KEY) && !PREVIEW;
const TS_MISSING = !SITE_KEY && !PREVIEW && !import.meta.env.DEV;

export default function Contact({ pkg, setPkg }) {
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });
  const startedAt = useRef(Date.now());
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const tsRef = useRef(null);
  const [token, setToken] = useState('');
  const [tsFailed, setTsFailed] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      nameRef.current?.focus();
      return setStatus({ state: 'error', text: 'Please add your name.' });
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      emailRef.current?.focus();
      return setStatus({ state: 'error', text: 'Please add a valid email address.' });
    }
    if (TS_ON && !token) {
      return setStatus({ state: 'error', text: 'Please complete the spam check above the button. It usually ticks itself in a second or two.' });
    }
    setStatus({ state: 'sending', text: 'Sending…' });
    if (PREVIEW) {
      // Claude preview build: there is no server here, so show what a visitor would see.
      return setStatus({ state: 'sent', text: `Thanks, ${form.name.trim()}. (Preview only: on the live site this sends the message.)` });
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, package: pkg, elapsedMs: Date.now() - startedAt.current, turnstileToken: token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setStatus({
        state: 'sent',
        text: `Thanks, ${form.name.trim()}. Your message is on its way, and we will reply within one business day.`,
      });
      setForm({ name: '', company: '', email: '', message: '', website: '' });
    } catch (err) {
      setStatus({
        state: 'error',
        text: `${err.message} You can also email us directly at ${company.email}.`,
      });
    } finally {
      // Each Turnstile token works once, so get a fresh one for the next try.
      tsRef.current?.reset();
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div>
          <h1 className="h2">Book a free discovery call</h1>
          <p className="lead">
            Tell us a little about your business. We will reply within one business day to set up a 30‑minute call, with
            no obligation.
          </p>
          <div className="cinfo">
            <div><span>Email</span><a href={`mailto:${company.email}`}>{company.email}</a></div>
            <div><span>Based in</span>{company.city}</div>
          </div>
        </div>
        <form onSubmit={onSubmit} noValidate>
          <div className="two">
            <label>Name<input ref={nameRef} name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={set('name')} /></label>
            <label>Company<input name="company" autoComplete="organization" maxLength={120} value={form.company} onChange={set('company')} /></label>
          </div>
          <div className="two">
            <label>Email<input ref={emailRef} name="email" type="email" autoComplete="email" required maxLength={200} value={form.email} onChange={set('email')} /></label>
            <label>Interested in
              <select name="package" value={pkg} onChange={(e) => setPkg(e.target.value)}>
                {packageOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          </div>
          <label>What would you like to improve?
            <textarea name="message" maxLength={3000} value={form.message} onChange={set('message')}
              placeholder="For example: customers can't book online, and we track sales in three different spreadsheets." />
          </label>
          {/* Honeypot: hidden from people, bots tend to fill it */}
          <div className="hp" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
          </div>
          {TS_ON && (
            <Turnstile ref={tsRef} siteKey={SITE_KEY} onToken={setToken} onError={() => setTsFailed(true)} />
          )}
          {TS_ON && tsFailed && !token && (
            <p className="tsnote">The spam check could not load. Check your connection or ad blocker and refresh the page, or email us at {company.email}.</p>
          )}
          {TS_MISSING && (
            <p className="tsnote">The form is not switched on yet. Please email us at {company.email}.</p>
          )}
          <button className="btn pri" type="submit" disabled={status.state === 'sending' || TS_MISSING}>
            {status.state === 'sending' ? 'Sending…' : 'Request my call'}
          </button>
          <div id="ok" role="status" className={status.text ? `show ${status.state}` : ''}>{status.text}</div>
        </form>
      </div>
    </section>
  );
}
