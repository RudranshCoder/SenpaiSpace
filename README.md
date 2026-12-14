# SenpaiSpace — Anime & Manga Archive

A catalogue of 405 anime, manga, manhwa, manhua and light novel titles, with search, filters and a saved library.

![React 18](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-pink) ![Vite](https://img.shields.io/badge/Vite-5-purple)

## Contents

**405 titles:** 169 anime, 50 manga, 100 manhwa, 3 manhua, 83 light novels. The data is static in `src/data/`. Posters come from the MyAnimeList and AniList image CDNs. The site does not host or stream anything.

## Pages

| Route | Page |
|-------|------|
| `/` | Home: hero, momentum ring, format strip, top 10, new additions, saved titles, most read, genres |
| `/browse` | Full catalogue with search, format, genre and sort |
| `/anime` `/manga` `/manhwa` `/manhua` `/novels` | Catalogue filtered by format |
| `/genre/:genre` | Catalogue filtered by genre |
| `/:type/:id` | Title details, save and progress |
| `/library` | Saved titles and progress (signed-in) |
| `/profile` | Account and reading stats (signed-in) |
| `/login` | Email/password and Google sign-in |
| `*` | Not found |

Search, sort and direction live in the URL, so a filtered view can be shared.

## Design system

Dark only. All colours are HSL tokens in `src/index.css`.

| Token | Value | Use |
|-------|-------|-----|
| Background | ink `#0A0A0B` | Page base |
| Foreground | paper `#F3F1ED` | Text |
| Primary | saffron `#E4A84E` | Links, buttons, active state |
| Secondary | deep slate `#18222A` | Surfaces only, never text |
| Radius | `0.375rem` | One small corner size |
| Shadow | `--shadow-soft` | The only shadow |

Fonts, from modern graphic design collections:

- **Display:** Syne (Google Fonts), for headlines and the wordmark
- **Body:** Satoshi (Fontshare), 16px at 1.6
- **Meta:** Space Mono (Google Fonts), 12px, uppercase, wide tracking

Role classes: `.type-hero`, `.type-page`, `.type-section`, `.type-meta`.

## Structure

```
src/
├── components/
│   ├── anime/     HeroSection, MomentumRing, AnimeSpotlightCard
│   ├── auth/      ProtectedRoute
│   ├── common/    PosterImage, StatusBadge, SectionHeader, StatBlock,
│   │              LibraryActions, GenreChips, TypeTabs, SkeletonGrid, EmptyState
│   └── layout/    Navbar, Footer
├── contexts/      Auth, Library, Toast
├── data/          anime, expandedAnime, reading, catalog
├── hooks/         useAuth
├── lib/           utils.ts (cn), title.ts (plainSynopsis), supabase.ts
├── pages/         Home, Catalog, Details, Library, Profile, Auth, NotFound
├── types/         index.ts (Anime, Title, TitleType, LibraryEntry)
├── App.tsx        Routes, lazy pages, providers
└── index.css      Tailwind layers and design tokens
```

All types live in `types/index.ts`, including `Anime`, the raw record that `data/anime.ts` uses.

Removed and no longer in the tree: `TitleCard`, `AnimeCard`, `AnimeDetailModal`, `FilterBar`, `StatsSection`, `PosterMarquee`, `GradientCarousel`, `GenreMegaMenu`, `GenresPage`, `CalendarPage`, `AdminUsersPage`, `ui/spotlight-card`, `ui/hero-3`, `useAnimeFilter`, `lib/api/jikan.ts`, `lib/cursor-tracker.ts`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the dev server on port 5173 |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Accounts

The catalogue is public. The library works without an account and saves to the browser. After sign-in, saved titles merge into the Supabase collection, and Row-Level Security keeps each user's rows private.

1. Create a Supabase project.
2. Copy `.env.example` to `.env` and add the project URL and anon key.
3. Run `supabase/migrations/20261030_create_user_library.sql`.
4. Enable email/password and, if wanted, Google OAuth.
5. Add your local and deployed URLs to the auth redirect list.

## Notes for agents

Read `AGENTS.md`, then `AI_CONTEXT.md`, `AI_TASK.md` and the latest `AI_CHANGELOG.md` entries before you change code. Keep the build and lint green.
