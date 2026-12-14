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

## Build for your hosting
```bash
npm run build
```
This creates an **`out/`** folder containing a plain static website.
Upload everything *inside* `out/` to your hosting's root folder (`public_html` / `www`).
`npm start` previews the built `out/` folder locally.

**Vercel / Netlify:** import the project and deploy; no settings needed.
(If you later need server features on Vercel, remove `output: "export"` from `next.config.ts`.)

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

`robots.txt`, `sitemap.xml` and `manifest.webmanifest` are generated from
`app/robots.ts`, `app/sitemap.ts` and `app/manifest.ts`.

## Contact form (one-time setup)
The form uses **FormSubmit** — no server or API keys needed.
1. Deploy the site, then send one test inquiry from the live site.
2. FormSubmit emails **zhockz@gmail.com** an activation link — click it.
3. Every inquiry is then emailed to zhockz@gmail.com, and the sender gets an automatic thank-you email.

The form only sends from the live domain; on `localhost` or a file preview it shows a "Preview mode" note.
To change the receiving address, edit `formEmail` in `lib/site.ts` (the new address needs activating once).

## Project structure
```
app/            layout (fonts + SEO), page, global styles, robots/sitemap/manifest
components/     page sections (Nav, Hero, Marquee, Services, Process, Why, Contact, Footer)
                + ClientEffects (scroll reveals, counters, owl eyes, card spotlight)
lib/            site settings and logo geometry
public/assets/  icons and social preview image
```
