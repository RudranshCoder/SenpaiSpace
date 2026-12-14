import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { allTitles } from "@/data/catalog";

export default function Footer() {
  const { user } = useAuth();

  const formatLinks = [
    { label: "Anime", href: "/anime" },
    { label: "Manga", href: "/manga" },
    { label: "Manhwa", href: "/manhwa" },
    { label: "Manhua", href: "/manhua" },
    { label: "Light Novels", href: "/novels" },
  ];

  const discoveryLinks = [
    { label: "Browse Catalogue", href: "/browse" },
    { label: "Top Rated", href: "/browse?sort=score" },
    { label: "Most Popular", href: "/browse?sort=popularity" },
  ];

  const accountLinks = [
    { label: "My Library", href: "/library" },
    { label: user ? "Profile" : "Sign In", href: user ? "/profile" : "/login" },
  ];

  const columns = [
    { title: "Formats", links: formatLinks },
    { title: "Catalogue", links: discoveryLinks },
    { title: "Collection", links: accountLinks },
  ];

  return (
    <footer className="mt-20 border-t border-border/60">
      <div className="container">
        <div className="grid gap-6 border-b border-border/60 py-12 sm:grid-cols-[1.3fr_1fr] sm:items-end">
          <div>
            <p className="type-meta text-primary">Keep exploring</p>
            <p className="type-section mt-3 max-w-md">
              {allTitles.length} stories, one shelf.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            <Link
              to="/browse"
              className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Browse the catalogue <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to={user ? "/library" : "/login"}
              className="inline-flex h-10 items-center rounded-sm border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
            >
              {user ? "Open library" : "Sign in"}
            </Link>
          </div>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label="SenpaiSpace home">
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-primary text-[11px] font-bold text-primary-foreground"
                aria-hidden="true"
              >
                画
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-foreground">
                SenpaiSpace
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Anime, manga, manhwa, manhua and light novels. Save what you watch and read.
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="type-meta">{column.title}</p>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="overflow-hidden border-t border-border/60">
        <div className="container">
          <p
            className="select-none whitespace-nowrap font-display text-[clamp(3rem,12.5vw,11rem)] font-semibold leading-[0.74] tracking-[-0.035em] text-foreground/[0.16]"
            aria-hidden="true"
          >
            SenpaiSpace
          </p>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container flex flex-col gap-3 py-5 normal-case sm:flex-row sm:items-center sm:justify-between">
          <p className="type-meta">© {new Date().getFullYear()} SenpaiSpace</p>
          <p className="type-meta">
            {allTitles.length} titles · Data: MyAnimeList, AniList
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="type-meta inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
