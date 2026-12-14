import { useEffect, useMemo, useState } from "react";
import { ArrowDownAZ, ArrowUpAZ, ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { allTitles } from "@/data/catalog";
import EmptyState from "@/components/common/EmptyState";
import GenreChips from "@/components/common/GenreChips";
import AnimeSpotlightCard from "@/components/anime/AnimeSpotlightCard";
import TypeTabs from "@/components/common/TypeTabs";
import { displayTitle, genreList } from "@/lib/title";
import type { TitleType } from "@/types";

const typeOptions: Array<{ value: TitleType | "all"; label: string }> = [
  { value: "all", label: "All formats" },
  { value: "anime", label: "Anime" },
  { value: "manga", label: "Manga" },
  { value: "manhwa", label: "Manhwa" },
  { value: "manhua", label: "Manhua" },
  { value: "novel", label: "Novels" },
];

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const { genre: routeGenre = "" } = useParams();
  const navigate = useNavigate();
  const pathType = location.pathname.split("/").filter(Boolean)[0] || "";
  const routeType = pathType === "novels" ? "novel" : (["anime", "manga", "manhwa", "manhua", "novel"].includes(pathType) ? (pathType as TitleType) : "");
  const type = (routeType as TitleType | null) || (params.get("type") as TitleType | null) || "all";
  const selectedGenre = routeGenre.replace(/-/g, " ");

  const query = params.get("q") || "";
  const sort = params.get("sort") || "score";
  const direction = params.get("dir") === "asc" ? "asc" : "desc";

  const [queryInput, setQueryInput] = useState(query);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setQueryInput(query);
  }, [query]);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const selectType = (value: TitleType | "all") => {
    const base = value === "all" ? "/browse" : value === "novel" ? "/novels" : `/${value}`;
    const next = new URLSearchParams(params);
    next.delete("type");
    const search = next.toString();
    navigate(search ? `${base}?${search}` : base);
  };

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setParam("q", queryInput.trim());
  };

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = allTitles.filter((title) => {
      if (type !== "all" && title.type !== type) return false;
      if (selectedGenre && !genreList(title).some((item) => item.toLowerCase() === selectedGenre.toLowerCase())) return false;
      if (normalized) {
        const haystack = [title.title, title.title_english, title.title_japanese, title.author, ...genreList(title)]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalized)) return false;
      }
      return true;
    });

    return result.sort((a, b) => {
      let comparison = 0;
      if (sort === "title") comparison = displayTitle(a).localeCompare(displayTitle(b));
      if (sort === "year") comparison = (a.year || 0) - (b.year || 0);
      if (sort === "popularity") comparison = a.popularity - b.popularity;
      if (sort === "episodes") comparison = (a.episodes || a.chapters || 0) - (b.episodes || b.chapters || 0);
      if (sort === "score") comparison = a.score - b.score;
      return direction === "asc" ? comparison : -comparison;
    });
  }, [direction, query, selectedGenre, sort, type]);

  const activeType = type || "all";
  const filterCount = Number(Boolean(query)) + Number(Boolean(selectedGenre)) + Number(sort !== "score" || direction !== "desc");

  return (
    <main className="container py-12">
      <header className="mb-8 border-b border-border/60 pb-8">
        <p className="type-meta text-primary">Catalogue</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h1 className="type-page">
            {selectedGenre ? selectedGenre : typeOptions.find((option) => option.value === activeType)?.label || "All titles"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "title" : "titles"}
          </p>
        </div>
      </header>

      <div className="mb-6">
        <TypeTabs active={activeType} />
      </div>

      <div className="flex flex-col gap-3 border-b border-border/60 pb-4 sm:flex-row sm:items-center">
        <form onSubmit={submitSearch} className="flex flex-1 items-center gap-3 border border-border bg-card px-3 py-2">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            value={queryInput}
            onChange={(event) => setQueryInput(event.target.value)}
            placeholder="Search by title, author, or genre"
            aria-label="Search the catalogue"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
          />
          {queryInput && (
            <button
              type="button"
              onClick={() => {
                setQueryInput("");
                setParam("q", "");
              }}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              Clear
            </button>
          )}
        </form>

        <button
          type="button"
          onClick={() => setFiltersOpen((value) => !value)}
          aria-expanded={filtersOpen}
          className="inline-flex items-center justify-center gap-2 border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground/30 sm:min-w-[160px]"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {filterCount > 0 && <span className="text-primary">{filterCount}</span>}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${filtersOpen ? "rotate-180" : ""}`} />
        </button>
      </div>

      {filtersOpen && (
        <div className="mt-4 grid gap-6 border-b border-border/60 pb-5 sm:grid-cols-2">
          <div>
            <p className="type-meta mb-2">Format</p>
            <div className="flex flex-wrap gap-1.5">
              {typeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => selectType(option.value)}
                  className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeType === option.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="type-meta mb-2">Sort by</p>
            <div className="flex flex-wrap items-center gap-1.5">
              <select
                value={sort}
                onChange={(event) => setParam("sort", event.target.value)}
                className="h-9 border border-border bg-card px-3 text-xs font-semibold text-foreground outline-none focus:border-primary/50"
              >
                <option value="score">Score</option>
                <option value="year">Year</option>
                <option value="title">Title</option>
                <option value="popularity">Popularity</option>
                <option value="episodes">Length</option>
              </select>
              <button
                type="button"
                onClick={() => setParam("dir", direction === "asc" ? "desc" : "asc")}
                className="inline-flex h-9 items-center gap-1.5 border border-border bg-card px-3 text-xs font-semibold text-foreground"
              >
                {direction === "asc" ? <ArrowUpAZ className="h-3.5 w-3.5" /> : <ArrowDownAZ className="h-3.5 w-3.5" />}
                {direction === "asc" ? "Ascending" : "Descending"}
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedGenre && (
        <div className="mt-6">
          <GenreChips genres={[selectedGenre]} limit={1} />
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon="search"
            title="Nothing matches"
            description="Try a shorter search, another genre, or a different format."
            actionLabel="Clear filters"
            actionHref="/browse"
          />
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {filtered.map((title) => (
            <AnimeSpotlightCard key={`${title.type}-${title.id}`} title={title} />
          ))}
        </div>
      )}
    </main>
  );
}
