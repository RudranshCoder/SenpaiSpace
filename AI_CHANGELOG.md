# Changelog — AnimeHub

## [Unreleased] — Dead Code Removed (2026-12-14)

### Why
- The home page no longer uses a boxed card, a boxed rail, or the old newest-12 helper. `AnimeSpotlightCard` kept five props for callers that no longer exist, and three small helpers and eight types had no users.

### Removed
- `AnimeSpotlightCard`: the `framed`, `variant`, `showGenre`, `index` and `compact` props, the score badge and the boxed styles. The component now takes `{ title }` only: a flat poster, one title link, one meta line with the score, and the save button. The two-line title reserve stays, so captions line up across a row. The `memo` compare is just `title.id`.
- `src/data/catalog.ts`: `getRecentlyAdded`. Nothing imported it after "New additions" moved to `getNewAdditions`.
- `src/lib/utils.ts`: `formatCompactNumber` and `clamp`. Nothing imported them.
- `src/types/index.ts`: `SortOption`, `SortDirection`, `FilterState`, `UserProfile`, `EpisodeMetadata`, `ChapterMetadata`, `SeasonData` and `SearchResult`. Nothing used them.
- `MomentumRing`: the unused `titles` and `limit` props. The ring keeps its own set of ten.

### Kept on purpose
- `getNewAdditions`, `getTopRated`, `getPopular`, `getTitlesByType`, `animeCatalog` and `allTitles` all have callers.
- Every file in `src/components/` is imported by a page.

### Checked
- `npm run build` and `npm run lint` pass.
- In the browser: `/browse` renders 405 flat cards, e.g. "Berserk | Kentaro Miura | 9.5". The home ring still renders 10 covers.

### Docs
- `AGENTS.md`: the helper list no longer names `getRecentlyAdded`.
- `AI_CONTEXT.md`: the card is described as one flat style; the "boxed card is opt-in" decision is gone.
- `AI_TASK.md`: the `framed` item left the Remaining list.
- `README.md`: the types line lists `Anime, Title, TitleType, LibraryEntry`.

### Files Changed
- `src/components/anime/AnimeSpotlightCard.tsx`, `MomentumRing.tsx`, `src/data/catalog.ts`, `src/lib/utils.ts`, `src/types/index.ts`
- `AGENTS.md`, `AI_CONTEXT.md`, `AI_TASK.md`, `README.md`

## [Unreleased] — Copy Pass: Cut Filler (2026-12-14)

### Why
- Several lines said the same thing twice or added nothing: "Ten titles" above "The canon", "Ranked by popularity in this format", "Genres this title belongs to", and footer wording full of jargon. The 404 page also had two links to the same place.

### Change (site copy, no layout change)
- Home: dropped the "Ten titles" eyebrow. New lines: "The ten anime with the highest scores. The order never changes.", "One title per series, newest first.", "The titles you saved.", "The manga with the most readers.", "The number of titles in each genre."
- Details: "This title is not in the catalogue.", "Titles that share a genre.", "No related titles", "No more titles". Dropped the descriptions under Genres and Popular in this format.
- Library: "Saved titles, with your progress and ratings." Dropped the count line that repeated the tab count. "Synced to your account" without the "Securely" claim. Empty state: "No saved titles" / "Use Save on any title page."
- Profile: no default bio line. "The last six titles you changed.", "Save a title and it shows here.", "Mark a title as a favorite to see it here." Dropped three descriptions that only restated their heading.
- Auth: "No backend" with the two env var names. Error fallbacks are "Google sign-in failed" and "Sign-in failed".
- 404: "This page does not exist." and one link. The second link to the same place is gone.
- Footer: "Anime, manga, manhwa, manhua and light novels. Save what you watch and read."

### Change (docs)
- `README.md`: intro names the 405 titles and the saved library. Home row says "saved titles". The tree no longer lists `data/types.ts`, which is deleted. Removed "MIT licensed" because there is no licence file in the repo.
- `AGENTS.md`: dropped two lines that only justified a rule or repeated the handoff section.

### Checked
- `npm run build` and `npm run lint` pass.

### Files Changed
- `src/pages/HomePage.tsx`, `DetailsPage.tsx`, `LibraryPage.tsx`, `ProfilePage.tsx`, `AuthPage.tsx`, `NotFoundPage.tsx`
- `src/components/layout/Footer.tsx`, `README.md`, `AGENTS.md`

## [Unreleased] — One Ring Control, Tested With Real Input (2026-12-14)

### Why
- Under the ring, the caption title link and the "Open cover" button both opened the cover that faces you. Two controls for one job.

### Tested first, with a visible tab
- Real mouse click on "Open cover": opened `/manhwa/147438`.
- Real Tab from the ring to the button, then a real Enter: opened `/anime/31478` with the h1 "Bungo Stray Dogs".
- The caption link under the ring pointed to the same `/anime/31478`.

### Change
- `src/components/anime/MomentumRing.tsx`: removed the "Open cover" button and its `ArrowUpRight` import. The caption link stays as the one control. It is focused after the ring, so Tab then Enter opens the cover. The row is now a simple block: type and year, then the title link. A click or tap on a cover still opens it.

### Checked
- `npm run build` and `npm run lint` pass.
- With a visible tab and real input: a mouse click on the caption link opened `/manhwa/147693`; Tab from the ring focused the link ("Your Name."), and a real Enter opened `/anime/32281`. A real click on a cover opened `/manhwa/130832`. The ring section now holds zero buttons.

### Files Changed
- `src/components/anime/MomentumRing.tsx`, `AI_TASK.md`

## [Unreleased] — AI_TASK.md Rewritten to the Current Site (2026-12-14)

### Why
- `AI_TASK.md` kept a long list of past passes. Some of its lines still named 21st.dev GlowCard, the genre mega-menu, the golden palette and the admin page, so the file read as if that work was the current goal.

### Change
- Rewrote the file around the site as it is: objective, status, the 405 titles, the stack, the exact package list, the Supabase backend with email/password and Google, the build sizes, the 150ms motion rule.
- Added the home page order and the current behaviour of "New additions" (text list, one title per series via `seriesKey`) and of the ring (tap opens, drag spins).
- Added the route list and the fact that the marquee, gradient carousel, genre mega-menu, admin page and calendar are deleted.
- The Remaining list now holds only open items: the unused `framed` variant, the ring hit-test path, the phone check, and two optional ideas. Next Action is "none open".
- The pass history stays in this changelog, not in `AI_TASK.md`.

### Checked
- `AI_TASK.md` no longer names 21st.dev, GlowCard, the mega-menu, the golden palette, the admin page or the calendar. The details match `App.tsx`, `HomePage.tsx`, `catalog.ts` and `AuthPage.tsx`.
- Docs only, so no build ran. The last build and lint run passed.

