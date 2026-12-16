# SENPAISPACE
### The Anime & Manga Archive

A curated catalogue of anime, manga, manhwa, manhua, and light novels. Discover titles, explore genres, track your progress, and build your personal library.

**405 TITLES · 5 FORMATS · ONE PERSONAL ARCHIVE**

---

### TECHNOLOGY

![React](https://img.shields.io/badge/React-18-0A0A0B?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-0A0A0B?style=flat-square&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-0A0A0B?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Framer Motion](https://img.shields.io/badge/Motion-11-0A0A0B?style=flat-square&logo=framer&logoColor=BB4BFF)
![Vite](https://img.shields.io/badge/Vite-5-0A0A0B?style=flat-square&logo=vite&logoColor=646CFF)

---

## 01 / OVERVIEW

SenpaiSpace is a personal discovery and tracking platform built around Japanese and Korean storytelling.

The catalogue contains **405 titles** across five formats.

| Format | Titles |
|:---|---:|
| Anime | 169 |
| Manga | 50 |
| Manhwa | 100 |
| Manhua | 3 |
| Light Novels | 83 |
| **Total** | **405** |

Catalogue data is stored locally in `src/data/`. Poster artwork is sourced from MyAnimeList and AniList image CDNs.

> SenpaiSpace is a discovery and tracking platform. It does not host or stream copyrighted content.

## 02 / FEATURES

- **Discover** — Browse a catalogue of 405 titles.
- **Search** — Find titles using URL-synced search and filters.
- **Explore** — Filter by format and genre.
- **Sort** — Organize results using available sorting options and direction.
- **Personal Library** — Save titles and track reading or watching progress.
- **Authentication** — Email/password and Google sign-in.
- **Progress Tracking** — Keep track of your personal activity.
- **Responsive Experience** — Browse across different screen sizes.

## 03 / ROUTES

| Route | Description |
|:---|:---|
| `/` | Home and featured collections |
| `/browse` | Complete catalogue |
| `/anime` | Anime collection |
| `/manga` | Manga collection |
| `/manhwa` | Manhwa collection |
| `/manhua` | Manhua collection |
| `/novels` | Light novel collection |
| `/genre/:genre` | Genre-based discovery |
| `/:type/:id` | Individual title details |
| `/library` | Saved titles and progress |
| `/profile` | Account and reading statistics |
| `/login` | Authentication |
| `*` | Not found |

Search, sorting, and sort direction are reflected in the URL, making filtered catalogue views shareable.

## 04 / DESIGN SYSTEM

A dark editorial interface inspired by contemporary graphic design and print publications.

| Element | Specification |
|:---|:---|
| Background | Ink `#0A0A0B` |
| Foreground | Paper `#F3F1ED` |
| Primary | Saffron `#E4A84E` |
| Secondary | Deep Slate `#18222A` |
| Border Radius | `0.375rem` |
| Shadow | `--shadow-soft` |

**Typography**

| Role | Typeface | Usage |
|:---|:---|:---|
| Display | Syne | Headlines and wordmark |
| Body | Satoshi | General content |
| Metadata | Space Mono | Labels and technical details |

Typography utilities: `.type-hero`, `.type-page`, `.type-section`, `.type-meta`.

All color tokens are maintained in `src/index.css` using HSL variables.

## 05 / PROJECT STRUCTURE

```text
src/
├── components/
│   ├── anime/       # Hero, momentum, spotlight
│   ├── auth/        # Protected routes
│   ├── common/      # Shared UI components
│   └── layout/      # Navbar and footer
│
├── contexts/        # Auth, library, toast
├── data/            # Static catalogue data
├── hooks/           # Custom hooks
├── lib/             # Utilities and Supabase
├── pages/           # Application pages
├── types/           # Shared TypeScript types
│
├── App.tsx          # Routing and providers
└── index.css        # Tailwind and design tokens
```

All shared application types are defined in `src/types/index.ts`, including `Anime`, `Title`, `TitleType`, and `LibraryEntry`.

## 06 / TECH STACK

| Technology | Purpose |
|:---|:---|
| React 18 | UI framework |
| TypeScript 5.6 | Type safety |
| Vite 5 | Development and build |
| Tailwind CSS 3.4 | Styling |
| Framer Motion 11 | Animations |
| React Router | Application routing |
| Supabase | Authentication and cloud library |
| Lucide | Icons |

## 07 / GETTING STARTED

**Prerequisites:** Node.js and npm.

```bash
# Clone the repository
git clone https://github.com/RudranshCoder/SenpaiSpace.git

# Enter the project directory
cd SenpaiSpace

# Install dependencies
npm install

# Start development server
npm run dev
```

**Available scripts**

| Command | Description |
|:---|:---|
| `npm run dev` | Development server on port 5173 |
| `npm run build` | Type-check and production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## 08 / SUPABASE CONFIGURATION

The public catalogue works without authentication. Personal library data is stored in the browser for visitors.

After signing in, local saved titles merge into the user's Supabase collection. Row-Level Security protects individual user records.

**Setup**

1. Create a Supabase project.
2. Copy `.env.example` to `.env`.
3. Configure the project URL and anonymous key.
4. Run `supabase/migrations/20261030_create_user_library.sql`.
5. Enable email/password authentication.
6. Optionally configure Google OAuth.
7. Add local and production URLs to the authentication redirect settings.

Never commit real environment credentials.

## 09 / DEVELOPMENT NOTES

Before modifying the codebase, read the following project instructions:

1. `AGENTS.md`
2. `AI_CONTEXT.md`
3. `AI_TASK.md`
4. Latest entries in `AI_CHANGELOG.md`

Keep the production build and ESLint checks passing.

All removed legacy components and modules should remain removed unless a specific requirement justifies bringing them back.

---

<div align="center">

**SENPAISPACE**

*Discover stories. Keep track of yours.*

A personal archive for everything worth reading and watching.

</div>
---

## 01 / OVERVIEW

SenpaiSpace is a personal discovery and tracking platform built around Japanese and Korean storytelling.

The catalogue contains **405 titles** across five formats.

| Format | Titles |
|:---|---:|
| Anime | 169 |
| Manga | 50 |
| Manhwa | 100 |
| Manhua | 3 |
| Light Novels | 83 |
| **Total** | **405** |

Catalogue data is stored locally in `src/data/`. Poster artwork is sourced from MyAnimeList and AniList image CDNs.

> SenpaiSpace is a discovery and tracking platform. It does not host or stream copyrighted content.

## 02 / FEATURES

- **Discover** — Browse a catalogue of 405 titles.
- **Search** — Find titles using URL-synced search and filters.
- **Explore** — Filter by format and genre.
- **Sort** — Organize results using available sorting options and direction.
- **Personal Library** — Save titles and track reading or watching progress.
- **Authentication** — Email/password and Google sign-in.
- **Progress Tracking** — Keep track of your personal activity.
- **Responsive Experience** — Browse across different screen sizes.

## 03 / ROUTES

| Route | Description |
|:---|:---|
| `/` | Home and featured collections |
| `/browse` | Complete catalogue |
| `/anime` | Anime collection |
| `/manga` | Manga collection |
| `/manhwa` | Manhwa collection |
| `/manhua` | Manhua collection |
| `/novels` | Light novel collection |
| `/genre/:genre` | Genre-based discovery |
| `/:type/:id` | Individual title details |
| `/library` | Saved titles and progress |
| `/profile` | Account and reading statistics |
| `/login` | Authentication |
| `*` | Not found |

Search, sorting, and sort direction are reflected in the URL, making filtered catalogue views shareable.

## 04 / DESIGN SYSTEM

A dark editorial interface inspired by contemporary graphic design and print publications.

| Element | Specification |
|:---|:---|
| Background | Ink `#0A0A0B` |
| Foreground | Paper `#F3F1ED` |
| Primary | Saffron `#E4A84E` |
| Secondary | Deep Slate `#18222A` |
| Border Radius | `0.375rem` |
| Shadow | `--shadow-soft` |

**Typography**

| Role | Typeface | Usage |
|:---|:---|:---|
| Display | Syne | Headlines and wordmark |
| Body | Satoshi | General content |
| Metadata | Space Mono | Labels and technical details |

Typography utilities: `.type-hero`, `.type-page`, `.type-section`, `.type-meta`.

All color tokens are maintained in `src/index.css` using HSL variables.

## 05 / PROJECT STRUCTURE

```text
src/
├── components/
│   ├── anime/       # Hero, momentum, spotlight
│   ├── auth/        # Protected routes
│   ├── common/      # Shared UI components
│   └── layout/      # Navbar and footer
│
├── contexts/        # Auth, library, toast
├── data/            # Static catalogue data
├── hooks/           # Custom hooks
├── lib/             # Utilities and Supabase
├── pages/           # Application pages
├── types/           # Shared TypeScript types
│
├── App.tsx          # Routing and providers
└── index.css        # Tailwind and design tokens
```

All shared application types are defined in `src/types/index.ts`, including `Anime`, `Title`, `TitleType`, and `LibraryEntry`.

## 06 / TECH STACK

| Technology | Purpose |
|:---|:---|
| React 18 | UI framework |
| TypeScript 5.6 | Type safety |
| Vite 5 | Development and build |
| Tailwind CSS 3.4 | Styling |
| Framer Motion 11 | Animations |
| React Router | Application routing |
| Supabase | Authentication and cloud library |
| Lucide | Icons |

## 07 / GETTING STARTED

**Prerequisites:** Node.js and npm.

```bash
# Clone the repository
git clone https://github.com/RudranshCoder/SenpaiSpace.git

# Enter the project directory
cd SenpaiSpace

# Install dependencies
npm install

# Start development server
npm run dev
```

**Available scripts**

| Command | Description |
|:---|:---|
| `npm run dev` | Development server on port 5173 |
| `npm run build` | Type-check and production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## 08 / SUPABASE CONFIGURATION

The public catalogue works without authentication. Personal library data is stored in the browser for visitors.

After signing in, local saved titles merge into the user's Supabase collection. Row-Level Security protects individual user records.

**Setup**

1. Create a Supabase project.
2. Copy `.env.example` to `.env`.
3. Configure the project URL and anonymous key.
4. Run `supabase/migrations/20261030_create_user_library.sql`.
5. Enable email/password authentication.
6. Optionally configure Google OAuth.
7. Add local and production URLs to the authentication redirect settings.

Never commit real environment credentials.

## 09 / DEVELOPMENT NOTES

Before modifying the codebase, read the following project instructions:

1. `AGENTS.md`
2. `AI_CONTEXT.md`
3. `AI_TASK.md`
4. Latest entries in `AI_CHANGELOG.md`

Keep the production build and ESLint checks passing.

All removed legacy components and modules should remain removed unless a specific requirement justifies bringing them back.

---

<div align="center">

**SENPAISPACE**

*Discover stories. Keep track of yours.*

A personal archive for everything worth reading and watching.

</div>
