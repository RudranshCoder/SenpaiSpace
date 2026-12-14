import type { Title, TitleType } from "@/types";

export function displayTitle(
  title: Pick<Title, "title" | "title_english">
): string {
  return title.title_english || title.title;
}

/**
 * Series name, without the season or part suffix, for de-duplication.
 * "Haikyu!! 2nd Season" and "Haikyu!!" both become "haikyu".
 */
export function seriesKey(
  title: Pick<Title, "title" | "title_english">
): string {
  const name = displayTitle(title)
    // "Demon Slayer -Kimetsu no Yaiba- The Movie" -> "Demon Slayer"
    .replace(/\s+[-–—].*$/, "")
    .trim();

  // Cut a subtitle after a colon, but keep short prefixes such as "Re:ZERO".
  const colon = name.indexOf(":");
  const series = colon > 3 ? name.slice(0, colon) : name;

  return series
    .toLowerCase()
    .replace(/\b(season|cour|part)\s*\d+\b/g, " ")
    .replace(/\b\d+(st|nd|rd|th)\s+season\b/g, " ")
    .replace(/\b(final season|the movie|movie|ova|ona|specials?)\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/([a-z])\1+$/, "$1");
}

export function genreList(title: Pick<Title, "genres">): string[] {
  return title.genres
    .split("|")
    .map((genre) => genre.trim())
    .filter(Boolean);
}

export function plainSynopsis(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\(Source:[^)]*\)/gi, "")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function typeLabel(type: TitleType): string {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export function formatYear(year: number | null): string {
  return year === null ? "Unknown" : String(year);
}

export function isReadingType(type: TitleType): boolean {
  return type !== "anime";
}

export function progressLabel(
  progress: number,
  totalProgress: number | null | undefined
): string {
  if (totalProgress === null || totalProgress === undefined || totalProgress <= 0) {
    return String(progress);
  }

  return `${progress}/${totalProgress}`;
}