### Files Changed
- `AI_TASK.md`

## [Unreleased] — One Title Per Series in New Additions (2026-12-14)

### Why
- The last de-dupe only cut at a colon. `Haikyu!!` and `HAIKYU!! 2nd Season` have no colon, so both stayed. `Demon Slayer -Kimetsu no Yaiba- The Movie` and `JUJUTSU KAISEN Season 2` slipped through for the same reason.

### Change
- `src/lib/title.ts`: new `seriesKey(title)`. It drops a `- Subtitle` that follows a space, cuts a colon subtitle when the prefix is longer than 3 characters (so `Re:ZERO` stays whole), removes `Season 2`, `2nd Season`, `Part 2`, `Final Season`, `Movie`, `OVA`, `ONA` and `Special`, and folds a doubled last letter, so `Haikyuu` and `HAIKYU` match.
- `src/data/catalog.ts`: `getNewAdditions` de-dupes with `seriesKey`. It sorts by year first, so the title it keeps is the newest in each series.
- `src/components/anime/MomentumRing.tsx`: uses the same helper, so the ring cannot show two seasons of one series either.
- The section layout is unchanged.

### Checked
- `npm run build` and `npm run lint` pass.
- In the dev server: the anime catalogue now has 145 series keys. Groups collapse as intended: Haikyu (3), Demon Slayer (5), Attack on Titan (6), My Hero Academia (5), One-Punch Man (2), Re:ZERO (2). No key merges two unrelated series.
- New additions rows: Gachiakuta 2025, DAN DA DAN 2024, Solo Leveling 2024, Frieren 2023, The Apothecary Diaries 2023, JUJUTSU KAISEN Season 2 2023, OSHI NO KO 2023, Hell’s Paradise 2023, Demon Slayer Swordsmith Village Arc 2023, MASHLE 2023. Ten rows, no repeat.

### Files Changed
- `src/lib/title.ts`, `src/data/catalog.ts`, `src/components/anime/MomentumRing.tsx`

## [Unreleased] — One Motion Rule, Hero Title Fade-Up (2026-12-14)

### Change
- `src/index.css`: new tokens `--motion-duration: 150ms` and `--motion-ease: cubic-bezier(0, 0, 0.2, 1)` (ease-out, no overshoot). One base rule sets them on `a`, `button`, `summary` and `[role="tab"]` through `:where()`, so the rule has zero specificity and a utility such as `duration-300` still wins.
- `src/index.css`: new `fade-up` keyframes and the `.motion-fade-up` utility. It runs for one `--motion-duration` and uses `both`, so a keyed element replays it on mount.
- `src/components/anime/HeroSection.tsx`: the hero `h1` carries a `key={current.id}` and the `motion-fade-up` class, so the title fades up 8px when the slide changes. No new dependency; the existing framer-motion backdrop fade is unchanged.
- Reduced motion still wins: the existing global media query cuts the animation to 0.01ms.

### Checked
- `npm run build` and `npm run lint` pass.

### Files Changed
- `src/index.css`, `src/components/anime/HeroSection.tsx`, `AGENTS.md`, `AI_CONTEXT.md`

## [Unreleased] — Data Types File Deleted (2026-12-14)

### Why
- The docs said nothing imported `src/data/types.ts`, but `src/data/anime.ts` did import `Anime` from it. The file could not be deleted until the interface moved.

### Change
- `src/types/index.ts`: added the `Anime` interface, with a comment that it is the raw record shape for `src/data/anime.ts`.
- `src/data/anime.ts`: the import is now `import type { Anime } from "@/types"`.
- Deleted `src/data/types.ts`.
- Docs: `AGENTS.md`, `AI_CONTEXT.md` and `README.md` no longer name the deleted file. They say all types live in `src/types/index.ts`. The tree line under `data/` no longer lists `types.ts`.

### Checked
- `npm run build` and `npm run lint` pass. `src/data/` now holds `anime.ts`, `catalog.ts`, `expandedAnime.ts` and `reading.ts`.

### Files Changed
- `src/types/index.ts`, `src/data/anime.ts`, `AGENTS.md`, `AI_CONTEXT.md`, `README.md`, `AI_TASK.md`
- Deleted `src/data/types.ts`

## [Unreleased] — Text-Only New Additions, Ring Covers Open (2026-12-14)

### Why
- The "New additions" rail used the same framed card as Browse, so the section repeated the catalogue. Its ten titles also had two Demon Slayer seasons and two Haikyu seasons, and they were the tail of the data array, not the newest years.
- A click on a ring cover did not open the title. `setPointerCapture` on the ring container sent the click to the container, so the cover link never received it.

### Change
- `src/data/catalog.ts`: new `getNewAdditions(limit)`. It keeps anime with a year, sorts by year newest first (score breaks ties), and keeps one title per series name.
- `src/pages/HomePage.tsx`: "New additions" is a text-only divided list: year in mono, title, then type, episode count and first genre. It sits in its own bordered band, so it does not look like the Browse grid. The line reads "The newest anime, newest first, one title per series."
- `src/components/anime/MomentumRing.tsx`: on pointer up with no drag, the container finds the cover under the pointer and opens it. Covers are plain divs with `data-ring-href` and a pointer cursor, not links, so no `aria-hidden` focus warning fires. Drag still spins and still does not navigate.

### Checked
- `npm run build` and `npm run lint` pass.
- Home in the dev server: ten rows, `2025, 2024, 2024, 2023 …`, one Demon Slayer entry, no console errors.
- Pointer input was simulated in the page (the tab was hidden, so real clicks were dropped): a cover tap went to `/manga/145863`, and a 60 px drag left the page on `/`.
- Screenshot at 390 px: `shots/new-additions-list.png`.

### Files Changed
- `src/data/catalog.ts`, `src/pages/HomePage.tsx`, `src/components/anime/MomentumRing.tsx`, `AGENTS.md`, `AI_TASK.md`

## [Unreleased] — Stale Docs Fixed (2026-12-14)

### Why
- `AGENTS.md` and `AI_CONTEXT.md` named components deleted months ago, used the old Poppins/Inter fonts, said 24 or 416 titles, and listed Radix packages that are no longer installed. `README.md` called the home page a poster shelf and said `data/types.ts` was gone.

### Change
- `AGENTS.md`: current file tree, fonts (Ranade, Geist, IBM Plex Mono), 405 titles (169 anime + 236 reading), the real dependency list, the routes, the `catalogue` chunk. New rules: tokens only, no new dependency without asking, and docs must match the tree. Startup sequence now includes `README.md`. Handoff step numbers fixed.
- `AI_CONTEXT.md`: rewritten. Correct stack, counts, component list, data files, auth, database, build sizes and conventions.
- `README.md`: home row names the momentum ring and the real sections; `data/types.ts` is described as present with no importers; `types/` added to the tree; the removed list now has `PosterMarquee`, `GradientCarousel`, `GenreMegaMenu`, `GenresPage`, `CalendarPage`, `AdminUsersPage`.
- `AI_TASK.md`: rewritten to the current state. The stale objective and the lists about the golden palette, the genre mega-menu, 21st.dev GlowCard and the admin page are gone. It now records the 405 titles, the fonts, the packages, the Supabase backend, the build sizes, the open "New additions" question and the next action.

