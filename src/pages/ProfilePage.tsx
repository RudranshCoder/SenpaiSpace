import { useEffect, useMemo, useState } from "react";
import { CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { allTitles } from "@/data/catalog";
import { useLibrary } from "@/contexts/LibraryContext";
import EmptyState from "@/components/common/EmptyState";
import PosterImage from "@/components/common/PosterImage";
import SectionHeader from "@/components/common/SectionHeader";
import StatBlock from "@/components/common/StatBlock";
import AnimeSpotlightCard from "@/components/anime/AnimeSpotlightCard";
import { displayTitle, progressLabel } from "@/lib/title";

const PROFILE_KEY = "gauravanime:profile";

export default function ProfilePage() {
  const { entries, favorites, continueItems, stats } = useLibrary();
  const [username, setUsername] = useState("Gaurav");
  const [bio, setBio] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PROFILE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { username?: string; bio?: string };
      if (parsed.username) setUsername(parsed.username);
      if (parsed.bio) setBio(parsed.bio);
    } catch {
      // A damaged profile record falls back to the defaults above.
    }
  }, []);

  const recent = useMemo(() => entries.slice(0, 6), [entries]);
  const completed = useMemo(() => entries.filter((entry) => entry.status === "completed"), [entries]);
  const totalProgress = entries.reduce((sum, entry) => sum + entry.progress, 0);
  const totalLength = entries.reduce((sum, entry) => sum + entry.totalProgress, 0);

  const handleSave = () => {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify({ username, bio }));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  return (
    <main className="container py-12">
      <header className="grid gap-6 border-b border-border/60 pb-8 sm:grid-cols-[auto_1fr_auto] sm:items-end">
        <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-primary font-display text-xl font-bold text-primary-foreground">
          {username.charAt(0).toUpperCase() || "G"}
        </div>
        <div>
          <p className="type-meta text-primary">Your profile</p>
          <h1 className="type-page mt-2">{username || "Your profile"}</h1>
          {bio && <p className="mt-2 max-w-xl text-sm text-muted-foreground">{bio}</p>}
        </div>
        <p className="type-meta inline-flex items-center gap-1.5 normal-case">
          <CalendarDays className="h-3.5 w-3.5" /> Stored in this browser
        </p>
      </header>

      <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
        <StatBlock label="Library" value={entries.length} />
        <StatBlock label="Favorites" value={favorites.length} />
        <StatBlock label="Completed" value={completed.length} />
        <StatBlock label="Progress" value={progressLabel(totalProgress, totalLength || undefined)} />
      </div>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div>
          <SectionHeader title="Profile details" description="Saved only on this device." />
          <label htmlFor="profile-name" className="type-meta mb-2 block">
            Display name
          </label>
          <input
            id="profile-name"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="mb-4 w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary/60"
          />
          <label htmlFor="profile-bio" className="type-meta mb-2 block">
            Bio
          </label>
          <textarea
            id="profile-bio"
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            rows={4}
            className="mb-4 w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary/60"
          />
          <button
            onClick={handleSave}
            className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {saved ? "Saved" : "Save profile"}
          </button>
        </div>

        <div>
          <SectionHeader title="Recent activity" description="The last six titles you changed." />
          {recent.length === 0 ? (
            <EmptyState
              icon="heart"
              title="No activity yet"
              description="Save a title and it shows here."
              actionLabel="Browse catalogue"
              actionHref="/browse"
            />
          ) : (
            <ul className="divide-y divide-border/60 border-y border-border/60">
              {recent.map((entry) => {
                const title = allTitles.find((item) => item.id === entry.titleId);
                if (!title) return null;
                return (
                  <li key={entry.titleId}>
                    <Link to={`/${title.type}/${title.id}`} className="group flex items-center gap-4 py-3">
                      <PosterImage
                        src={title.image}
                        fallbacks={title.imageFallbacks}
                        alt={displayTitle(title)}
                        loading="lazy"
                        className="h-14 w-10 rounded-sm"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                          {displayTitle(title)}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Updated {new Date(entry.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="type-meta shrink-0">
                        {entry.status.replace(/_/g, " ")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="py-12">
        <SectionHeader title="Favorites" />
        {favorites.length === 0 ? (
          <EmptyState
            icon="heart"
            title="No favorites yet"
            description="Mark a title as a favorite to see it here."
            actionLabel="Explore titles"
            actionHref="/browse"
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {favorites.map((entry) => {
              const title = allTitles.find((item) => item.id === entry.titleId);
              return title ? <AnimeSpotlightCard key={entry.titleId} title={title} /> : null;
            })}
          </div>
        )}
      </section>

      <section className="pb-24">
        <SectionHeader title="Reading and watching" />
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
          <StatBlock label="Average rating" value={stats.averageRating ? `${stats.averageRating.toFixed(1)} / 10` : "Not rated"} />
          <StatBlock label="Total progress" value={progressLabel(totalProgress, totalLength || undefined)} />
          <StatBlock label="In progress" value={continueItems.length} />
        </div>
      </section>
    </main>
  );
}
