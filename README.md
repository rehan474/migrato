# Migrato Dream Jobs — Website

Production-ready marketing site for **Migrato Dream Jobs**, a Saudi-based immigration
consultancy ("Your route, our expertise.").

## Tech stack
React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · React Router · React Hook Form + Zod · lucide-react

## Getting started
```bash
npm install
npm run dev        # http://localhost:5173
npm run build       # production build -> dist/
npm run preview     # preview the production build locally
npm run lint
```

## Environment variables
Copy `.env.example` to `.env` and fill in as needed:

| Variable | Purpose |
|---|---|
| `VITE_FORMSPREE_ENDPOINT` | Your Formspree form endpoint (e.g. `https://formspree.io/f/xxxxxxxx`) — see "Connecting the lead form" below. If empty, the eligibility form uses a local mock in development and shows a config error in production. |
| `VITE_API_BASE_URL` | Optional — base URL of your own leads/CRM API, if you later move off Formspree to a custom backend. Not used while `VITE_FORMSPREE_ENDPOINT` is set. |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number (digits only, with country code) used by all WhatsApp CTAs. |
| `VITE_CONTACT_EMAIL` | Contact email shown in the footer/contact page. |
| `VITE_SITE_URL` | Canonical site URL, used for SEO meta tags and sitemap. |

Never commit a real `.env` file.

## Connecting the lead form (Formspree)
The eligibility form submits to [Formspree](https://formspree.io), which emails each
submission to your inbox — no backend needed.

1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Create a new form and set its recipient email to **info@migratoglobals.com**.
3. Formspree will give you an endpoint that looks like `https://formspree.io/f/xxxxxxxx`.
4. **First submission confirmation:** the very first real submission triggers a
   confirmation email to info@migratoglobals.com — someone needs to click the link
   in that email once before Formspree will deliver any further submissions.
5. Put that endpoint in your `.env` file:
   ```
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
   ```
6. Redeploy. Every submission now arrives by email with the visitor's name, phone,
   email, visa type, preferred country and background — and replying to that email
   goes straight back to the visitor (Formspree sets Reply-To automatically).

Formspree's free tier includes 50 submissions/month; paid tiers raise that limit and
add spam filtering. If you outgrow it, swap `VITE_FORMSPREE_ENDPOINT` for
`VITE_API_BASE_URL` and point `src/services/leadService.ts` at your own backend instead
— the form and validation code don't need to change.

## Project structure
```
src/
  assets/logos/       official logo files (do not regenerate/alter)
  components/layout/   Navbar, MobileMenu, Footer, PageContainer
  components/common/   Button, SectionHeading, Reveal, AnimatedCounter, WhatsAppButton
  components/home/     all homepage sections (also reused on inner pages)
  components/forms/    EligibilityForm + form primitives
  components/seo/      SEO + StructuredData (JSON-LD)
  data/                services.ts, destinations.ts, faq.ts, navigation.ts — edit these to update content
  hooks/               useMediaQuery, useReducedMotion, useScrollProgress
  lib/                 utils, validation (Zod schemas), whatsapp link builder
  services/            leadService.ts — form submission abstraction
  pages/               one file per route
```

## Updating content
- **Services** — edit `src/data/services.ts`.
- **Destinations** — edit `src/data/destinations.ts` (also updates the interactive map markers and the eligibility form's country dropdown).
- **FAQ** — edit `src/data/faq.ts`.
- **Nav links, stats, process steps, "Why Migrato", journey steps** — edit `src/data/navigation.ts`.

## Replacing the logo
Drop new files into `src/assets/logos/` (`migrato-logo-light-bg.png` for the navbar/light
backgrounds, `migrato-logo-dark-bg.png` for the footer/navy backgrounds) keeping the same
filenames, or update the `import logo from "..."` paths in `Navbar.tsx` and `Footer.tsx`.

## Connecting a real backend (optional, later)
See "Connecting the lead form (Formspree)" above for the setup actually in use today.
If you outgrow Formspree, `src/services/leadService.ts` can instead post to
`${VITE_API_BASE_URL}/leads` — implement a `POST /leads` endpoint accepting the
`EligibilityFormValues` shape defined in `src/lib/validation.ts`.

## WhatsApp
All WhatsApp CTAs build a `wa.me` link from `VITE_WHATSAPP_NUMBER` via
`src/lib/whatsapp.ts`. Update the number there (via env var) and the prefilled message in the
same file if needed.

## Analytics
`WhatsAppButton` and other CTAs call a `trackEvent()` helper that forwards to `window.gtag` if
present. Add your Google Analytics / Meta Pixel snippet to `index.html` and wire up
`VITE_...` env vars for any IDs — no analytics ID is hardcoded.

## SEO
Each page renders `<SEO title description path />` to set the document title, meta
description, Open Graph/Twitter tags and canonical URL. `public/robots.txt` and
`public/sitemap.xml` are included — update the sitemap if you add routes.

## Deployment

### Vercel (recommended)
Import the repo in Vercel — `vercel.json` already includes an SPA rewrite so client-side
routes like `/services` don't 404 on direct load.

### Netlify
Add a `_redirects` file with `/* /index.html 200` (or an equivalent `netlify.toml` redirect)
for the same SPA fallback behaviour.

### Cloudflare Pages
Set the build command to `npm run build`, output directory to `dist`, and add a
`_redirects` file as above (or configure Pages' SPA fallback in project settings).

## Notes
- This project was scaffolded and written in an environment without npm registry access, so
  `npm install` / `npm run build` have **not** been run or verified here. Run them locally or
  in CI before deploying, and fix any dependency-version mismatches that surface.
- Legal pages (`/privacy-policy`, `/terms`, `/cookie-policy`) are placeholders — replace with
  real legal copy before launch.