### Checked
- Every file name that `AGENTS.md` and `AI_CONTEXT.md` mention was checked against the tree with a script.
- `npm run build` and `npm run lint` pass.

### Files Changed
- `AGENTS.md`, `AI_CONTEXT.md`, `README.md`, `AI_TASK.md`

## [Unreleased] — Catalogue Data Split From the Main Bundle (2026-12-14)

### Measured first
- `src/data/` is 521 kB of TypeScript: `expandedAnime.ts` 273 kB, `reading.ts` 211 kB, `anime.ts` 34 kB.
- Before: the whole app shipped in one 479.05 kB chunk (144.00 kB gzip).
- With the data in its own chunk: `index` 43.81 kB (14.42 kB gzip) + `catalogue` 435.33 kB (129.09 kB gzip). The total gzip is 143.5 kB, about the same as 144.00 kB.
- Home page in the built app: 251 kB of JS gzip. 126 kB of that is the catalogue.
- `/login` in the built app: 245 kB of JS gzip, and 126 kB of that is the catalogue. The footer prints `allTitles.length`, so the entry needs the data even on the sign-in page.

### Why no dynamic import
- The hero reads `animeCatalog` and the ring reads `allTitles`, so the first screen cannot draw without the data. Moving it behind `import()` would download the same 126 kB gzip before the hero and ring appear, and add a spinner. It would not make the first screen lighter. Not done.

### Change
- `vite.config.ts`: new `catalogue` manual chunk for `anime.ts`, `expandedAnime.ts` and `reading.ts`. The entry chunk is small now, and browsers can cache the data chunk across deploys because it changes less often.

### Checked
- `npm run build` and `npm run lint` pass.
- The built app served by `vite preview` on port 4173 renders home and `/login` with the split chunk, and the resource timings above come from that build.

### Files Changed
- `vite.config.ts`

## [Unreleased] — Poster Marquee Removed (2026-12-14)

### Why
- The home page had three moving blocks: hero, ring and poster marquee. The marquee repeated covers that are already on the page.

### Change
- Removed `<PosterMarquee />` from `HomePage` and deleted `src/components/anime/PosterMarquee.tsx`. Nothing else imported it.
- `tailwind.config.ts`: removed the `marquee-ltr` keyframes and the `animate-marquee-ltr` utility. No other component used them.
- `README.md`: the home row now says "poster ring", and the component list no longer names `PosterMarquee`.

### Checked
- `npm run build` and `npm run lint` pass. Home page order in the browser: hero, ring, format strip, canon, new additions, keep going, most read, genres.

### Files Changed
- `src/pages/HomePage.tsx`, `tailwind.config.ts`, `README.md`
- Deleted `src/components/anime/PosterMarquee.tsx`

## [Unreleased] — Ring Keyboard Button (2026-12-14)

### Change
- `MomentumRing` has a real button under the ring: "Open cover". It opens the title that faces you, and its `aria-label` names that title. Keyboard users can now spin with the arrow keys, then Tab to a button that opens the cover. Before, the covers were `aria-hidden` with `tabIndex={-1}`, so the only way in was the caption link.

### Checked
- `npm run build` and `npm run lint` pass. Not viewed in a browser.

### Files Changed
- `src/components/anime/MomentumRing.tsx`

## [Unreleased] — Random Ring, Framed New Additions (2026-12-14)

### Change
- `MomentumRing` now shuffles the whole catalogue on mount and keeps one title per series name, so every page load shows ten different covers. Before, it always showed the same ten highest scores.
- The "Open one at random" block at the bottom of the home page is gone. The ring now does that job: it picks the covers, and a click opens the title facing you.
- `AnimeSpotlightCard` has a new `framed` prop: boxed card, poster with a score badge at the top right, bold title, meta line. Flat cards stay the default everywhere else.
- Home "New additions" is a horizontal rail again: ten framed cards at 200 px on phones and 220 px on larger screens, with the thin scrollbar. The heading is "New additions"; the line is "New arrivals in the catalogue."

### Checked
- `npm run build` and `npm run lint` pass.
- In the browser, two page loads gave two different ring sets. Rail measures 2344 px wide inside a 1348 px viewport at 1440, and scrolls.

### Files Changed
- `src/components/anime/MomentumRing.tsx`, `src/components/anime/AnimeSpotlightCard.tsx`, `src/pages/HomePage.tsx`

## [Unreleased] — Copy, Featured Card, Motion Cleanup (2026-12-14)

### Copy
- Home: "The canon, ranked" and "Fixed order, no shuffle" stay. Weak lines replaced: "Just added" / "New arrivals in the catalogue.", "Most read" / "Manga with the highest readership.", "Genres" / "Every genre here, with the number of titles in it.", "Open one at random" / "One title from the 405 in the catalogue."
- Hero: "Save for Later" is "Save", "In Library" is "Saved".
- Details: "Genres this title belongs to.", "Shares at least one genre with this title.", "Ranked by popularity in this format."
- Browse empty state: "Nothing matches" / "Try a shorter search, another genre, or a different format."

### Layout
- "Just added" is a featured row: one card at 2fr and four at 1fr on large screens. On phones all five cards share one size.
- Flat card titles now reserve two lines, so meta rows line up across a row.
- Card grids on Browse, Details and Home use a wider row gap (`gap-y-8`) so a row's captions do not sit against the next row of posters.

### Motion and type
- Navbar: removed the logo `whileHover` rotate and scale, the profile button `scale`, the menu button `whileTap` and the shared-layout underline. The active link keeps a plain 1px bottom border.
- Removed the `/` separators in the hero meta row and the card meta row. The hero slide caption shows the year only.
- Removed the `Sparkles` icon from the random button.

### Docs
- Deleted `AI_ARCHITECTURE.md`. It was stale (still described `useAnimeFilter` and a Jikan footer) and `AGENTS.md` no longer asks for it.

### Checked
- `npm run build` and `npm run lint` pass. Screenshots at 1440 and 390 in `shots/`.

### Files Changed
- `src/pages/HomePage.tsx`, `src/pages/CatalogPage.tsx`, `src/pages/DetailsPage.tsx`, `src/components/anime/AnimeSpotlightCard.tsx`, `src/components/anime/HeroSection.tsx`, `src/components/layout/Navbar.tsx`, `AGENTS.md`
- Deleted `AI_ARCHITECTURE.md`

