import { Bookmark, Heart, Star, Trash2 } from "lucide-react";
import { useLibrary } from "@/contexts/LibraryContext";
import { useShowToast } from "@/contexts/ToastContext";
import { cn } from "@/lib/utils";
import type { LibraryStatus, Title } from "@/types";

interface LibraryActionsProps {
  title: Title;
  onStatusChange?: (status: LibraryStatus) => void;
}

const animeStatuses: LibraryStatus[] = [
  "plan_to_watch",
  "watching",
  "completed",
  "on_hold",
  "dropped",
];
const readingStatuses: LibraryStatus[] = [
  "plan_to_read",
  "reading",
  "completed",
  "on_hold",
  "dropped",
];

function formatStatus(status: LibraryStatus): string {
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function LibraryActions({
  title,
  onStatusChange,
}: LibraryActionsProps) {
  const { getEntry, addEntry, removeEntry, toggleFavorite, updateStatus, setRating } =
    useLibrary();
  const showToast = useShowToast();
  const entry = getEntry(title.id);
  const statuses = title.type === "anime" ? animeStatuses : readingStatuses;
  const titleName = title.title_english || title.title;

  const handleAddDefault = () => {
    const defaultStatus: LibraryStatus =
      title.type === "anime" ? "plan_to_watch" : "plan_to_read";
    if (onStatusChange) {
      onStatusChange(defaultStatus);
    } else {
      addEntry(title, { status: defaultStatus });
      showToast({
        title: "Added to library",
        description: titleName,
        variant: "success",
      });
    }
  };

  const handleRemove = () => {
    removeEntry(title.id);
    showToast({
      title: "Removed from library",
      description: titleName,
      variant: "info",
    });
  };

  const handleStatus = (status: LibraryStatus) => {
    updateStatus(title.id, status);
    onStatusChange?.(status);
    showToast({
      title: "Status updated",
      description: `${titleName} — ${formatStatus(status)}`,
      variant: "success",
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {entry ? (
        <>
          <select
            value={entry.status}
            onChange={(event) => handleStatus(event.target.value as LibraryStatus)}
            className="h-9 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground focus:outline-none focus:border-foreground/40"
            aria-label="Library status"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {formatStatus(status)}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => toggleFavorite(title.id)}
            className={cn(
              "inline-flex items-center gap-1.5 h-9 px-3 rounded-md border text-xs font-medium transition-colors",
              entry.favorite
                ? "border-primary/60 bg-primary/15 text-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            <Heart
              className={cn(
                "h-3.5 w-3.5",
                entry.favorite && "fill-primary text-primary"
              )}
            />
            {entry.favorite ? "Favorited" : "Favorite"}
          </button>

          <div
            className="inline-flex items-center gap-0.5 h-9 px-2.5 rounded-md border border-border bg-card"
            aria-label="Your rating"
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  const rating = entry.userRating === value * 2 ? 0 : value * 2;
                  setRating(title.id, rating);
                  showToast({
                    title: "Rating updated",
                    description: rating ? `${rating}/10` : "Rating cleared",
                    variant: "info",
                  });
                }}
                aria-label={`Rate ${value * 2} out of 10`}
                className={cn(
                  "p-1 transition-colors",
                  entry.userRating >= value * 2
                    ? "text-primary"
                    : "text-muted-foreground/60 hover:text-primary"
                )}
              >
                <Star
                  className={cn(
                    "h-3.5 w-3.5",
                    entry.userRating >= value * 2 && "fill-current"
                  )}
                />
              </button>
            ))}
            {entry.userRating > 0 && (
              <span className="ml-1.5 font-mono text-xs font-medium tabular-nums text-foreground">
                {entry.userRating}/10
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-border bg-card text-xs font-medium text-muted-foreground hover:text-destructive-foreground hover:border-destructive/50 hover:bg-destructive/15 transition-colors"
            aria-label="Remove from library"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={handleAddDefault}
          className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          <Bookmark className="h-4 w-4" />
          Add to Library
        </button>
      )}
    </div>
  );
}
