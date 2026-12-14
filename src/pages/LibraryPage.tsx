import { useMemo, useState } from "react";
import { Cloud, CloudOff, Heart, Loader2, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { allTitles } from "@/data/catalog";
import { useLibrary } from "@/contexts/LibraryContext";
import EmptyState from "@/components/common/EmptyState";
import LibraryActions from "@/components/common/LibraryActions";
import SectionHeader from "@/components/common/SectionHeader";
import StatBlock from "@/components/common/StatBlock";
import { StatusBadge } from "@/components/common/StatusBadge";
import PosterImage from "@/components/common/PosterImage";
import { displayTitle, plainSynopsis, progressLabel, typeLabel } from "@/lib/title";
import type { LibraryEntry, LibraryStatus, Title } from "@/types";

const tabs: Array<{ label: string; value: LibraryStatus | "all" | "favorites" }> = [
  { label: "All", value: "all" },
  { label: "Watching", value: "watching" },
  { label: "Reading", value: "reading" },
  { label: "Plan to watch", value: "plan_to_watch" },
  { label: "Plan to read", value: "plan_to_read" },
  { label: "Completed", value: "completed" },
  { label: "On hold", value: "on_hold" },
  { label: "Dropped", value: "dropped" },
  { label: "Favorites", value: "favorites" },
];

export default function LibraryPage() {
  const { entries, continueItems, favorites, stats, isSyncing, syncError, storageMode } = useLibrary();
  const [activeTab, setActiveTab] = useState<LibraryStatus | "all" | "favorites">("all");

  const entriesWithTitle = useMemo(() => entries
    .map((entry) => ({ entry, title: allTitles.find((title) => title.id === entry.titleId) }))
    .filter((item): item is { entry: LibraryEntry; title: Title } => Boolean(item.title)), [entries]);

  const visible = useMemo(() => {
    if (activeTab === "favorites") return entriesWithTitle.filter(({ entry }) => entry.favorite);
    if (activeTab === "all") return entriesWithTitle;
    return entriesWithTitle.filter(({ entry }) => entry.status === activeTab);
  }, [activeTab, entriesWithTitle]);

  const totalProgress = entries.reduce((sum, entry) => sum + (entry.progress || 0), 0);
  const totalLength = entries.reduce((sum, entry) => sum + (entry.totalProgress || 0), 0);

  return (
    <main className="container py-12">
      <div className="mb-10">
        <p className="type-meta text-primary">Your collection</p>
        <h1 className="type-page mt-2">Library</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Saved titles, with your progress and ratings.</p>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
        <StatBlock label="Saved titles" value={entries.length} />
        <StatBlock label="Favorites" value={favorites.length} />
        <StatBlock label="In progress" value={continueItems.length} />
        <StatBlock label="Average rating" value={stats.averageRating ? stats.averageRating.toFixed(1) : "—"} />
        <StatBlock label="Progress" value={progressLabel(totalProgress, totalLength || undefined)} />
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button key={tab.value} type="button" onClick={() => setActiveTab(tab.value)} className={`border-b-2 px-1 pb-2 text-xs font-semibold transition-colors ${activeTab === tab.value ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
            {tab.label} <span className="ml-1 tabular-nums opacity-70">{tab.value === "favorites" ? favorites.length : tab.value === "all" ? entries.length : entries.filter((entry) => entry.status === tab.value).length}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <SectionHeader title={tabs.find((tab) => tab.value === activeTab)?.label || "Library"} />
        <div className={`inline-flex items-center gap-2 text-xs ${syncError ? "text-destructive" : "text-muted-foreground"}`} role="status" aria-live="polite">
          {isSyncing ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : syncError ? (
            <CloudOff className="h-3.5 w-3.5" />
          ) : (
            <Cloud className="h-3.5 w-3.5" />
          )}
          {isSyncing
            ? "Syncing your collection..."
            : syncError
              ? syncError
              : storageMode === "cloud"
                ? "Synced to your account"
                : "Stored on this device"}
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState icon="heart" title="No saved titles" description="Use Save on any title page." actionLabel="Browse catalogue" actionHref="/browse" />
      ) : (
        <div className="mt-6 grid gap-5">
          {visible.map(({ entry, title }) => <LibraryRow key={entry.titleId} entry={entry} title={title} />)}
        </div>
      )}
    </main>
  );
}

function LibraryRow({ entry, title }: { entry: LibraryEntry; title: Title }) {
  const { setProgress } = useLibrary();
  const total = entry.totalProgress || title.episodes || title.chapters || 0;
  const isAnime = title.type === "anime";
  const displayName = displayTitle(title);

  return (
    <article className="grid gap-4 border-b border-border/60 pb-5 sm:grid-cols-[92px_1fr] lg:grid-cols-[120px_1fr_auto]">
      <Link to={`/${title.type}/${title.id}`} className="group block overflow-hidden rounded-sm border border-border/40">
        <PosterImage
          src={title.image}
          fallbacks={title.imageFallbacks}
          alt={displayName}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover transition group-hover:scale-105"
        />
      </Link>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="type-meta border border-border px-2 py-0.5">{typeLabel(title.type)}</span>
          <StatusBadge status={title.status} />
          {entry.favorite && <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary"><Heart className="h-3.5 w-3.5 fill-current" /> Favorite</span>}
        </div>
        <Link to={`/${title.type}/${title.id}`} className="mt-2 block text-base font-semibold hover:text-primary">{displayName}</Link>
        <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted-foreground">{plainSynopsis(title.synopsis)}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 font-mono tabular-nums"><Star className="h-3.5 w-3.5 fill-current text-muted-foreground" /> {title.score.toFixed(1)}</span>
          <span>{title.year || "Unknown year"}</span>
          <span>{isAnime ? `${title.episodes || "?"} episodes` : `${title.chapters || "?"} chapters`}</span>
          <span className="font-semibold text-foreground">{progressLabel(entry.progress, total || undefined)} {isAnime ? "watched" : "read"}</span>
        </div>
        {total > 0 && (
          <div className="mt-4 flex items-center gap-3">
            <input type="range" min="0" max={total} value={entry.progress} onChange={(event) => setProgress(title.id, Number(event.target.value))} className="h-2 w-full max-w-xs cursor-pointer accent-primary" aria-label={`${isAnime ? "Episode" : "Chapter"} progress for ${displayName}`} />
            <span className="w-14 text-right text-xs font-semibold tabular-nums">{entry.progress}/{total}</span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3 sm:items-end">
        <LibraryActions title={title} />
        <span className="type-meta normal-case">Added {new Date(entry.addedAt).toLocaleDateString()}</span>
      </div>
    </article>
  );
}