## [Unreleased] — Admin Users Page Removed (2026-12-14)

### Why
- `AdminUsersPage` ran `client.from('profiles').select('*')` for any signed-in account. There was no role field, no `profiles` table in the migrations and no admin guard. Any account could read every row, including emails.
- A real role check needs a `profiles` table, an `is_admin` column, RLS policies and an admin-only function. The repo has none of these, so a check in the UI alone would not stop the read. Removal is the safe fix now.

### Change
- Deleted `src/pages/AdminUsersPage.tsx`, its lazy import and the `/admin/users` route. The path now falls through to the not-found page.
- No navbar or footer link pointed to the page.

### To bring it back safely
- Add `public.profiles` (id, email, is_admin), turn on RLS, let a user read only their own row, and expose the full list through a `security definer` function that checks `is_admin` before it returns rows. Gate the route on that function, not on a client flag.

### Checked
- `npm run build` passes. `npm run lint` passes. `/admin/users` shows the not-found page.

### Files Changed
- `src/App.tsx`, `README.md`, `AI_CONTEXT.md`
- Deleted `src/pages/AdminUsersPage.tsx`

## [Unreleased] — Flat Cards, Watch and Read Links (2026-12-14)

### Change
- `AnimeSpotlightCard` lost its rounded frame: no `rounded-xl` box, no padding, no `bg-card` panel. It is now a bare poster (`rounded-sm`, thin border) with the title and one meta line: year or author, length, genre when asked, then the score.
- The score and type badges moved off the poster. The save button stays, small, bottom right, and fades in on hover on desktop.
- `DetailsPage`: the vague "Official metadata" link is gone. A new block under the actions shows "Where to watch" for anime or "Where to read" for everything else. Links: JustWatch search for anime, MyAnimeList, and AniList when `anilist_id` exists. Each opens in a new tab.

### Checked
- `npm run build` passes. `npm run lint` passes. The pages were not viewed in a browser.

### Files Changed
- `src/components/anime/AnimeSpotlightCard.tsx`, `src/pages/DetailsPage.tsx`

## [Unreleased] — Junk Removed, Dependencies Trimmed (2026-12-14)

### Removed (files)
- Scratch data scripts and output: `analyze_data.js`, `analyze_data.mjs`, `existing_ids.json`, `expanded-anime-report.json`.
- Temp screenshots: `preview-ring4.png`, `preview-shelf.png`, `preview-theme.png`.
- Dead code: `src/hooks/useAnimeFilter.ts`, `src/lib/api/jikan.ts` (folder `src/lib/api` gone), `src/lib/cursor-tracker.ts` (the GlowCard it served is gone).
- Build output and tool folders: `dist/`, `freebuff-sites-build/`, `*.tsbuildinfo`, `.cloud-attachments/`, `.claude/worktrees/`.

### Removed (dependencies)
- `axios`, `@tanstack/react-query`, `class-variance-authority`, and eight Radix packages (`avatar`, `dialog`, `dropdown-menu`, `label`, `progress`, `select`, `separator`, `slot`, `tabs`). Only `@radix-ui/react-toast` stays. `npm install` removed 48 packages.
- `vite.config.ts`: `manualChunks` keeps only the toast Radix entry, and no longer names the removed query chunk.

### Kept
- `src/data/types.ts` stays but is now only the `Anime` interface, because `src/data/anime.ts` imports it. `SortOption`, `SortDirection` and `FilterState` went with the hook.

### Checked
- `npm run build` passes. `npm run lint` passes.

### Files Changed
- `package.json`, `package-lock.json`, `vite.config.ts`, `src/data/types.ts`, `README.md`

## [Unreleased] — Poster Shelf Restored (2026-12-13)

### Change
- `src/components/anime/PosterMarquee.tsx` is back: 14 covers in a slow 80s loop, two copies for a seamless loop, CSS mask at both edges, caption on hover, and a title line on phones.
- It pauses on hover and on keyboard focus, and does not move for reduced motion.
- Placed on the home page between the reading band and the genres.
- `tailwind.config.ts`: `marquee-ltr` keyframes and the `animate-marquee-ltr` utility are back.

### Files Changed
- `src/components/anime/PosterMarquee.tsx` (new), `src/pages/HomePage.tsx`, `tailwind.config.ts`, `README.md`

## [Unreleased] — Home Page Voice and Scale (2026-12-13)

### Change
- Amber eyebrows cut on the ring band and on the reading feature. One amber label stays, on the ranked band.
- Copy rewritten in plain words: "New additions", "Keep going", "What people read", "Pick a mood.", "Not sure?", and a short line for the ring.
- The ranked band is now the big one: full-width band, 48px heading (sections are 32px), 96px posters, and larger row text.

### Files Changed
- `src/pages/HomePage.tsx`, `src/components/anime/MomentumRing.tsx`

## [Unreleased] — 16px Body Copy, One 3D Element (2026-12-13)

### Change
- `tailwind.config.ts`: `text-sm` is now 1rem (16px) with a 1.6 line height, so body copy is 16px instead of 15px.
- `DetailsPage`: the Gradient Carousel is gone. "You may also like" is a plain poster grid again. `MomentumRing` is now the only 3D element on the site.
- Deleted `src/components/anime/GradientCarousel.tsx`. It had no other user.

### Files Changed
- `tailwind.config.ts`, `src/pages/DetailsPage.tsx`, `README.md`
- Deleted `src/components/anime/GradientCarousel.tsx`

## [Unreleased] — Dead Code From the Calendar Cleanup (2026-12-13)

### Removed
- `getCurrentlyAiring` and `getTitlesByGenre` from `src/data/catalog.ts`. Both had no callers after the calendar page and the genre filtering moved to `CatalogPage`.
- `statusLabel` and its `statusLabels` map from `src/lib/title.ts`. `StatusBadge` keeps its own labels. The `TitleStatus` import went with it.

### Still dead, not removed (not from the calendar)
- `src/lib/api/jikan.ts` and `src/hooks/useAnimeFilter.ts` have no importers. `src/data/types.ts` is used only by that hook.
- Types `UserProfile` and `ChapterMetadata` have no users.
- `package.json` still lists `axios`, `@tanstack/react-query` and eight Radix packages that nothing imports.

### Files Changed
- `src/data/catalog.ts`, `src/lib/title.ts`

## [Unreleased] — Calendar Removed (2026-12-13)

### Change
- Deleted `src/pages/CalendarPage.tsx` and the `/calendar` route. `/calendar` now shows the not-found page.
- Removed the Calendar item from the navbar and the "Airing Calendar" link from the footer.
- Removed `/calendar` from `public/sitemap.xml` and from the README route table.

