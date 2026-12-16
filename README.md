<div align="center">

# SENPAISPACE

### The Anime & Manga Archive

Discover stories, explore genres, track your progress and build your own library.

**405 titles · 5 formats · one personal archive**

![React](https://img.shields.io/badge/React-18-0A0A0B?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-0A0A0B?style=flat-square&logo=typescript&logoColor=3178C6)
![Vite](https://img.shields.io/badge/Vite-5-0A0A0B?style=flat-square&logo=vite&logoColor=646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-0A0A0B?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_DB-0A0A0B?style=flat-square&logo=supabase&logoColor=3ECF8E)

</div>

<!-- Add a screenshot here: ![SenpaiSpace home page](docs/home.png) -->

---

## Overview

SenpaiSpace is a discovery and tracking platform built around Japanese, Korean and Chinese storytelling.

| Anime | Manga | Manhwa | Manhua | Light Novels | **Total** |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 169 | 50 | 100 | 3 | 83 | **405** |

> [!NOTE]
> SenpaiSpace does not host or stream copyrighted content. Poster artwork is loaded from the MyAnimeList and AniList image CDNs.

## Features

- **Search and filter** by title, format and genre.
- **Shareable views:** search, sort and sort direction are saved in the URL.
- **Personal library** with reading and watching progress.
- **No account needed:** visitors' libraries are saved in the browser.
- **Cloud sync:** on sign-in (email or Google), local titles merge into your account.
- **Responsive** layout across screen sizes.

## Tech stack

| Layer | Technology |
|:---|:---|
| UI | React 18, TypeScript 5.6 |
| Build | Vite 5 |
| Styling and motion | Tailwind CSS 3.4, Framer Motion 11, Lucide icons |
| Routing | React Router |
| Auth and cloud library | Supabase |
| Catalogue data | Static files in `src/data/` |

## Quick start

You need Node.js and npm.

```bash
git clone https://github.com/RudranshCoder/SenpaiSpace.git
cd SenpaiSpace
npm install
npm run dev
```

The app runs at `http://localhost:5173`. The public catalogue works without signing in.

| Command | Description |
|:---|:---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Supabase setup

Needed for sign-in and cloud sync.

1. Create a Supabase project.
2. Copy the environment template:
   ```bash
   cp .env.example .env
   ```
3. Add your project URL and anonymous key to `.env`.
4. Run `supabase/migrations/20261030_create_user_library.sql`.
5. Enable email/password authentication, and optionally Google OAuth.
6. Add your local and production URLs to the authentication redirect settings.

Row-Level Security protects each user's records.

> [!WARNING]
> Never commit your `.env` file or real credentials.

## Routes

| Route | Page |
|:---|:---|
| `/` | Home and featured collections |
| `/browse` | Complete catalogue |
| `/anime`, `/manga`, `/manhwa`, `/manhua`, `/novels` | Collections by format |
| `/genre/:genre` | Genre discovery |
| `/:type/:id` | Title details |
| `/library` | Saved titles and progress |
| `/profile` | Account and reading statistics |
| `/login` | Sign in |
| `*` | Not found |

## Project structure

```text
src/
├── components/
│   ├── anime/       # Hero, momentum, spotlight
│   ├── auth/        # Protected routes
│   ├── common/      # Shared UI components
│   └── layout/      # Navbar and footer
├── contexts/        # Auth, library, toast
├── data/            # Static catalogue data
├── hooks/           # Custom hooks
├── lib/             # Utilities and Supabase client
├── pages/           # Application pages
├── types/           # Shared types (index.ts)
├── App.tsx          # Routing and providers
└── index.css        # Tailwind and design tokens
```

## Design system

A dark editorial interface inspired by contemporary graphic design and print.

<details>
<summary><b>Colours, type and tokens</b></summary>

<br>

| Token | Value |
|:---|:---|
| Background (Ink) | `#0A0A0B` |
| Foreground (Paper) | `#F3F1ED` |
| Primary (Saffron) | `#E4A84E` |
| Secondary (Deep Slate) | `#18222A` |
| Border radius | `0.375rem` |
| Shadow | `--shadow-soft` |

| Role | Typeface | Used for |
|:---|:---|:---|
| Display | Syne | Headlines and wordmark |
| Body | Satoshi | General content |
| Metadata | Space Mono | Labels and technical details |

Type utilities are `.type-hero`, `.type-page`, `.type-section` and `.type-meta`. Colour tokens are HSL variables in `src/index.css`.

</details>

## Contributing

Before changing the code, read `AGENTS.md`, `AI_CONTEXT.md`, `AI_TASK.md` and the latest entries in `AI_CHANGELOG.md`.

- Keep `npm run build` and `npm run lint` passing.
- Don't restore removed legacy components unless a requirement calls for it.

---

<div align="center">

**SENPAISPACE**

*Discover stories. Keep track of yours.*

</div>
