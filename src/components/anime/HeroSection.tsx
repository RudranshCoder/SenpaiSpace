import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bookmark, BookmarkCheck, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { animeCatalog } from "@/data/catalog";
import { useLibrary } from "@/contexts/LibraryContext";
import { useShowToast } from "@/contexts/ToastContext";
import PosterImage from "@/components/common/PosterImage";
import { cn } from "@/lib/utils";
import { displayTitle, genreList, plainSynopsis } from "@/lib/title";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const { addEntry, removeEntry, getEntry } = useLibrary();
  const showToast = useShowToast();

  const slides = useMemo(() => {
    const withBanners = animeCatalog
      .filter((title) => Boolean(title.banner))
      .sort((a, b) => b.score - a.score);

    const seen = new Set<string>();
    const unique: typeof animeCatalog = [];
    for (const item of withBanners) {
      const base = displayTitle(item).split(":")[0].trim().toLowerCase();
      if (seen.has(base)) continue;
      seen.add(base);
      unique.push(item);
      if (unique.length === 5) break;
    }

    return unique.length > 0 ? unique : animeCatalog.slice(0, 5);
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [bannerFallback, setBannerFallback] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (shouldReduceMotion || paused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [paused, shouldReduceMotion, slides.length]);

  const current = slides[activeIndex] ?? slides[0];
  if (!current) return null;

  const entry = getEntry(current.id);
  const titleText = displayTitle(current);
  const genres = genreList(current).slice(0, 3);
  const backdropUrl =
    current.banner && !bannerFallback[current.id] ? current.banner : current.image;

  const handleLibraryToggle = () => {
    if (entry) {
      removeEntry(current.id);
      showToast({
        title: "Removed from library",
        description: titleText,
        variant: "info",
      });
    } else {
      addEntry(current, { status: "plan_to_watch" });
      showToast({
        title: "Added to library",
        description: titleText,
        variant: "success",
      });
    }
  };

  return (
    <section
      className="relative border-b border-border bg-background overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured anime spotlight"
    >
      <div className="relative flex min-h-[460px] items-end sm:min-h-[520px] lg:min-h-[580px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.25 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={backdropUrl}
              alt=""
              aria-hidden="true"
              onError={() =>
                setBannerFallback((prev) => ({ ...prev, [current.id]: true }))
              }
              className={cn(
                "h-full w-full object-cover object-center",
                bannerFallback[current.id] && "blur-sm scale-105 opacity-45"
              )}
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/10"
              aria-hidden="true"
            />
          </motion.div>
        </AnimatePresence>

        <div className="container relative z-10 py-6 sm:py-9 lg:py-14">
          <div className="grid gap-5 sm:gap-8 lg:grid-cols-[1fr_280px] lg:items-end">
            <div className="max-w-2xl">
              {current.title_japanese && (
                <p className="text-sm font-medium text-foreground/75 mb-2">
                  {current.title_japanese}
                </p>
              )}

              <h1 key={current.id} className="type-hero text-balance motion-fade-up">
                {titleText}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-foreground">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {current.score.toFixed(2)}
                </span>
                {current.year && <span className="tabular-nums">{current.year}</span>}
                {current.episodes && (
                  <span className="tabular-nums">
                    {current.episodes} {current.episodes === 1 ? "episode" : "episodes"}
                  </span>
                )}
                {current.studios && <span>{current.studios.split("|")[0].trim()}</span>}
              </div>

              <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-foreground/80 sm:mt-4 sm:line-clamp-3 sm:text-base">
                {plainSynopsis(current.synopsis)}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
                {genres.map((genre) => (
                  <Link
                    key={genre}
                    to={`/genre/${encodeURIComponent(genre.toLowerCase())}`}
                    className="px-2.5 py-1 rounded-sm border border-border/80 bg-background/70 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
                  >
                    {genre}
                  </Link>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7">
                <Link
                  to={`/${current.type}/${current.id}`}
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  View Title
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={handleLibraryToggle}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors",
                    entry
                      ? "border-primary/60 bg-primary/15 text-foreground"
                      : "border-border bg-background/80 text-foreground hover:border-foreground/50"
                  )}
                >
                  {entry ? (
                    <>
                      <BookmarkCheck className="h-4 w-4 text-primary" />
                      Saved
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4" />
                      Save
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-border/80 pt-3 lg:block lg:space-y-1.5 lg:overflow-visible lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0"
              role="tablist"
              aria-label="Featured spotlight selector"
            >
              {slides.map((slide, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "flex shrink-0 items-center gap-2 rounded-sm border p-1.5 text-left transition-colors lg:w-full lg:gap-3 lg:p-2",
                      selected
                        ? "border-primary/60 bg-card/90 text-foreground"
                        : "border-transparent bg-background/40 text-muted-foreground hover:text-foreground hover:bg-card/60"
                    )}
                  >
                    <span className="w-5 shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                      0{idx + 1}
                    </span>
                    <PosterImage
                      src={slide.image}
                      fallbacks={slide.imageFallbacks}
                      alt=""
                      loading="eager"
                      className="h-10 w-7 shrink-0 rounded-sm"
                    />
                    <div className="hidden min-w-0 flex-1 sm:block">
                      <p className="truncate text-xs font-semibold">
                        {displayTitle(slide)}
                      </p>
                      <p className="type-meta tabular-nums normal-case">
                        {slide.year || "Archive"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
