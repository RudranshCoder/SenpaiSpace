# AI Agent Instructions — SenpaiSpace (package `anime-hub`)

This file gives permanent instructions for AI coding agents working on this project.

## Mandatory Startup Sequence

When you start work on this project, you MUST:

1. **Read AGENTS.md** (this file) — the workflow and the rules
2. **Read AI_CONTEXT.md** — stable project knowledge
3. **Read AI_TASK.md** — the current task state
4. **Read AI_CHANGELOG.md** (latest entries) — recent changes
5. **Read README.md** when the task touches routes, data or build output

## Core Rules

### Repository Interaction
- **Never scan the whole repository for no reason**
- **Inspect only the files the task needs**
- Use `glob`/`code_search` with narrow patterns
- Do not read files "just in case"

### Code Changes
- **Keep the current architecture and working behaviour**
- **Prefer a small edit over a rewrite**
- Follow the existing naming and patterns
- Use the existing helpers, for example `cn()` from `@/lib/utils`
- Match the TypeScript, React and Tailwind style of the project
- **Do not add a dependency without asking.**
- **Use colour tokens only.** Do not put hex values in components. Tokens live in `src/index.css` and `tailwind.config.ts`.
- Write copy in plain words. No filler lines.

### Docs Must Match the Tree
- If you change the tree, the docs change in the same pass.
- Before you name a file in a doc, check that the file exists.
- Title counts, component names and dependency lists in `AGENTS.md`, `AI_CONTEXT.md` and `README.md` must match the code.
- Do not update these files for a trivial edit.

### Memory Maintenance
- Record decisions, edited files and failed attempts in `AI_CHANGELOG.md`
- Update `AI_TASK.md` when the task state changes
- Update `AI_CONTEXT.md` when stable knowledge changes

### Context Exhaustion Handoff
When you approach your context limit:
1. **Save the work** (commit or stage it)
2. **Check the project is consistent** (the build passes)
3. **Update `AI_TASK.md`** with the exact state and the exact next action
4. **Update `AI_CHANGELOG.md`** with the changes and the decisions
5. **List every changed file**
6. **Record open errors** in `AI_TASK.md`

## Project-Specific Conventions

### File Structure
```
src/
├── components/
│   ├── anime/       # HeroSection, MomentumRing, AnimeSpotlightCard
│   ├── auth/        # ProtectedRoute
│   ├── common/      # PosterImage, SectionHeader, StatBlock, StatusBadge,
│   │                # LibraryActions, GenreChips, TypeTabs, SkeletonGrid, EmptyState
│   └── layout/      # Navbar, Footer
├── contexts/        # AuthContext, LibraryContext, ToastContext, auth-context
├── data/            # anime.ts, expandedAnime.ts, reading.ts, catalog.ts
├── hooks/           # useAuth.ts
├── lib/             # supabase.ts, title.ts, utils.ts
├── pages/           # HomePage, CatalogPage, DetailsPage, LibraryPage,
│                    # ProfilePage, AuthPage, NotFoundPage
├── types/           # index.ts — Title, TitleType, LibraryEntry and the rest
├── App.tsx          # routes, lazy pages, providers
├── main.tsx         # entry point
└── index.css        # Tailwind layers and design tokens
```

All types live in `src/types/index.ts`, including `Anime`, the raw record that `src/data/anime.ts` uses. Do not add types under `src/data/`.

### Key Technologies
- React 18 + TypeScript + Vite 5
- Tailwind CSS 3.4 with CSS variables, dark theme only (`.dark` on `<html>`)
- Framer Motion 11
- React Router 6
- `@radix-ui/react-toast` (the only Radix package left)
- lucide-react for icons
- clsx + tailwind-merge (`cn()`)
- Supabase (`@supabase/supabase-js`) for accounts and saved titles

### Routes
`/` home, `/browse` and `/search` catalogue, `/anime` `/manga` `/manhwa` `/manhua` `/novels` catalogue by format, `/genre/:genre`, `/:type/:id` details, `/library` and `/profile` (protected), `/login`, `*` not found. `/genres` redirects to `/browse`.

### Data Flow
- `src/data/anime.ts` and `src/data/expandedAnime.ts` hold 169 anime
- `src/data/reading.ts` holds 236 reading titles (manga, manhwa, manhua, light novels)
- `src/data/catalog.ts` merges them into `allTitles` (405 titles) and exports `getTopRated`, `getPopular`, `getNewAdditions`, `getTitlesByType`
- The catalogue is bundled, not fetched. `vite.config.ts` puts the data in its own `catalogue` chunk (435 kB, 129 kB gzip). The app code is 44 kB. Do not import the catalogue into a shared shell component unless the screen really needs it.
- Catalogue filter, search and sort state live in the URL and are read by `CatalogPage`
- Accounts and saved titles go to Supabase. Guests use `localStorage`. The keys stay `gauravanime:*` on purpose, so existing libraries are not lost.

### Styling
- `@` maps to `src/` (see `vite.config.ts`)
- Colour tokens are HSL variables in `src/index.css`; `tailwind.config.ts` maps them to Tailwind colours
- Fonts: Ranade for display, Geist for body, IBM Plex Mono for meta
- Role classes: `.type-hero`, `.type-page`, `.type-section`, `.type-meta`
- One corner size (`0.375rem`), one shadow (`--shadow-soft`)
- One motion rule: 150ms, ease-out, no overshoot (`--motion-duration`, `--motion-ease`). Links, buttons and tabs use it by default. `.motion-fade-up` plays it on mount, which is how the hero title fades up when the slide changes.
- Breakpoints are the Tailwind defaults. Most layout work happens at `sm:` and `lg:`.

## Quality Gates
Before you call the work complete:
- `npm run build` succeeds
- `npm run lint` passes
- No TypeScript errors
- No console errors in the browser (the two React Router v7 future-flag warnings are known)
- The layout holds at 390 px and 1440 px
- Say what you did not check

## Quick Reference Commands
```bash
npm run dev      # Dev server on 127.0.0.1:5173
npm run build    # Type-check and production build
npm run lint     # ESLint
npm run preview  # Preview the production build
```
