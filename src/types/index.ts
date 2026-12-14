/** Raw anime record in `src/data/anime.ts`, before it becomes a `Title`. */
export interface Anime {
  key: string;
  mal_id: number;
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  image: string;
  imageFallbacks?: string[];
  anilist_id?: number;
  banner?: string;
  source?: string;
  aired?: string;
  popularity?: number;
  score: number;
  year: number | null;
  episodes: number | null;
  status: string;
  genres: string;
  studios: string;
  type: string;
  rating: string;
  season: string | null;
  duration: string;
  synopsis: string;
}

export type TitleType = "anime" | "manga" | "manhwa" | "manhua" | "novel";

export type TitleStatus =
  | "Finished Airing"
  | "Currently Airing"
  | "Not yet aired"
  | "Publishing"
  | "Completed"
  | "On Hold"
  | "Dropped";

export interface Title {
  id: string;
  mal_id: number;
  type: TitleType;
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  image: string;
  imageFallbacks?: string[];
  anilist_id?: number;
  banner?: string;
  score: number;
  year: number | null;
  episodes: number | null;
  chapters: number | null;
  volumes: number | null;
  status: TitleStatus;
  genres: string;
  studios: string;
  author: string;
  rating: string;
  season: string | null;
  duration: string;
  synopsis: string;
  popularity: number;
  source?: string;
  aired?: string;
  published?: string;
}

export type LibraryStatus =
  | "plan_to_watch"
  | "watching"
  | "completed"
  | "on_hold"
  | "dropped"
  | "plan_to_read"
  | "reading";

export interface LibraryEntry {
  titleId: string;
  status: LibraryStatus;
  favorite: boolean;
  userRating: number;
  progress: number;
  totalProgress: number;
  addedAt: string;
  updatedAt: string;
}
