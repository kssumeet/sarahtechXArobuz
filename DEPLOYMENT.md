# Deployment and automation

Stack: Next.js 16 (App Router, server actions, Partial Prerendering). It needs a **Node.js runtime**.
It can't be a static export, because the contact form runs on the server.

## 1. Vercel (staging, now)

1. Vercel → **Add New → Project** → import `kssumeet/sarahtechXArobuz`.
   The framework is detected as Next.js. Leave the root directory as `/` and keep the default build settings.
2. Add the environment variables from section 2 (Settings → Environment Variables). Then redeploy.
3. Every push to `main` deploys to production. Every branch or PR gets its own preview URL.

GitHub Actions (`.github/workflows/ci.yml`) runs on every push and PR:
- typecheck;
- lint;
- build;
- a route sweep: every sitemap URL must return 200, and old WordPress URLs must redirect to a live page.

To block bad deploys, enable *Settings → Git → "Wait for checks"* in Vercel, or require the CI check through branch protection.

**Indexing stays off.** `NEXT_PUBLIC_ALLOW_INDEXING` is unset, so `robots.txt` disallows everything and every page has `noindex`. This keeps the staging copy out of Google.

## 2. Environment variables

| Variable | Needed for | Example |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical URLs. Leave empty on Vercel; the production URL is used automatically | `https://sarahtech.com` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp chat button (floating, footer, contact). Empty hides it | `+1 555 123 4567` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `1` only at launch on the final domain | `0` |
| `RESEND_API_KEY` | team alert + auto-reply | `re_…` |
| `LEAD_FROM_EMAIL` | sender, must be on a domain verified in Resend | `Sarahtech <hello@sarahtech.com>` |
| `LEAD_NOTIFY_TO` | who gets lead alerts (comma-separated) | `sales@sarahtech.com,owner@…` |
| `LEAD_REPLY_TO` | optional: where the lead's replies go | `sales@sarahtech.com` |
| `LEAD_AUTOREPLY` | `0` switches off the auto-reply | `1` |
| `SHEETS_WEBHOOK_URL` | Google Sheet log | `https://script.google.com/macros/s/…/exec` |
| `SHEETS_WEBHOOK_SECRET` | must match the script's `SECRET` | long random string |
| `CONTACT_WEBHOOK_URL` / `_SECRET` | optional: any other CRM, Zapier, Make or Slack webhook | |

`NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.

## 3. Lead automation: how it works

Both the `/contact` form and the `/free-audit` form go through `src/lib/leads.ts`:

1. **Team alert email** (Resend). It has every field, and you can reply to the lead straight from it.
2. **Google Sheet row**, through the Apps Script in `automation/google-sheets-lead-logger.gs`. Each row is tagged `website-contact` or `website-free-audit`, with a `status` column for follow-up.
3. **Optional webhook** to any other tool.
4. **Auto-reply to the visitor** ("here's what happens next"). It is sent only once the team has the lead.

Channels 1–3 run in parallel, and the visitor sees "sent" if **at least one** of them succeeds. If they all fail, the visitor gets an error and nothing is lost silently. If none are configured, the form clearly says it isn't connected.

The form also has a honeypot, a minimum fill time, validation and a rate limit of 5 per IP per 10 minutes. The rate limit is per server instance.

### Resend setup (about 10 min)
1. Create an account at resend.com, then go to **Domains → Add domain** with your sending domain.
2. Add the DNS records it shows (SPF/DKIM) at your DNS host (Hostinger DNS works).
3. Once the domain is verified, go to **API Keys → Create**, and put the key in `RESEND_API_KEY`.

Until a domain is verified, Resend only sends from `onboarding@resend.dev`, and only to your own account email. That's fine for a quick test.

### Google Sheet setup (about 5 min)
1. Create a Google Sheet, then open **Extensions → Apps Script**. Paste `automation/google-sheets-lead-logger.gs` and save.
2. Under **Project Settings → Script properties**, add `SECRET` with a long random value.
3. **Deploy → New deployment → Web app**, with *Execute as: Me* and *Who has access: Anyone*. Authorise it.
4. Put the `/exec` URL in `SHEETS_WEBHOOK_URL` and the same secret in `SHEETS_WEBHOOK_SECRET`.

If you edit the script later, use **Deploy → Manage deployments → Edit → New version**, so the URL stays the same.

### Test after deploy
Submit the form on `/contact`. You should get the alert email, a new row in the sheet, and the auto-reply in the test inbox. If any of them is missing, check Vercel → Project → **Logs** and filter for `[contact]`.

## 4. Hostinger (later)

You need a Hostinger plan with **Node.js app hosting**, which is available on Business and Cloud web hosting and on VPS. Shared "Single/Premium" PHP hosting can't run this site.

- **Node.js Web App** (hPanel → Websites → Add → Node.js app): connect the same GitHub repo. Build command `npm run build`, start command `npm start`, Node 20+. Add the same environment variables.
- **VPS:** `npm ci && npm run build`, run `npm start` under PM2, with Nginx in front on port 3000.

At the domain switch:
1. set `NEXT_PUBLIC_SITE_URL` to the real domain and `NEXT_PUBLIC_ALLOW_INDEXING=1`, then rebuild;
2. submit `/sitemap.xml` in Google Search Console.

The old arobuz.com WordPress URLs already 301 to their new paths (`next.config.ts`).

The rate limiter is in-memory. Under PM2 cluster mode, or on several Vercel instances, the limit applies per instance. Move it to Upstash Redis if spam becomes a problem.
