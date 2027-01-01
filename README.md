# Creative Owl — Next.js website

The Creative Owl one-page website (black & red theme) rebuilt in **Next.js 16 + React 19 + TypeScript**.
Same design, animations, contact form and SEO as the static version in `03-Website`.

## Requirements
- Node.js **20.9 or newer** (`node -v` to check) — https://nodejs.org

## Run it on your computer
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy
The site runs on **Vercel** (it needs Vercel's servers for the contact form's `/api/contact` route).
Push to the GitHub repository linked to the Vercel project and Vercel builds and publishes it automatically.

## Where to change things
| What | File |
|---|---|
| Site name, domain, emails, phone placeholder, auto-reply text | `lib/site.ts` |
| SEO title, description, social preview tags | `app/layout.tsx` |
| Google business details (structured data) | `app/page.tsx` |
| Hero text and stats | `components/Hero.tsx` |
| Services text and tags | `components/Services.tsx` |
| Animated service visuals | `components/ServiceVisuals.tsx` |
| Process steps | `components/Process.tsx` |
| "Why us" cards and counters | `components/Why.tsx` |
| Contact form | `components/Contact.tsx` |
| Colours, spacing, animations | `app/globals.css` (colour variables at the top) |
| Logo shapes | `lib/logo.ts` / `components/Logo.tsx` |
| Icons and social preview image | `public/assets/` |
| Portfolio page (`/portfolio`, not in the menu) | `app/portfolio/page.tsx`, styles in `app/portfolio/portfolio.css` |
| Portfolio photos, films and services | `lib/work.json` (pictures in `public/work/`) |

`robots.txt`, `sitemap.xml` and `manifest.webmanifest` are generated from
`app/robots.ts`, `app/sitemap.ts` and `app/manifest.ts`.

## Contact form (one-time setup)
The form sends in the background to `app/api/contact/route.ts`, which uses **Resend** (resend.com) to send:
1. the inquiry to **zhockz@gmail.com** (Reply-To is the customer, so you can just hit Reply), and
2. a branded thank-you email to the customer from **info@creative-owl.com**.
The visitor stays on the page and sees a thank-you popup.

Setup:
1. Create a free account at https://resend.com.
2. **Domains → Add domain → `creative-owl.com`.** Resend shows a few DNS records (DKIM, SPF, MX on a `send` subdomain).
   Add them in Hostinger → DNS. They don't touch your existing email or website records. Wait for "Verified".
3. **API Keys → Create API key** (Sending access). Copy it.
4. In **Vercel → creativeowljs → Settings → Environment Variables** add `RESEND_API_KEY` with that key
   (Production and Preview), then **redeploy**.
5. Send a test from the live site.

Optional variables: `CONTACT_TO` (where inquiries go) and `CONTACT_FROM` (sender) — see `.env.example`.
For local testing, copy `.env.example` to `.env.local` and fill in the key. Never commit real keys.

## Project structure
```
app/            layout (fonts + SEO), page, global styles, robots/sitemap/manifest
components/     page sections (Nav, Hero, Marquee, Services, Process, Why, Contact, Footer)
                + ClientEffects (scroll reveals, counters, owl eyes, card spotlight)
lib/            site settings and logo geometry
public/assets/  icons and social preview image
```
