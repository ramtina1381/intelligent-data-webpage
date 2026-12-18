# Intelligent Data Inc website

Multi-page marketing site for **intelligent-data.ca**.

- **Frontend:** React 19 + Vite (`src/`)
- **Backend:** Node.js serverless function on Vercel (`api/contact.js`) that emails the
  "Book a free discovery call" form through SendGrid
- **Spam protection:** Cloudflare Turnstile check (verified on the server), hidden honeypot field,
  minimum fill time, per-IP rate limit (5 per 10 minutes), server-side validation and length limits,
  CORS restricted to your own domain

## Project layout

```
api/contact.js        POST /api/contact -> SendGrid
src/config.js         Company email and city (edit these)
src/data.js           All page copy: services, industries, projects, packages, FAQ
src/components/       One component per section (Turnstile.jsx is the spam-check widget)
src/App.jsx           The pages (/, /services, /work, /pricing, /contact) and what each shows
src/router.jsx        Small built-in router; old /#section links redirect to the right page
src/styles.css        All styles
public/               favicon.svg, robots.txt, sitemap.xml
scripts/test-api.js   Local test of the API (no email sent)
.env.example          Environment variables you need to set
```

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # frontend only, http://localhost:5173 (form will not send; no spam check without a site key)
npm run build        # production build into dist/
npm run test:api     # checks validation, spam and rate-limit logic of /api/contact
```

To test the form end to end locally, including a real email, use the Vercel CLI:

```bash
npm i -g vercel
cp .env.example .env.local   # then fill in the real values
vercel dev                   # serves the site and /api/contact together
```

## 1. Set up SendGrid

1. In SendGrid, go to **Settings > API Keys > Create API Key**. Choose **Restricted Access** and
   turn on **Mail Send** only. Copy the key (it starts with `SG.`). You only see it once.
2. Verify the address the emails will come from (`CONTACT_FROM_EMAIL`):
   - **Best:** **Settings > Sender Authentication > Authenticate Your Domain** for
     `intelligent-data.ca`. SendGrid gives you CNAME records. Add them at your domain registrar
     (or in Vercel DNS if Vercel manages the domain), then click **Verify**. Your emails can then
     come from any `@intelligent-data.ca` address, and they are much less likely to land in spam.
   - **Quick start:** **Settings > Sender Authentication > Verify a Single Sender** and confirm the
     email SendGrid sends you. Use that exact address as `CONTACT_FROM_EMAIL`.

## 2. Set up Cloudflare Turnstile (spam check)

Turnstile is free and does not need your domain to be on Cloudflare.

1. Sign in at dash.cloudflare.com (a free account is fine) and open **Turnstile** in the left menu
   (under Application security on newer dashboards).
2. Click **Add widget**. Name it `intelligent-data.ca contact form`, add the hostnames
   `intelligent-data.ca` and `www.intelligent-data.ca` (add your `*.vercel.app` hostname too if you
   want the form to work on Vercel preview links), choose **Managed** mode, and create it.
3. Copy the **Site Key** into `VITE_TURNSTILE_SITE_KEY` and the **Secret Key** into
   `TURNSTILE_SECRET_KEY` in Vercel (section 3).

How it behaves:

- The site key is built into the page, so after adding or changing it you must **redeploy**.
- If the secret is missing on Vercel preview or production, the form answers "not configured yet"
  instead of sending unprotected. If the site key is missing from a production build, the form shows
  a note and the button is disabled.
- Locally, with neither key set, the check is skipped. To test it locally use Cloudflare's test keys
  in `.env.local` (listed in `.env.example`), which always pass.

## 3. Deploy on Vercel

1. Push this folder to a GitHub repository (private is fine). Do not commit any `.env` file.
   The `.gitignore` already excludes them.
2. In Vercel, click **Add New > Project** and import the repository. Vercel detects Vite
   automatically. The build command is `npm run build` and the output directory is `dist`.
3. Before deploying, open **Environment Variables** and add these for Production (and Preview if you want):

   | Name | Value |
   |---|---|
   | `SENDGRID_API_KEY` | your SendGrid API key |
   | `CONTACT_TO_EMAIL` | the inbox that should receive form submissions |
   | `CONTACT_FROM_EMAIL` | your verified SendGrid sender, e.g. `hello@intelligent-data.ca` |
   | `VITE_TURNSTILE_SITE_KEY` | the Turnstile **Site Key** |
   | `TURNSTILE_SECRET_KEY` | the Turnstile **Secret Key** |
   | `ALLOWED_ORIGINS` | optional: `https://intelligent-data.ca,https://www.intelligent-data.ca` |

4. Click **Deploy**. If you change env variables later, redeploy for them to take effect.

## 4. Add the domain

1. In the Vercel project, go to **Settings > Domains** and add `intelligent-data.ca` and
   `www.intelligent-data.ca`. Set one to redirect to the other.
2. Vercel shows the DNS records to add at your registrar. These are usually an `A` record for the apex
   domain and a `CNAME` for `www`. Alternatively, point the domain's nameservers to Vercel.
3. HTTPS is issued automatically once DNS resolves.

## 5. Test it

Open the live site, submit the form with your own email, and check `CONTACT_TO_EMAIL`. Replying to
the notification goes straight to the person who filled in the form, because the email sets reply-to.
If nothing arrives, check **Vercel > Project > Logs** for `SendGrid error`, and SendGrid's
**Activity Feed**. The usual cause is an unverified sender. If the form says the spam check failed,
look for `Turnstile rejected` in the logs: the usual cause is a hostname missing from the widget, or
keys from two different widgets.

## Before launch: placeholders to replace

- `src/config.js`: the **email** shown is `Ramtin@intelligent-data.ca`. Make sure that mailbox exists.
- **Logo:** a simple bar-chart mark in `src/components/Icons.jsx` and `public/favicon.svg`.
- **Prices and payment terms** in `src/data.js`.
- **Projects:** the second and third projects are labelled example builds. Replace them with real ones when you have them.

## Notes

- The rate limit is held in memory, so it is per serverless instance and resets on cold starts.
  That is enough for a small site. For stricter limits, add Vercel KV or Upstash Redis.
- Spam submissions (honeypot filled, or sent in under 2.5 seconds) get a normal success reply,
  but no email is sent, so bots get no signal.