### Files Changed
- `src/App.tsx`, `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, `public/sitemap.xml`, `README.md`
- Deleted `src/pages/CalendarPage.tsx`

## [Unreleased] — Momentum Ring on the Home Page (2026-12-13)

### Change
- New `src/components/anime/MomentumRing.tsx`: 10 covers on a 3D ring. Drag to spin, release to coast, and it snaps onto the nearest cover. Cards blur with speed. Arrow keys step the ring. The caption names the front cover and links to it.
- Reduced motion turns the blur off and snaps without a coast. No autoplay and no scroll hijack.
- Home page: the flat poster shelf is replaced by the ring. `PosterMarquee.tsx` and the `marquee-ltr` keyframes are removed.
- The React Bits Pro file was not downloaded: the registry still returns 401 without `REACTBITS_LICENSE_KEY`. The registries stay configured in `components.json`.

### Files Changed
- `src/components/anime/MomentumRing.tsx` (new), `src/pages/HomePage.tsx`, `tailwind.config.ts`, `README.md`
- Deleted `src/components/anime/PosterMarquee.tsx`

## [Unreleased] — New Palette and Fonts (2026-12-13)

### Palette
- Base is neutral ink `#0A0A0B` (no brown cast). Text is paper `#F3F1ED`.
- One accent: saffron `#E4A84E`. Secondary surfaces are deep slate `#18222A` (surfaces only, never text).
- Contrast checked in the browser: body text 17.5:1, meta 8.4:1, button label 9.3:1.
- Favicon recoloured to match. Title page "Start watching" is now an outline button, so each screen has one accent button.

### Type
- Display: Ranade (Fontshare CSS). Body: Geist (Google Fonts). Meta: IBM Plex Mono, unchanged.
- Fonts come from the Awwwards free-fonts collection.

### Fix
- Navbar no longer overflows between 1024px and 1279px: smaller link padding and a shorter search field at `lg`.

### Files Changed
- `index.html`, `tailwind.config.ts`, `src/index.css`, `public/favicon.svg`, `README.md`
- `src/components/layout/Navbar.tsx`, `src/pages/DetailsPage.tsx`

## [Unreleased] — Gradient Carousel on Title Pages (2026-12-13)

### Change
- New `src/components/anime/GradientCarousel.tsx`: a 3D ring of covers. The band behind the ring changes colour with the active card, using only tokens at 24% with a radial mask.
- Arrow keys, prev/next buttons, click a side card, and an active title link. Reduced motion turns the transitions off. No new dependency.
- `DetailsPage`: the "You may also like" grid is now this carousel. The empty state is kept.
- `components.json`: React Bits Pro registries added (`@reactbits-starter`, `@reactbits-pro`, `Bearer ${REACTBITS_LICENSE_KEY}`). The paid key is not in the repo, so this component was hand-built, not downloaded.

### Files Changed
- `src/components/anime/GradientCarousel.tsx` (new), `src/pages/DetailsPage.tsx`, `components.json`

## [Unreleased] — Site Renamed to SenpaiSpace (2026-12-13)

### Change
- Public site name changed from GAURAVANIME to SenpaiSpace in the browser tab, meta description, navbar wordmark, footer wordmark and copyright, sign-in copy, 404 link and README heading.
- `localStorage` keys stay `gauravanime:*` on purpose, so existing saved libraries, profiles and API caches are not lost. Do not rename them without a migration step.

### Files Changed
- `index.html`, `README.md`
- `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`
- `src/pages/AuthPage.tsx`, `src/pages/NotFoundPage.tsx`

## [Unreleased] — Typography System and Editorial Colour Theme (2026-12-13)

### Typography
- Three roles only: `Zen Old Mincho` for display, `Instrument Sans` for body and UI, `IBM Plex Mono` for metadata. Loaded from Google Fonts in `index.html` with `display=swap` and preconnect. Three families, latin only.
- `tailwind.config.ts`: new `fontFamily` map, white-label font stack with local `Fraunces` fallback, and one fluid `fontSize` scale (12 → 52px, clamp from `xl` up).
- `src/index.css`: `.type-hero`, `.type-page`, `.type-section` and `.type-meta` role classes. Body is 16px at 1.6 line height.

### Colour
- `:root` tokens replaced: ink `#0C0C0E`, text `#ECEAE4`, one muted grey, vermilion primary, deep indigo secondary, one soft shadow token.
- Removed the gold accent, emerald/amber/sky status colours, hero and marquee gradients (kept one hero gradient for legibility and one CSS mask for the shelf edges), navbar/mobile/toast glass blur, and the old shadow classes.
- Primary label switched to ink so the button passes AA on vermilion.

### Files Changed
- `index.html`, `tailwind.config.ts`, `src/index.css`
- `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`
- `src/components/anime/HeroSection.tsx`, `src/components/anime/PosterMarquee.tsx`, `src/components/anime/AnimeSpotlightCard.tsx`
- `src/components/common/StatusBadge.tsx`, `SectionHeader.tsx`, `StatBlock.tsx`, `LibraryActions.tsx`, `PosterImage.tsx`
- `src/contexts/ToastContext.tsx`
- `src/pages/HomePage.tsx`, `CatalogPage.tsx`, `DetailsPage.tsx`, `LibraryPage.tsx`, `ProfilePage.tsx`, `CalendarPage.tsx`, `AuthPage.tsx`, `AdminUsersPage.tsx`
- Deleted unused `src/components/common/TitleCard.tsx`

### Refinement (same day)
- Palette warmed: base `#0D0C0A`, text `#F4F2EB`, muted 67% grey, vermilion `#E15A44`, indigo `#1B2733`. Contrast is now text 17.4:1, muted 8.8:1, link 5.2:1, button label 5.0:1.
- Display headings use weight 600 with slight negative tracking instead of faux bold.
- Small serif labels moved to the body font: ranked rows, reading spotlight rows, library row titles, calendar titles.

### Verified
- `npm run build` and `npm run lint` pass.
- Measured in the browser: body 16px / 25.6px line height, hero 49.6px, section heading 32px (hero is 1.55x), meta 12px at 0.72px tracking.
- Contrast: body 16.2:1, muted 7.4:1, vermilion link 4.78:1, button label 4.6:1 on vermilion.
- No horizontal overflow at 390px or 1440px.

---

## [Unreleased] — Moving Poster Shelf on the Home Page (2026-12-13)

### Added
- `src/components/anime/PosterMarquee.tsx`: full-bleed shelf of 14 covers that drifts left to right on a loop. It pauses on hover, shows the title and year on the hovered cover, fades at both edges, and tilts each cover slightly.
- `tailwind.config.ts`: `marquee-ltr` keyframes and the `animate-marquee-ltr` utility (80s linear loop).

