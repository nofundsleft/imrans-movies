const API_KEY = process.env.TMDB_API_KEY || '8265bd1679663a7ea12ac168da84d2e8';
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMG_BASE = 'https://image.tmdb.org/t/p';

export type MediaType = 'movie' | 'tv';

export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  release_date: string;
  vote_average: number;
  genre_ids?: number[];
  genres?: Genre[];
  runtime?: number;
  tagline?: string;
  status?: string;
}

export interface TVShow {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  first_air_date: string;
  vote_average: number;
  number_of_seasons?: number;
  seasons?: Season[];
  tagline?: string;
  status?: string;
  genres?: Genre[];
}

export interface Season {
  id: number;
  season_number: number;
  name: string;
  episode_count: number;
  air_date: string;
}

export interface Episode {
  id: number;
  episode_number: number;
  name: string;
  overview: string;
  air_date: string;
  still_path: string | null;
  runtime?: number;
}

export interface SeasonDetails {
  episodes: Episode[];
  season_number: number;
  name: string;
}

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set('api_key', API_KEY);
  for (const [key, val] of Object.entries(params)) {
    url.searchParams.set(key, val);
  }
  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`TMDB ${res.status}: ${endpoint}`);
  return res.json();
}

export async function getTrending(type: MediaType) {
  return tmdbFetch<{ results: (Movie | TVShow)[] }>(`/trending/${type}/week`);
}

export async function getPopular(type: MediaType) {
  return tmdbFetch<{ results: (Movie | TVShow)[] }>(`/${type}/popular`);
}

export async function searchMedia(query: string, type: MediaType) {
  return tmdbFetch<{ results: (Movie | TVShow)[]; total_results: number }>(
    `/search/${type}`,
    { query }
  );
}

export async function getMovieDetails(id: string) {
  return tmdbFetch<Movie>(`/movie/${id}`);
}

export async function getTVDetails(id: string) {
  return tmdbFetch<TVShow>(`/tv/${id}`);
}

export async function getSeasonDetails(tvId: string, seasonNumber: number) {
  return tmdbFetch<SeasonDetails>(`/tv/${tvId}/season/${seasonNumber}`);
}

export function getTitle(item: Movie | TVShow): string {
  return 'title' in item ? item.title : item.name;
}

export function getYear(item: Movie | TVShow): string {
  const date = 'release_date' in item ? item.release_date : item.first_air_date;
  return date ? date.slice(0, 4) : '';
}
