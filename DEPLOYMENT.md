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
- No API routes, no database, no secrets in the client bundle.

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

**Deploying the admin to production**

Add `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
(= your production URL), `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `ADMIN_NAME` to
Vercel's environment variables, then run `db:migrate` and the seed once
against the production database.

## 7. Optional next steps

- **Nonce-based CSP**: replace `'unsafe-inline'` in `script-src` with a
  per-request nonce via middleware once you add any inline script.
- **Server-side rate limiting**: if you add an API route later, cap at
  5 requests/minute per IP and verify a Turnstile/reCAPTCHA token.
- **Google Business Profile**: link the same site URL so the Maps listing and
  the website reinforce each other for local search.
