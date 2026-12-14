import { useMemo } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  allTitles,
  getNewAdditions,
  getPopular,
  getTopRated,
  getTitlesByType,
} from "@/data/catalog";
import { useLibrary } from "@/contexts/LibraryContext";
import HeroSection from "@/components/anime/HeroSection";
import MomentumRing from "@/components/anime/MomentumRing";
import AnimeSpotlightCard from "@/components/anime/AnimeSpotlightCard";
import PosterImage from "@/components/common/PosterImage";
import SectionHeader from "@/components/common/SectionHeader";
import { displayTitle, genreList, typeLabel } from "@/lib/title";
import type { Title, TitleType } from "@/types";

const formats: Array<{ type: TitleType; label: string }> = [
  { type: "anime", label: "Anime" },
  { type: "manga", label: "Manga" },
  { type: "manhwa", label: "Manhwa" },
  { type: "manhua", label: "Manhua" },
  { type: "novel", label: "Light novels" },
];

export default function HomePage() {
  const { continueItems } = useLibrary();

  const topRated = useMemo(() => getTopRated("anime", 10), []);
  const newAdditions = useMemo(() => getNewAdditions(10), []);
  const reading = useMemo(() => getPopular("manga", 6), []);

  const genres = useMemo(() => {
    const counts = new Map<string, number>();
    for (const title of allTitles) {
      for (const genre of genreList(title)) {
        counts.set(genre, (counts.get(genre) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort(([, a], [, b]) => b - a)
      .slice(0, 14);
  }, []);

  const continueTitles = useMemo(
    () =>
      continueItems
        .slice(0, 6)
        .map((entry) => allTitles.find((title) => title.id === entry.titleId))
        .filter((title): title is Title => Boolean(title)),
    [continueItems]
  );

  const readingFeature = reading[0];
  const readingList = reading.slice(1, 5);

  return (
    <main>
      <HeroSection />

      <MomentumRing />

      <section className="border-b border-border/60">
        <div className="container grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {formats.map(({ type, label }) => (
            <Link
              key={type}
              to={type === "novel" ? "/novels" : `/${type}`}
              className="group flex items-baseline justify-between gap-3 border-t border-border/60 py-5 pr-6 transition-colors first:border-t sm:border-t-0"
            >
              <span className="font-display text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                {label}
              </span>
              <span className="flex items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground">
                {getTitlesByType(type).length}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/30">
        <div className="container py-16 sm:py-24">
          <div className="grid min-w-0 gap-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <h2 className="font-display text-[clamp(2.1rem,1.4rem+2.2vw,3rem)] font-semibold leading-[1.03] tracking-[-0.02em]">
                The canon,
                <br />
                ranked
              </h2>
              <p className="mt-5 max-w-xs text-base leading-relaxed text-muted-foreground">
                The ten anime with the highest scores. The order never changes.
              </p>
              <Link
                to="/anime"
                className="mt-7 inline-flex items-center gap-1.5 border-b border-foreground/30 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                All anime <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ol className="min-w-0 divide-y divide-border/60 border-y border-border/60">
            {topRated.map((title, index) => (
              <li key={title.id}>
                <Link
                  to={`/${title.type}/${title.id}`}
                  className="group flex items-center gap-4 py-4 sm:gap-6"
                >
                  <span className="w-8 shrink-0 font-display text-base tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <PosterImage
                    src={title.image}
                    fallbacks={title.imageFallbacks}
                    alt={displayTitle(title)}
                    className="h-24 w-16 shrink-0 rounded-sm transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                      {displayTitle(title)}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs text-muted-foreground">
                      {[title.year, genreList(title)[0], title.episodes ? `${title.episodes} eps` : null]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-base font-medium tabular-nums text-foreground">
                    {title.score.toFixed(2)}
                  </span>
                </Link>
              </li>
            ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60">
        <div className="container py-14">
          <SectionHeader
            title="New additions"
            description="One title per series, newest first."
            action={
              <Link to="/browse?sort=year" className="text-sm font-semibold text-primary hover:underline">
                All new <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
              </Link>
            }
          />
          <ul className="divide-y divide-border/60 border-y border-border/60">
            {newAdditions.map((title) => (
              <li key={`${title.type}-${title.id}`}>
                <Link
                  to={`/${title.type}/${title.id}`}
                  className="group flex items-baseline gap-4 py-3.5 sm:gap-6"
                >
                  <span className="w-12 shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                    {title.year}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                    {displayTitle(title)}
                  </span>
                  <span className="hidden shrink-0 font-mono text-xs text-muted-foreground sm:block">
                    {[
                      typeLabel(title.type),
                      title.episodes ? `${title.episodes} eps` : null,
                      genreList(title)[0],
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {continueTitles.length > 0 && (
        <section className="container pb-14">
          <SectionHeader
            title="Keep going"
            description="The titles you saved."
            action={
              <Link to="/library" className="text-sm font-semibold text-primary hover:underline">
                Open library <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {continueTitles.map((title) => (
              <AnimeSpotlightCard key={title.id} title={title} />
            ))}
          </div>
        </section>
      )}

      {readingFeature && (
        <section className="container pb-14">
          <SectionHeader
            title="Most read"
            description="The manga with the most readers."
            action={
              <Link to="/manga" className="text-sm font-semibold text-primary hover:underline">
                All manga <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
            <Link
              to={`/${readingFeature.type}/${readingFeature.id}`}
              className="group grid grid-cols-[112px_1fr] items-end gap-5 lg:block"
            >
              <PosterImage
                src={readingFeature.image}
                fallbacks={readingFeature.imageFallbacks}
                alt={displayTitle(readingFeature)}
                className="aspect-[2/3] w-full rounded-sm border border-border/60"
              />
              <div className="lg:mt-4">
                <p className="type-meta">
                  {typeLabel(readingFeature.type)}
                </p>
                <h3 className="mt-1.5 type-section text-foreground transition-colors group-hover:text-primary">
                  {displayTitle(readingFeature)}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {readingFeature.author || "Author unknown"}
                  {readingFeature.chapters ? ` · ${readingFeature.chapters} chapters` : ""}
                </p>
              </div>
            </Link>

            <ul className="divide-y divide-border/60 border-y border-border/60">
              {readingList.map((title) => (
                <li key={title.id}>
                  <Link to={`/${title.type}/${title.id}`} className="group flex items-center gap-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                        {displayTitle(title)}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-xs text-muted-foreground">
                        {[title.author, title.year].filter(Boolean).join(" · ") || typeLabel(title.type)}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-foreground">
                      {title.score.toFixed(1)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="container py-14">
        <SectionHeader title="Genres" description="The number of titles in each genre." />
        <div className="grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-4">
          {genres.map(([genre, count]) => (
            <Link
              key={genre}
              to={`/genre/${encodeURIComponent(genre.toLowerCase())}`}
              className="group flex items-center justify-between border-b border-border/50 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>{genre}</span>
              <span className="font-mono text-xs tabular-nums text-muted-foreground/70">{count}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="pb-10" />
    </main>
  );
}
