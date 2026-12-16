// Local smoke test for api/contact.js without calling SendGrid.
// Run: npm run test:api
import handler from '../api/contact.js';

function call({ method = 'POST', body = {}, headers = {} } = {}) {
  return new Promise((resolve) => {
    const out = { status: 200, headers: {}, body: null };
    const res = {
      setHeader: (k, v) => (out.headers[k] = v),
      status(c) { out.status = c; return res; },
      json(b) { out.body = b; resolve(out); return res; },
      end() { resolve(out); return res; },
    };
    handler({ method, body, headers: { host: 'intelligent-data.ca', 'x-forwarded-for': headers.ip || '1.1.1.1', ...headers }, socket: {} }, res);
  });
}

const good = { name: 'Test Person', email: 'test@example.com', message: 'Hello', package: 'Launch', elapsedMs: 9000 };
const cases = [
  ['GET rejected', { method: 'GET' }, 405],
  ['OPTIONS same-origin', { method: 'OPTIONS', headers: { origin: 'https://intelligent-data.ca' } }, 204],
  ['Foreign origin blocked', { headers: { origin: 'https://evil.example' }, body: good }, 403],
  ['Missing name', { body: { ...good, name: '' } }, 400],
  ['Bad email', { body: { ...good, email: 'nope' } }, 400],
  ['Too long', { body: { ...good, message: 'x'.repeat(3001) } }, 400],
  ['Honeypot silently accepted', { body: { ...good, website: 'spam.com' } }, 200],
  ['Too fast silently accepted', { body: { ...good, elapsedMs: 100 } }, 200],
  ['Valid but env not set', { body: good, headers: { ip: '2.2.2.2' } }, 500],
];
let fail = 0;
for (const [name, opts, want] of cases) {
  const r = await call(opts);
  const ok = r.status === want;
  if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${r.status}${r.body?.error ? ` (${r.body.error})` : ''}`);
}
for (let i = 0; i < 6; i++) await call({ body: good, headers: { ip: '3.3.3.3' } });
const rl = await call({ body: good, headers: { ip: '3.3.3.3' } });
console.log(`${rl.status === 429 ? 'PASS' : 'FAIL'}  Rate limit: ${rl.status}`);
if (rl.status !== 429) fail++;
process.exit(fail ? 1 : 0);
