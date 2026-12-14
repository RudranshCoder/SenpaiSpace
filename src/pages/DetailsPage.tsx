import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, BookOpen, CalendarDays, ChevronRight, Clock, ExternalLink, Play, Star, Tv, User } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { allTitles, getPopular, getTopRated } from "@/data/catalog";
import { useLibrary } from "@/contexts/LibraryContext";
import { useShowToast } from "@/contexts/ToastContext";
import EmptyState from "@/components/common/EmptyState";
import GenreChips from "@/components/common/GenreChips";
import SectionHeader from "@/components/common/SectionHeader";
import SkeletonGrid from "@/components/common/SkeletonGrid";
import { StatusBadge } from "@/components/common/StatusBadge";
import AnimeSpotlightCard from "@/components/anime/AnimeSpotlightCard";
import LibraryActions from "@/components/common/LibraryActions";
import PosterImage from "@/components/common/PosterImage";
import { displayTitle, formatYear, genreList, plainSynopsis, progressLabel, typeLabel } from "@/lib/title";
import type { LibraryStatus, TitleType } from "@/types";

export default function DetailsPage() {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const showToast = useShowToast();
  const { addEntry, getEntry, setProgress } = useLibrary();
  const [loading, setLoading] = useState(true);
  const normalizedType = (type as TitleType | undefined) || "anime";
  const title = useMemo(() => allTitles.find((item) => item.id === id && item.type === normalizedType), [id, normalizedType]);
  const entry = title ? getEntry(title.id) : undefined;

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 350);
    return () => window.clearTimeout(timer);
  }, [id, type]);

  const related = useMemo(() => {
    if (!title) return [];
    const sameGenre = allTitles.filter((item) => item.id !== title.id && genreList(item).some((genre) => genreList(title).includes(genre)));
    return [...sameGenre, ...getTopRated(title.type, 12).filter((item) => item.id !== title.id)]
      .filter((item, index, array) => array.findIndex((candidate) => candidate.id === item.id) === index)
      .slice(0, 6);
  }, [title]);

  const recommended = useMemo(() => {
    if (!title) return [];
    return getPopular(title.type, 6).filter((item) => item.id !== title.id);
  }, [title]);

  if (loading) {
    return <main className="container py-12"><SkeletonGrid count={4} /></main>;
  }

  if (!title) {
    return (
      <main className="container py-24">
        <EmptyState
          icon="search"
          title="Title not found"
          description="This title is not in the catalogue."
          actionLabel="Back to catalogue"
          actionHref="/browse"
        />
      </main>
    );
  }

  const displayName = displayTitle(title);
  const totalProgress = entry?.totalProgress || title.episodes || title.chapters || 0;
  const progress = entry?.progress || 0;
  const genres = genreList(title);
  const isAnime = title.type === "anime";
  const initialStatus: LibraryStatus = isAnime ? "plan_to_watch" : "plan_to_read";
  const mediaPath = isAnime ? "anime" : "manga";
  const externalLinks = [
    ...(isAnime
      ? [
          {
            label: "JustWatch",
            href: `https://www.justwatch.com/us/search?q=${encodeURIComponent(displayName)}`,
          },
        ]
      : []),
    ...(title.mal_id
      ? [
          {
            label: "MyAnimeList",
            href: `https://myanimelist.net/${mediaPath}/${title.mal_id}`,
          },
        ]
      : []),
    ...(title.anilist_id
      ? [
          {
            label: "AniList",
            href: `https://anilist.co/${mediaPath}/${title.anilist_id}`,
          },
        ]
      : []),
  ];

  const handleAdd = (status: LibraryStatus) => {
    if (!entry) {
      addEntry(title, { status });
      showToast({ title: "Added to library", description: displayName, variant: "success" });
    }
  };

  const handleProgress = (value: number) => {
    setProgress(title.id, value);
    showToast({ title: "Progress updated", description: progressLabel(value, totalProgress), variant: "info" });
  };

  const meta = [
    {
      icon: isAnime ? Tv : BookOpen,
      text: title.episodes ? `${title.episodes} episodes` : title.chapters ? `${title.chapters} chapters` : "Length unknown",
    },
    title.volumes ? { icon: BookOpen, text: `${title.volumes} volumes` } : null,
    title.author ? { icon: User, text: title.author } : null,
    title.duration ? { icon: Clock, text: title.duration } : null,
    title.aired ? { icon: CalendarDays, text: title.aired } : null,
  ].filter(Boolean) as Array<{ icon: typeof Tv; text: string }>;

  return (
    <main>
      <section className="border-b border-border/60">
        <div className="container py-8 lg:py-12">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>

          <div className="grid gap-6 sm:grid-cols-[180px_1fr] sm:gap-10 lg:grid-cols-[240px_1fr]">
            <div className="mx-auto w-[160px] shrink-0 sm:mx-0 sm:w-full">
              <div className="overflow-hidden rounded-sm border border-border/60 bg-card">
                <PosterImage
                  src={title.image}
                  fallbacks={title.imageFallbacks}
                  alt={displayName}
                  loading="eager"
                  className="aspect-[2/3] w-full"
                />
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={title.status} />
                <span className="type-meta border border-border px-2 py-0.5">
                  {typeLabel(title.type)}
                </span>
                {title.year && (
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">{formatYear(title.year)}</span>
                )}
                <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-foreground">
                  <Star className="h-3 w-3 fill-current" /> {title.score.toFixed(2)}
                </span>
              </div>

              <h1 className="type-page mt-3">
                {displayName}
              </h1>
              {title.title_japanese && (
                <p className="mt-1.5 text-sm text-muted-foreground">{title.title_japanese}</p>
              )}

              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">{plainSynopsis(title.synopsis)}</p>

              <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
                {meta.map(({ icon: Icon, text }) => (
                  <div key={text} className="inline-flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" />
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <LibraryActions title={title} onStatusChange={handleAdd} />
                {!entry && (
                  <button
                    onClick={() => handleAdd(initialStatus)}
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/60"
                  >
                    <Play className="h-4 w-4 fill-current" /> {isAnime ? "Start watching" : "Start reading"}
                  </button>
                )}
              </div>

              {externalLinks.length > 0 && (
                <div className="mt-6 border-t border-border/60 pt-4">
                  <p className="type-meta">{isAnime ? "Where to watch" : "Where to read"}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {externalLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                      >
                        {link.label} <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10">
        <SectionHeader title="Genres" />
        <GenreChips genres={genres} limit={12} />
      </section>

      {entry && (
        <section className="container pb-6">
          <div className="grid gap-4 border-y border-border/60 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="type-meta">Your progress</p>
              <p className="mt-1 font-display text-lg font-semibold">
                {progressLabel(progress, totalProgress)} {isAnime ? "episodes" : "chapters"} completed
              </p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max={totalProgress || 0}
                value={progress}
                onChange={(event) => handleProgress(Number(event.target.value))}
                className="h-1.5 w-48 cursor-pointer accent-primary"
                aria-label={`${isAnime ? "Episode" : "Chapter"} progress`}
              />
              <span className="w-14 text-right text-sm font-semibold tabular-nums">{progress}</span>
            </div>
          </div>
        </section>
      )}

      <section className="container py-10">
        <SectionHeader title="You may also like" description="Titles that share a genre." />
        {related.length === 0 ? (
          <EmptyState title="No related titles" description="Nothing else shares a genre with this title." />
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {related.map((item) => (
              <AnimeSpotlightCard key={`${item.type}-${item.id}`} title={item} />
            ))}
          </div>
        )}
      </section>

      <section className="container pb-24 pt-6">
        <SectionHeader
          title="Popular in this format"
          action={
            <Link to={`/browse?type=${title.type}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              Browse all {title.type}s <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          }
        />
        {recommended.length === 0 ? (
          <EmptyState title="No more titles" description="This format has no other titles to show." />
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {recommended.map((item) => (
              <AnimeSpotlightCard key={item.id} title={item} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