### Changed
- `src/pages/HomePage.tsx`: the shelf sits directly under the hero. The top-rated grid now uses `minmax(0,1fr)` and `min-w-0`, which removes a 37px horizontal overflow at 390px width.
- `PosterMarquee.tsx` follow-up: removed the `useMemo`, merged the tilt and offset tables into one `FRAMES` list, and dropped two unused `relative` classes. Each cover now shows a small title line under it below the `sm` breakpoint, because touch screens have no hover.

### Changed (mobile hero)
- `HeroSection.tsx`: the hero now uses tighter padding, gaps and a two-line synopsis below `sm`. The featured spotlight selector becomes one horizontal row of small covers on phones instead of five stacked rows. All `lg` values are unchanged.
- `PosterMarquee.tsx`: top and bottom padding is smaller on phones only.
- Result at 390px: the hero is 461px tall (was about 730px), so the shelf header and the first covers show on the first screen. At 1440px the hero stays 581px with the vertical selector, as before.

### Verified
- `npm run build` and `npm run lint` pass.
- Dev server on `http://127.0.0.1:5174`: shelf renders 28 covers (14 twice for the loop), animation duration reads 80s, and the page has no horizontal overflow at 390px or 1440px.
- Not verified: the motion itself looked like a still frame, because the browser tab was hidden and paused all animations.

---

## [Unreleased] — Editorial Cleanup and Repair Pass (2026-12-13)

### Fixed
- `Navbar.tsx`: the mobile drawer was removed earlier and left the menu button dead. Restored a working drawer with search, all primary links, and library/account actions. The sticky header no longer animates with a vertical transform, because a paused animation left the whole header off-screen.
- `AnimeSpotlightCard.tsx`: added the missing `group` class, so poster zoom and the save-button reveal now fire.
- `CatalogPage.tsx`: `q`, `sort` and `dir` now live only in the URL; changing format keeps the other filters. Duplicate React keys fixed with `type-id` keys.
- `CalendarPage.tsx`: "Keep exploring" cards were stacked full width with no grid; now a real 6-column grid with different titles.
- `HeroSection.tsx`: studio list shows the first studio only. Episode count is singular when it is 1.
- `lib/title.ts`: new `plainSynopsis()` removes `<br>` tags and source credits from all synopsis text.
- Footer title count now reads `allTitles.length` (405), not a hardcoded number.

### Changed
- `HomePage.tsx`: rebuilt. Art hero restored (`HeroSection`), duplicate sections removed. New order: hero, format index strip, ranked top-10 list, new-release rail, continue-watching (only when data exists), reading spotlight, genre index, random pick.
- `DetailsPage.tsx`: removed gradient blobs, gradients and heavy shadows. Poster is 160px on mobile, so the title and buttons stay above the fold.
- `LibraryPage.tsx`, `ProfilePage.tsx`: metric cards replaced by the new `StatBlock` component. Library tabs are now underline tabs, and rows are separated lists.
- `AuthPage.tsx`: restyled to the flat editorial system.
- `ProfilePage.tsx`: saved name and bio are now loaded back from local storage on mount.

### Removed
- Unused legacy components: `anime/AnimeCard.tsx`, `anime/AnimeDetailModal.tsx`, `anime/FilterBar.tsx`, `anime/StatsSection.tsx`, `ui/spotlight-card.tsx`, `ui/hero-3.tsx`.

### Added
- `src/components/common/StatBlock.tsx`
- `public/favicon.svg`

### Verified
- `npm run build` — passes.
- `npm run lint` — passes.
- Dev server on `http://127.0.0.1:5173`: home renders, mobile drawer opens at 390px, catalogue reads `q`/`sort`/`dir` from the URL, details page renders and strips synopsis HTML, no console errors except the two known React Router v7 warnings.
- Not verified: real pointer hover, real touch input (the browser tab was hidden), and a physical phone.

---

## [Unreleased] — Vercel + Supabase Production Configuration (2026-10-30)

### Added
- `supabase/config.toml` with production and local authentication redirect URLs.
- `vercel.json` SPA rewrite so direct routes such as `/login` and `/library` load correctly.
- Ignore rules for local Vercel and Supabase CLI state.

### Deployed
- Created and linked the `anime-web-demo` Supabase project in `ap-south-1`.
- Applied the `user_library` migration and RLS policies.
- Configured Vercel production, preview, and development Supabase variables.

---

## [Unreleased] — Cloud-Synced User Collections (2026-10-30)

### Added
- Supabase `user_library` migration with authenticated Row-Level Security policies.
- Per-user cloud persistence for favorites, library status, ratings, and progress.
- Guest collection migration into the signed-in user's account on first successful sync.
- User-scoped local cache and visible sync status on the Library page.

### Changed
- `LibraryContext` now keeps the existing local experience as an offline fallback while synchronizing authenticated collections to Supabase.
- README and environment setup now document the required Supabase configuration.
- Updated the legacy data-analysis helper to ES module syntax so the repository lint gate passes.

### Files Changed
- `src/contexts/LibraryContext.tsx`
- `src/pages/LibraryPage.tsx`
- `.env.example`
- `README.md`
- `AI_CONTEXT.md`
- `AI_TASK.md`
- `analyze_data.js`

### Files Added
- `supabase/migrations/20261030_create_user_library.sql`

### Verified
- `npm run lint` — passes with zero errors.
- `npm run build` — passes (2026 modules transformed).

---

## [Unreleased] — Platform Polish: Genre System, Auth, Footer, Homepage (2026-09-20)

