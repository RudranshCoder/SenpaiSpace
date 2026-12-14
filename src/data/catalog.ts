import { animeList } from "./anime";
import { readingCatalog } from "./reading";
import { seriesKey } from "@/lib/title";
import type { Title, TitleType } from "@/types";

function posterFallbacks(image: string): string[] {
  const standard = image.replace(/l\.jpg$/, ".jpg");
  const large = image.endsWith(".jpg") && !image.endsWith("l.jpg")
    ? image.replace(/\.jpg$/, "l.jpg")
    : image;
  return Array.from(new Set([standard, large])).filter((source) => source !== image);
}

export const animeCatalog: Title[] = [
  ...animeList.map((a) => ({
    id: String(a.mal_id),
    mal_id: a.mal_id,
    type: "anime" as const,
    title: a.title,
    title_english: a.title_english,
    title_japanese: a.title_japanese,
    image: a.image,
    imageFallbacks: a.imageFallbacks?.length ? a.imageFallbacks : posterFallbacks(a.image),
    anilist_id: a.anilist_id,
    banner: a.banner,
    score: a.score,
    year: a.year,
    episodes: a.episodes,
    chapters: null,
    volumes: null,
    status: a.status as Title["status"],
    genres: a.genres,
    studios: a.studios,
    author: "",
    rating: a.rating,
    season: a.season,
    duration: a.duration,
    synopsis: a.synopsis,
    popularity: a.popularity ?? a.mal_id,
  })),
];

export const allTitles: Title[] = [...animeCatalog, ...readingCatalog];

export function getTitlesByType(type: TitleType): Title[] {
  return allTitles.filter((title) => title.type === type);
}

/** Newest anime first, one title per series, so the name is true. */
export function getNewAdditions(limit = 10): Title[] {
  const seen = new Set<string>();

  return getTitlesByType("anime")
    .filter((title) => (title.year ?? 0) > 0)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || b.score - a.score)
    .filter((title) => {
      const key = seriesKey(title);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit);
}

export function getTopRated(type?: TitleType, limit = 12): Title[] {
  return getTitlesByType(type || "anime")
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function getPopular(type?: TitleType, limit = 12): Title[] {
  return getTitlesByType(type || "anime")
    .sort((a, b) => a.popularity - b.popularity)
    .slice(0, limit);
}
