# Gaming Station — Deployment & Security Checklist

Everything client-facing lives in `src/config/siteConfig.ts`. Update numbers,
pricing, games or the Maps link there and the whole site follows.

## 1. Before you deploy

- [ ] Set the production origin in `.env` (or the host's env settings):
      `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (no trailing slash).
      This drives canonical URLs, Open Graph and the JSON-LD `@id`s.
- [ ] Replace `siteConfig.location.mapsQuery` / add the exact
      `maps.app.goo.gl` link from the Instagram bio as
      `siteConfig.location.directionsUrl` once you have it.
- [ ] Add real, consented customer reviews to `siteConfig.testimonials`
      (`{ quote, author, detail }`). While it is empty the gallery shows
      neutral "what to expect" cards instead of invented quotes.
- [ ] Confirm the `₹49/hour` headline rate and the two phone numbers.
- [ ] Replace `public/og-image.png` if you want a photo-based share card
      (1200×630). The current one is a generated brand card.

## 2. Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repo. Framework is detected
   as Next.js; leave build settings at their defaults.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL`.
4. Deploy. `vercel.json` and `next.config.ts` both ship the security headers,
   so no dashboard configuration is needed.
5. Add the custom domain under **Settings → Domains**, then point DNS:
   - apex `A` → `76.76.21.21`
   - `www` `CNAME` → `cname.vercel-dns.com`
6. SSL is issued automatically (Let's Encrypt) and renewed by Vercel. Verify
   `https://your-domain.com` loads with the padlock and that
   `http://` redirects to `https://`.

## 3. Verify the headers after deploy

```bash
curl -sI https://your-domain.com | grep -Ei \
  'strict-transport|content-security|x-frame|x-content-type|referrer-policy|permissions-policy'
```

Expected:

| Header | Value |
| --- | --- |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `Content-Security-Policy` | see `next.config.ts` (`frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`) |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` |

Then run the site through <https://securityheaders.com> and
<https://pagespeed.web.dev>. Target A/A+ headers and 90+ mobile performance.

## 4. Hosting notes

- **Vercel** — uses `vercel.json` + `next.config.ts` (nothing to do).
- **Netlify / Cloudflare Pages** — `public/_headers` is copied to the build
  output and applies the same policy set.
- **Static preview inside the Ideavo sandbox** — the dev server runs on port
  4000 and is embedded in a cross-origin iframe. Security headers are relaxed
  in development, and `X-Frame-Options` / `frame-ancestors` are only enforced
  in production builds. If you must embed a production build in a preview
  frame, build with `DISABLE_FRAME_GUARD=1` to drop `X-Frame-Options`.

## 5. Hardening already in place

- Booking form: Zod schema, length caps, tag/control-character stripping,
  Indian mobile regex, past-date rejection, off-screen honeypot, 15-second
  client cooldown, no PII in storage.
- WhatsApp: single allowlisted module (`src/utils/whatsapp.ts`) — only the two
  verified numbers, all messages URL-encoded and length-capped, links opened
  with `noopener,noreferrer`.
- No `dangerouslySetInnerHTML`, no `innerHTML`, no external CDN CSS/JS beyond
  Google Fonts (self-hosted by `next/font`) and the platform script.
- The only server endpoints are Better Auth's own (`/api/auth/*`) and the admin
  server actions, all session-gated. No secrets are exposed to the client
  bundle: every key is server-only and read from `process.env`.

## 6. Admin panel (owner only)

The owner panel lives at **`/admin`** and is not linked from anywhere on the
public site. It is excluded in `robots.txt` and served with `noindex`.

**First-time setup**

1. Set in `.env` (already done in the sandbox):
   ```
   DATABASE_URL=...        # Neon Postgres
   BETTER_AUTH_SECRET=...  # openssl rand -base64 32
   ADMIN_EMAIL=owner@yourdomain.com
   ADMIN_PASSWORD=...      # min 8 characters
   ADMIN_NAME=Owner Name
   ```
2. Create the tables: `bun run db:generate && bun run db:migrate`
3. Create the owner account: `SEED_ADMIN=1 bun run db:seed`
4. Open `/admin/login` and sign in with those credentials.

**How access is locked down**

- Public sign-up is disabled (`disableSignUp`); only `SEED_ADMIN=1` opens it,
  and that flag is set only for the seed process.
- Every admin page and server action re-checks the session and compares the
  email to `ADMIN_EMAIL`. A different account, even if one existed, is treated
  as signed out.
- Sessions are HttpOnly cookies managed by Better Auth; nothing is stored in
  `localStorage`.

**Using the timer**

- Fill in game, setup, players, duration and rate → **Start timer**.
- The card counts down live; when it hits zero it turns amber and keeps
  billing overtime at the same hourly rate.
- **End & bill** charges actual elapsed time, rounded up to the next minute.
- The trash button discards a session started by mistake (no bill).
- "Completed today" and the daily total reset at midnight IST.

**Password reset by email**

`/admin/login` has a **Forgot password?** link that emails a single-use reset
link to `ADMIN_EMAIL` only.

- Links expire after **30 minutes** and work once.
- A successful reset signs the owner out of every device.
- Unknown addresses get the same "check your inbox" reply, so the form never
  reveals whether an account exists.
- Better Auth rate-limits reset requests to 3 per minute per IP.

Delivery uses Resend and needs two environment variables:

```
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=Gaming Station <no-reply@yourdomain.com>
```

`RESEND_FROM_EMAIL` **must be on a domain verified in Resend**. Gmail, Outlook
and other free mail domains cannot be verified, so Resend will reject them.
Verify your domain at <https://resend.com/domains>, then use an address on it.

If Resend rejects a message, the reset link is written to the server log
(`[email] Resend rejected ... Reset link (server log only): ...`) so the owner
is never locked out. Vercel → **Deployments → Functions → Logs** shows it.

**Deploying the admin to production**

Add `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
(= your production URL), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`,
`RESEND_API_KEY` and `RESEND_FROM_EMAIL` to Vercel's environment variables,
then run `db:migrate` and the seed once against the production database.
`ADMIN_EMAIL` must be a real inbox the owner can open — it is the only address
that can receive reset links.

## 7. Handover checklist (custom .com)

Do these in order before the domain goes live.

**Accounts and credentials**

- [ ] `ADMIN_EMAIL` changed from the placeholder `admin@gamingstation.local`
      to the owner's real inbox. Re-run `SEED_ADMIN=1 bun run db:seed` after
      changing it, or sign in and change the email in the database.
- [ ] `ADMIN_PASSWORD` set to something strong and unique; stored in a password
      manager, not in a chat or a notes app.
- [ ] `BETTER_AUTH_SECRET` regenerated for production
      (`openssl rand -base64 32`) — do not reuse the sandbox value.
- [ ] `RESEND_FROM_EMAIL` moved to an address on the verified `.com` domain.
- [ ] A test reset email sent end to end and received in the owner's inbox.

**Domain and hosting**

- [ ] `NEXT_PUBLIC_SITE_URL` and `BETTER_AUTH_URL` set to `https://your-domain.com`.
- [ ] Custom domain added in Vercel, DNS pointed, SSL issued.
- [ ] `http://` and `www` both redirect to the canonical `https://` origin.
- [ ] Headers re-checked on the live domain (section 3).
- [ ] `robots.txt` allows indexing and lists the sitemap.
- [ ] `/admin` and `/admin/login` still return `noindex` and are absent from
      the sitemap.

**Content**

- [ ] Real customer reviews added to `siteConfig.testimonials` (consented).
- [ ] `₹49/hour` rate, both phone numbers and the Instagram handle confirmed.
- [ ] `maps.app.goo.gl` short link set as `siteConfig.location.directionsUrl`.
- [ ] `public/og-image.png` replaced with a real photo card if desired.
- [ ] GTA 6 pre-booking wording checked against the actual release plan.

**Operations**

- [ ] Neon database on a paid/branch-protected plan with automatic backups.
- [ ] Vercel project owner transferred to the client's account, or the client
      added as a member, so they control billing and DNS.
- [ ] Uptime check on `/` and a reminder to review `Completed today` daily.
- [ ] Owner walked through: sign in, start/end a session, change password,
      forgot password.

## 8. Optional next steps

- **Nonce-based CSP**: replace `'unsafe-inline'` in `script-src` with a
  per-request nonce via middleware once you add any inline script.
- **Server-side rate limiting**: if you add an API route later, cap at
  5 requests/minute per IP and verify a Turnstile/reCAPTCHA token.
- **Google Business Profile**: link the same site URL so the Maps listing and
  the website reinforce each other for local search.
