import React, { memo } from "react";
import { Bookmark, BookmarkCheck, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useLibrary } from "@/contexts/LibraryContext";
import { useShowToast } from "@/contexts/ToastContext";
import PosterImage from "@/components/common/PosterImage";
import { cn } from "@/lib/utils";
import type { Title } from "@/types";
import { displayTitle, isReadingType } from "@/lib/title";

interface AnimeSpotlightCardProps {
  title: Title;
}

const AnimeSpotlightCard = ({ title }: AnimeSpotlightCardProps) => {
  const showToast = useShowToast();
  const { addEntry, removeEntry, getEntry } = useLibrary();
  const entry = getEntry(title.id);
  const displayName = displayTitle(title);
  const reading = isReadingType(title.type);

  const handleQuickToggle = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (!entry) {
      addEntry(title, {
        status: reading ? "plan_to_read" : "plan_to_watch",
      });
      showToast({
        title: "Saved to library",
        description: displayName,
        variant: "success",
      });
    } else {
      removeEntry(title.id);
      showToast({
        title: "Removed from library",
        description: displayName,
        variant: "info",
      });
    }
  };

  const lengthText = title.episodes
    ? `${title.episodes} eps`
    : title.chapters
      ? `${title.chapters} ch`
      : title.volumes
        ? `${title.volumes} vol`
        : null;

  const lead = reading ? title.author : title.year ? String(title.year) : null;
  const meta = [lead, lengthText].filter((part): part is string => Boolean(part));

  return (
    <article className="group flex min-w-0 flex-col">
      <div className="relative">
        <Link
          to={`/${title.type}/${title.id}`}
          aria-label={`View ${displayName}`}
          className="block aspect-[2/3] overflow-hidden rounded-sm border border-border/40 bg-card"
        >
          <PosterImage
            src={title.image}
            fallbacks={title.imageFallbacks}
            alt={displayName}
            loading="lazy"
            className="h-full w-full object-cover opacity-95 transition-opacity duration-300 group-hover:opacity-100"
          />
        </Link>

        <button
          type="button"
          onClick={handleQuickToggle}
          aria-label={
            entry
              ? `Remove ${displayName} from library`
              : `Add ${displayName} to library`
          }
          title={entry ? "In library" : "Save to library"}
          className={cn(
            "absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-sm border transition-opacity",
            entry
              ? "border-primary/60 bg-background/90 text-primary opacity-100"
              : "border-border/70 bg-background/90 text-foreground opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
          )}
        >
          {entry ? (
            <BookmarkCheck className="h-3.5 w-3.5" />
          ) : (
            <Bookmark className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      <div className="mt-2.5 min-w-0">
        <Link
          to={`/${title.type}/${title.id}`}
          className="min-h-[2.75em] text-sm font-medium leading-snug text-foreground line-clamp-2 transition-colors group-hover:text-primary"
        >
          {displayName}
        </Link>

        <p className="mt-1 flex items-center gap-2 truncate font-mono text-xs text-muted-foreground">
          <span className="truncate">{meta.length > 0 ? meta.join(" · ") : "Unranked"}</span>
          <span className="inline-flex shrink-0 items-center gap-0.5 tabular-nums">
            <Star className="h-2.5 w-2.5 fill-current" />
            {title.score.toFixed(1)}
          </span>
        </p>
      </div>
    </article>
  );
};

export default memo(AnimeSpotlightCard, (prev, next) => prev.title.id === next.title.id);