### Added
- `src/components/common/GenreMegaMenu.tsx` — Dark translucent mega-menu with 23 genre columns, backdrop blur, keyboard accessibility (Escape/Click-outside), and live title counts per genre.
- `src/pages/GenresPage.tsx` — `/genres` page with genre discovery grid showing top title poster, title count, and score per genre.
- Global cursor tracker in `src/lib/cursor-tracker.ts` (see previous entry).
- `src/lib/cursor-tracker.ts` — Single `pointermove` listener with `requestAnimationFrame` batching for 21st.dev GlowCard cards.
- Google OAuth button in `AuthPage` using Supabase `signInWithOAuth({ provider: 'google' })` (delegates to Google's official OAuth flow, no manual token handling).
- User profile dropdown in `Navbar` — avatar/initials, Profile/My Library/Settings/Sign Out links.
- Homepage "New Releases" section with horizontal scroll (using `getRecentlyAdded`).

### Changed
- `src/components/layout/Navbar.tsx` — Added "GENRES" nav item with mega-menu dropdown; added user profile dropdown replacing the simple User icon; added `Layers`, `LogOut`, `Settings` icon imports; mobile menu now includes all nav items including Genres.
- `src/pages/AuthPage.tsx` — Redesigned as premium centered auth card with Google OAuth button, username field for signup, divider, and gradient CTA button. Keeps existing email/password flow via Supabase.
- `src/components/layout/Footer.tsx` — Redesigned as clean premium footer with Explore/Community/Support link columns; removed "Data sourced from Jikan API" and "Built for the otaku community" text.
- `src/pages/HomePage.tsx` — Added horizontal scroll for Trending section; added New Releases horizontal section; replaced TitleCard with AnimeSpotlightCard across all grid sections.
- `src/App.tsx` — Added `/genres` route (lazy-loaded `GenresPage`).
- `src/components/ui/spotlight-card.tsx` — Uses global cursor tracker; removed `background-attachment: fixed`.

### Files Changed
- `src/components/layout/Navbar.tsx`
- `src/components/layout/Footer.tsx`
- `src/pages/HomePage.tsx`
- `src/pages/AuthPage.tsx`
- `src/App.tsx`
- `src/components/anime/HeroSection.tsx`

### Files Added
- `src/components/common/GenreMegaMenu.tsx`
- `src/pages/GenresPage.tsx`
- `src/components/ui/spotlight-card.tsx`
- `src/components/ui/hero-3.tsx`
- `src/components/anime/AnimeSpotlightCard.tsx`
- `src/lib/cursor-tracker.ts`

### Verified
- `npm run lint` — 0 errors, 0 warnings.
- `npm run build` — passes (3.67s, 2028 modules).
- Dev server running at http://localhost:5174.

---

## [Unreleased] — Spotlight Cursor Tracking Performance Fix (2026-09-20)

### Added
- `src/lib/cursor-tracker.ts` — Global singleton cursor tracker. Replaces per-card `pointermove` listeners with a single global window listener that uses `requestAnimationFrame` to batch CSS variable updates to at most 60fps across all tracked cards. Caches `getBoundingClientRect()` and refreshes on scroll/resize (debounced 100ms).

### Changed
- `src/components/ui/spotlight-card.tsx` — Replaced per-card `document.addEventListener('pointermove')` with `trackCard()` from the global cursor tracker. Removed `background-attachment: fixed` from both inline styles and pseudo-element CSS (now uses element-relative coordinates). CSS variable updates are batched via rAF instead of firing synchronously on every raw pointer event.

### Architecture Change
- Before: each GlowCard registered its own `pointermove` listener on `document` → N listeners firing per mouse movement, each doing synchronous `style.setProperty()` calls.
- After: ONE global `pointermove` listener with `passive: true` → captures cursor position → `requestAnimationFrame` batches updates to all tracked cards in a single loop → at most 60 updates/sec regardless of mouse event frequency.

### Verified
- `npm run lint` — 0 errors, 0 warnings.
- `npm run build` — passes (5.15s, 2028 modules).
- Dev server running at http://localhost:5174.

### Notes
- Genres organized by content type (Anime, Manga, Manhwa, Manhua, Novels) on `/genres` page per user feedback — not a flat separate section.
- Genre links in mega-menu navigate to `/genre/:genre`; GenrePage links include `?type=` parameter for type-filtered browsing.
- Google OAuth uses Supabase's built-in `signInWithOAuth({ provider: 'google' })` — delegates to Google's official OAuth consent screen.

---

## [Unreleased] — Scroll Performance + Genre Reorganization (2026-09-20)

### Changed
- Removed standalone Genres section: deleted `GenreMegaMenu.tsx` + `GenresPage.tsx`, removed "GENRES" nav item. Genres now live inside the Anime section as a filter row.
- HomePage restructured: Hero -> Format → Trending (horizontal) → Popular (grid) → ANIME (genre filter + grid) → New Releases (horizontal) → Continue Watching → Recently Added (horizontal) → Surprise Me.
- Removed `background-attachment: fixed` from body (forced repaint per scroll frame).
- Removed `backdrop-blur-[5px]` from GlowCard (expensive backdrop-filter on every card).
- Added `content-visibility: auto` to Popular section; `@media (hover: none)` to disable spotlight on touch.
- React.memo added to AnimeSpotlightCard with custom id-based comparator.

### Root cause of scroll lag
1. `background-attachment: fixed` on body — forced browser to recompute parallax gradient on every scroll
2. Per-card `pointermove` listeners — 20-100 synchronous `style.setProperty()` calls per mouse move
3. `backdrop-blur-[5px]` on every GlowCard — GPU compositing overhead per card

### Verified
- `npm run lint` — 0 errors, 0 warnings.
- `npm run build` — passes (15.40s, 2026 modules). CSS reduced 43.42→41.76 kB.
- Dev server running at http://localhost:5174.

---

## [Unreleased] — 21st.dev Integration: AnimatedMarqueeHero + GlowCard (2026-09-20)

### Added
- `src/components/ui/spotlight-card.tsx` — Original 21st.dev GlowCard component (mouse-tracking radial spotlight glow effect). TypeScript compatibility fix applied (numeric CSS vars cast to strings).
- `src/components/ui/hero-3.tsx` — Original 21st.dev AnimatedMarqueeHero component with marquee sliding poster images, staggered text animations, and golden-accent CTA. Minimal integration change: added optional `ctaHref` prop to render CTA as a React Router `Link` instead of standalone button.
- `src/components/anime/AnimeSpotlightCard.tsx` — New adapter component wrapping GlowCard with existing `Title` data, library hooks (`useLibrary`), and ToastContext. Preserves all TitleCard interactivity (navigate to details, quick-add/favorite).
- Updated `HeroSection.tsx` to use AnimatedMarqueeHero with `getTopRated("anime", 12)` for hero images and `/browse` CTA.

### Changed
- `src/pages/HomePage.tsx` — Replaced inline hero section with `<HeroSection />` (AnimatedMarqueeHero). Replaced all `TitleCard` imports/usages with `AnimeSpotlightCard` across 5 grid sections (Trending, Top Rated, Continue Watching, Currently Airing, Popular Reading).
- `src/pages/CatalogPage.tsx` — Replaced `TitleCard` with `AnimeSpotlightCard` in catalogue grid.
- `src/pages/DetailsPage.tsx` — Replaced `TitleCard` with `AnimeSpotlightCard` in related/recommended grids.
- `src/pages/CalendarPage.tsx` — Replaced `TitleCard` with `AnimeSpotlightCard` in "Keep exploring" section.
- `src/pages/ProfilePage.tsx` — Replaced `TitleCard` with `AnimeSpotlightCard` in favorites grid.

### Verified
- `npm run lint` — 0 errors, 0 warnings.
- `npm run build` — passes (3.55s, 2025 modules). New chunk `AnimeSpotlightCard-Dlpael2L.js` (8.49 kB / 2.96 kB gzipped). Initial load unchanged (~244 kB).
- Dev server running at http://localhost:5173.

---

## [Unreleased] — Golden Color Scheme + Audit Results (2026-09-20)

### Changed
- **Color palette**: Shifted primary from magenta/pink (262 83% 63%) to rich gold (42 93% 58%); accent from pink/red (330 81% 60%) to warm bronze (35 75% 45%); secondary from gray (240 6% 14%) to deep purple (260 70% 35%); foreground from pure white to warm off-white (0 0% 93%); ring/border glow updated to gold.
- **Background gradients**: Updated radial backgrounds in `src/index.css` to use golden glow (hsl(42 93% 28% / 0.35)) at top and deep-purple glow (hsl(260 70% 25% / 0.15)) at right, replacing the old magenta/pink.
- All component gradients (`from-primary to-accent`), text colors (`text-primary`, `text-accent`), ring/border colors, and shadows automatically cascade to the new golden palette via CSS variables.

### Files Changed
- `src/index.css` (lines 7-35, 50-55): Updated all CSS custom properties and background gradients.

### Verified
- `npm run lint` — 0 errors, 0 warnings.
- `npm run build` — passes (3.45s, same bundle sizes as before CSS change).
- Dev server running at http://localhost:5173; HMR applied CSS changes automatically.

---

## [Unreleased] — Poster Image Root-Cause Fix (2026-09-13)

### Added
- `src/components/common/PosterImage.tsx` — reusable lazy-loading poster component with source fallbacks and a clean final placeholder.
- Title-specific poster URLs for all 12 manga/manhwa/manhua/novel seed entries.
- `imageFallbacks` metadata on anime and unified `Title` records.

### Changed
- Replaced direct poster `<img>` rendering across Home, catalogue cards, details, library, profile, calendar, legacy anime cards, hero, modal, and stats components.
- Added standard/large fallback derivation for static catalogue images.
- Added Jikan JPG/WebP image variants as API fallbacks.

### Fixed
- Corrected 18 stale MyAnimeList CDN poster URLs in `src/data/anime.ts`.
- Corrected MAL IDs for Lycoris Recoil, Bocchi the Rock!, and Odd Taxi.
- Removed the generic question-mark fallback from reading seeds by supplying each title's own poster.
- Prevented browser broken-image icons, raw alt text on failed images, and infinite retry loops.

### Verified
- `npm run build` — passes.
- `npm run lint` — zero errors; three existing React Fast Refresh warnings remain.
- HTTP validation passed for every primary poster URL and generated fallback variant.
- Dev server route checks returned HTTP 200 for `/`, `/browse`, `/anime/52991`, and `/manga`.

---

## [Unreleased] — GAURAVANIME Platform Completion (2026-09-12)

### Added
- Unified anime and reading `Title` catalogue with format filtering and helper functions.
- 12 manga/manhwa/manhua/novel seed entries in `src/data/reading.ts`.
- Routed Home, Browse/Search/Genre, Details, Library, Profile, Calendar, and Not Found pages.
- Local-first library and profile persistence with favorites, status, ratings, progress, continue items, and statistics.
- Reusable common UI components for cards, badges, sections, skeletons, tabs, genre chips, empty states, and library actions.
- React Router provider wiring in `src/App.tsx`.

### Changed
- Expanded `src/data/catalog.ts` to combine anime and reading catalogues.
- Converted internal navigation in `Navbar`, `Footer`, tabs, genre chips, and empty states to React Router links.
- Hardened `LibraryContext` progress handling for titles with unknown totals.
- Replaced `any` types in Jikan episode, season, and genre API responses with typed interfaces.

### Fixed
- TypeScript errors in new routed pages and shared components.
- ESLint errors from unused imports, variables, and explicit `any` types.
- Route handling for `/novels`, `/genre/:genre`, search queries, and detail pages.
- Build and route smoke tests now pass.

### Verified
- `npm run build` — passes.
- `npm run lint` — zero errors; three existing React Fast Refresh warnings remain.
- Dev server route checks returned HTTP 200 for `/`, `/browse`, `/anime/5`, and `/library`.
- Anime and reading MAL ID sets have no collisions.

---

## [Unreleased] — AI Handoff System Setup + App.tsx Creation (2026-09-10)

### Added
- **AGENTS.md** — Permanent instructions for AI coding agents (Cline, Roo Code, Kilo Code, Claude Code, etc.)
- **AI_CONTEXT.md** — Project context: purpose, tech stack, architecture, conventions
- **AI_ARCHITECTURE.md** — Detailed architecture: directories, components, data flow, state, config
- **AI_TASK.md** — Current task tracking
- **AI_CHANGELOG.md** — This file
- **src/App.tsx** — Root component wiring all features together
- **eslint.config.js** — ESLint 9 flat config (TypeScript + React)

### Changed
- **tsconfig.node.json** — Added `"types": ["node"]` for Node.js globals in config files
- **package.json** (implicit) — Added `@types/node`, `typescript-eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` as dev dependencies

### Fixed
- **Critical**: Created missing `src/App.tsx` — was imported by `main.tsx` but didn't exist
- **Build**: Fixed `vite.config.ts` TypeScript errors (`path` module, `__dirname`)
- **Lint**: Fixed ESLint configuration for TypeScript/JSX parsing
- **Code**: Removed unused imports/variables in `App.tsx` and `HeroSection.tsx`

### Project State (Existing)
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS (dark mode, CSS variables)
- **Animations**: Framer Motion
- **UI**: Radix UI primitives + lucide-react icons
- **Data**: 24 static anime entries in `src/data/anime.ts`
- **Components** (all complete):
  - `Navbar` — Sticky header with search, mobile menu
  - `Footer` — Brand, attribution, copyright
  - `HeroSection` — Featured anime, CTAs, stats strip
  - `FilterBar` — Collapsible filters (genre/studio/year), sort, result count
  - `AnimeCard` — Poster, score, genres, meta, hover animations
  - `AnimeDetailModal` — Full detail view with animations
  - `StatsSection` — Score distribution, genre popularity, studio leaderboard, top 5
- **Hook**: `useAnimeFilter` — Complete filter/sort/search logic
- **Utils**: `cn()`, `formatCompactNumber()`, `clamp()`
- **Config**: Vite, Tailwind, TypeScript, PostCSS, shadcn/ui

### Verified
- `npm run build` — ✅ Passes (production build ~338KB JS, ~31KB CSS)
- `npm run lint` — ✅ Passes (zero errors)

---

## Format
```
## [Version] — YYYY-MM-DD
### Added / Changed / Fixed / Removed
- Description
```

## [Fixes] — 2026-09-15
- Applied fixes to the expanded GAURAVANIME build.
- Removed the duplicate Naruto Shippuden record.
- Fixed MyAnimeList links and added an official metadata link to routed details.
- Updated remaining HTML/README branding.
- Added keyboard-accessible title cards, Netlify security headers, robots.txt, and sitemap.xml.
