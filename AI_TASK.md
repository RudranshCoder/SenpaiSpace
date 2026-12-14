# Current Task — SenpaiSpace

## Objective
Keep SenpaiSpace a flat editorial archive of anime and reading titles: clear blocks, plain copy, one accent colour, and one short motion rule. No filler sections.

## Status
Idle. `npm run build` and `npm run lint` pass. Dev server on `127.0.0.1:5173`.

## Current State (2026-12-14)
- **Titles:** 405 — 169 anime, 50 manga, 100 manhwa, 3 manhua, 83 light novels. The footer prints `allTitles.length`.
- **Stack:** React 18, TypeScript, Vite 5, Tailwind 3.4, Framer Motion 11, React Router 6.
- **Fonts:** Ranade (display), Geist (body), IBM Plex Mono (meta).
- **Packages:** `react`, `react-dom`, `react-router-dom`, `framer-motion`, `lucide-react`, `@supabase/supabase-js`, `@radix-ui/react-toast`, `clsx`, `tailwind-merge`, `tailwindcss-animate`. Nothing else. Do not add one without asking.
- **Backend:** Supabase. Sign-in is email/password, plus a Google button on `AuthPage` that calls `signInWithOAuth({ provider: "google" })`. Saved titles live in `public.user_library` with Row-Level Security. Guests use `localStorage` keyed `gauravanime:*`.
- **Build:** `catalogue` chunk 435 kB (129 kB gzip), entry 44 kB (14.5 kB gzip). Home page loads about 251 kB of JavaScript gzip, 126 kB of it the catalogue.
- **Motion:** one rule, 150ms ease-out with no overshoot (`--motion-duration`, `--motion-ease`). The hero title fades up with `.motion-fade-up` on each slide change.

## Home Page Order
Hero spotlight, momentum ring, format strip, "The canon, ranked" (10 top-scored anime), "New additions", "Keep going" (only with saved titles), "Most read", "Genres".

- **New additions** is a text-only divided list: year, title, then type, episodes and first genre. One title per series, newest year first, from `getNewAdditions` in `src/data/catalog.ts`. `seriesKey` in `src/lib/title.ts` does the series match.
- **The ring** picks ten random titles on each load, one per series. A click or tap on a cover opens that title; a drag spins the ring and does not navigate. Under the ring, the type and year line sits above one link: the title of the cover that faces you. That link is the keyboard path; there is no second button.
- **No** poster marquee, gradient carousel, genre mega-menu, admin page or calendar. Those files are deleted.

## Routes
`/` home, `/browse` and `/search` catalogue, `/anime` `/manga` `/manhwa` `/manhua` `/novels` by format, `/genre/:genre`, `/:type/:id` details, `/library` and `/profile` (protected), `/login`, `*` not found. `/genres` redirects to `/browse`.

## Remaining
- The ring opens a cover on pointer up by hit test, because pointer capture sends the click to the ring container. Keep that path if you touch the ring.
- A real phone check is unverified. The browser was only checked at 390 px and 1440 px.
- Optional: load `synopsis` on the details page only. It is 89 kB of the 512 kB source.
- Optional: a page transition in `App.tsx`.

## Next Action
None open. Ask the user what to do next.
