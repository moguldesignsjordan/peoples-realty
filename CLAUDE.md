# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: start the Vite dev server (do not start/restart if the user already has one running)
- `npm run build`: typecheck (`tsc -b`) then production build via Vite; treat a failing build as a real error, not something to work around
- `npm run lint`: oxlint; run before considering any task done
- `npm run preview`: serve the `dist/` build locally

There is no test runner configured in this project.

## Architecture

One-page marketing site for The Peoples Realty (Southeast Michigan real estate), rebuilt from a WordPress/Elementor site as a Vite + React 19 + TypeScript SPA styled with Tailwind v4. Deploys to Vercel on push to main. No router: nav links are in-page anchors (`#about-us`, `#contact-us`, `#cta-section`).

- `src/App.tsx`: renders `Layout` around `Home`.
- `src/components/Layout.tsx`: header (logo, nav, Apply Now button, mobile menu), footer bar (copyright, nav) and the scroll-to-top button.
- `src/components/ui.tsx`: shared primitives: `SiteLink` (opens absolute URLs in a new tab), `Reveal` (scroll-in animation wrapper), `OutlineButton`, `CtaButton`.
- `src/pages/Home.tsx`: the homepage sections in order; each section lives in `src/components/home/`.
- `src/components/ContactForm.tsx`: posts name, email and message to `/api/contact`.
- `src/data/site.ts`: single source of truth for copy, nav, stats, contact details and the apply URL. Also imports the image assets. Edit copy here first.
- `src/hooks/useInView.ts`: one-shot IntersectionObserver used by `Reveal` and the stat count-up.
- `src/assets/`: images by kind: `logos/`, `photos/`. Imported so Vite fingerprints them.
- `api/contact.ts`: Vercel edge function that emails the form via Resend. Needs `RESEND_API_KEY` set in Vercel; do not create or read `.env` files.
- `vercel.json`: permanent redirects from the old WordPress URLs (`/about-us`, `/contact-us`, `/gallery`, `/home`).

### Styling

Tailwind v4 with the theme in `src/index.css` via `@theme`, not a `tailwind.config.js` (none exists, don't add one). Brand tokens: `brand-red` (`#b90000`), `accent-sky`, plus named text and line colors. Fonts (DM Sans, Montserrat, Poppins, Play, Urbanist) load from Google Fonts `<link>` tags in `index.html`; body text uses the system stack. Spacing is 4px per step and breakpoints are in px, with `lg` at 1025px, to match the original Elementor layout.

Mobile-first: base classes target small screens, `md:`/`lg:` layer up from there.

### Conventions already in place

- No semicolons, double quotes, no em dashes.
- Page and section components are default exports; shared pieces in `components/` and `ui.tsx` are named exports.
- The three social links have no URL yet (they were empty on the old site).
