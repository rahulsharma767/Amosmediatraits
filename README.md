# Amos Media Traits website

Next.js (App Router) · Tailwind CSS v4 · GSAP + ScrollTrigger · Motion · Lenis · Lucide.

Pages: `/` Home · `/services` · `/work` · `/about` (About & Contact, form at `/about#contact`).

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
npm run lint
```

## Environment variables
| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | recommended | canonical URLs, sitemap, Open Graph |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | optional | overrides the default `917021385507` (digits only) |
| `RESEND_API_KEY` | for the form | server-side email delivery |
| `CONTACT_TO_EMAIL` | optional | defaults to mediaamos@gmail.com |
| `CONTACT_FROM_EMAIL` | optional | sender; must be on a Resend-verified domain |

Without `RESEND_API_KEY` the form shows a clear "not connected" message and offers WhatsApp/email fallbacks pre-filled with the visitor's details.

## Content source
All copy, client logos, portfolio tiles and contact details come from the company portfolio PDF.
Edit text and data in `lib/constants.js`. Portfolio tiles live in `public/images/work`, client logos in `public/images/clients`.
The logo is vectorised from the supplied original into `lib/logoPaths.js` and `public/logo/`.

## Deploy to Vercel
1. Create an empty GitHub repo, then `git remote add origin <url> && git push -u origin main`.
2. vercel.com > Add New > Project > import the repo (framework auto-detected: Next.js).
3. Add the environment variables above, then Deploy.
4. Custom domain later: Project > Settings > Domains > add `yourdomain.com` and `www.yourdomain.com`. At your registrar add an `A` record `@ → 76.76.21.21` and a `CNAME` `www → cname.vercel-dns.com` (or use the values Vercel shows). Vercel issues HTTPS automatically; set one domain as primary so the other redirects. Finally update `NEXT_PUBLIC_SITE_URL`.
