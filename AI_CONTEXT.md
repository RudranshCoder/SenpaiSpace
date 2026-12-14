# Project Context — SenpaiSpace

## Project Purpose
SenpaiSpace (folder `SenpaiSpace`, package `anime-hub`) is a client-side anime and manga archive. It holds 405 titles: 169 anime, 50 manga, 100 manhwa, 3 manhua and 83 light novels. Features: catalogue browsing, search, filters, title pages, a local-first library, and Supabase accounts with Google sign-in.

## Technology Stack
| Layer | Technology |
|-------|------------|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3.4, CSS variables, dark theme only |
| Animation | Framer Motion 11 |
| Routing | React Router DOM 6 |
| UI primitives | `@radix-ui/react-toast` (the only Radix package) |
| Icons | lucide-react |
| Class utils | clsx + tailwind-merge |
| Backend | Supabase (auth and the `user_library` table) |
| Linting | ESLint 9 + typescript-eslint |

## Programming Languages
- TypeScript, strict mode
- TSX
- CSS (Tailwind layers and custom properties)

## Package Manager
npm (`package-lock.json`)

## Dependencies
**Runtime:** `react`, `react-dom`, `react-router-dom`, `framer-motion`, `lucide-react`, `@supabase/supabase-js`, `@radix-ui/react-toast`, `clsx`, `tailwind-merge`, `tailwindcss-animate`.

Removed and not to be re-added without a reason: `axios`, `@tanstack/react-query`, `class-variance-authority`, and the Radix dialog, dropdown-menu, select, tabs, label, separator, avatar, progress and slot packages.

**Dev:** `typescript` 5.6, `vite` 5.4, `@vitejs/plugin-react`, `tailwindcss` 3.4, `postcss`, `autoprefixer`, `eslint` 9 and its plugins.

## Frontend Architecture
- Single-page app with React Router 6; every page is loaded with `React.lazy`
- Components:
  - Layout: `Navbar` (search, mobile drawer, account menu), `Footer`
  - Anime: `HeroSection` (rotating featured banner), `MomentumRing` (3D ring of covers), `AnimeSpotlightCard` (poster card)
  - Common: `PosterImage`, `SectionHeader`, `StatBlock`, `StatusBadge`, `LibraryActions`, `GenreChips`, `TypeTabs`, `SkeletonGrid`, `EmptyState`
  - Auth: `ProtectedRoute`
- State: React state plus three contexts, `AuthContext`, `LibraryContext`, `ToastContext`
- Data: static TypeScript in `src/data/`. `catalog.ts` merges anime and reading titles into `allTitles`.

## Data
- `src/data/anime.ts` + `src/data/expandedAnime.ts`: 169 anime
- `src/data/reading.ts`: 236 reading titles
- `src/data/catalog.ts`: `animeCatalog`, `allTitles` (405) and the query helpers
- `src/types/index.ts`: every type, including `Anime`, the raw record shape that `src/data/anime.ts` uses, and `Title`, the merged shape.
- Posters come from the MyAnimeList and AniList image CDNs. `PosterImage` tries the sources in order and then shows a placeholder.

## Build Output
- `vite.config.ts` splits react, motion, icons, radix, supabase and the catalogue data
- `catalogue` chunk: 435 kB raw, 129 kB gzip. Entry `index` chunk: 44 kB raw, 14 kB gzip
- Home page loads about 251 kB of JavaScript gzip, 126 kB of which is the catalogue

## Backend
Supabase provides email/password and Google sign-in, and stores each user's saved titles. Guests use `localStorage`; after sign-in the guest library merges into the user's cloud library. The catalogue itself is never fetched at runtime.

## Database
`public.user_library` holds favourites, status, ratings and progress per user, with Row-Level Security so a user reads only their own rows. A user-scoped `localStorage` cache gives a fast start and covers a failed sync.

## Authentication
- `AuthProvider` (`src/contexts/AuthContext.tsx`): `user`, `session`, `isLoading`, `signOut`
- `AuthPage`: email/password, sign-up, and Google through `supabase.auth.signInWithOAuth({ provider: "google" })`
- Supabase client: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, null when unset, with no hard-coded keys
- `/library` and `/profile` sit behind `ProtectedRoute`

## Important APIs
- No runtime data API. The catalogue is bundled.
- Supabase JS for auth and saved titles.
- The source data was built from the Jikan API (https://jikan.moe) but the app does not call it.

## Important Conventions
- Path alias `@/` maps to `src/`
- Use `cn()` from `@/lib/utils` for class merging
- Colours are HSL variables in `src/index.css`; no hex values in components
- Fonts: Ranade (display), Geist (body), IBM Plex Mono (meta)
- Role classes: `.type-hero`, `.type-page`, `.type-section`, `.type-meta`
- Body copy is 16px at 1.6 line height
- Radius `0.375rem`, one shadow token
- Motion: one rule, 150ms ease-out with no overshoot (`--motion-duration`, `--motion-ease`). Links, buttons and tabs use it by default. `.motion-fade-up` plays it on mount; the hero title uses it.
- Strict TypeScript; shared types in `src/types/index.ts`
- Mobile-first; most layout changes happen at `sm:` and `lg:`

## Major Architectural Decisions
1. **Static catalogue over an API** — 405 titles bundled, no runtime data dependency
2. **Client-side filtering** — all titles in memory, instant filter and sort
3. **One card style** — a flat poster with one meta line. There is no boxed variant.
4. **One 3D element** — the momentum ring is the only 3D block on the site
5. **Context API for state** — Library, Auth and Toast
6. **Dark theme only** — no light theme toggle
7. **Route-level code splitting** — `React.lazy` plus `manualChunks`
8. **Docs match the tree** — before a doc names a file, the file must exist
