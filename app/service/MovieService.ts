import { cacheLife } from "next/cache";
import {
  CATALOG_MOVIES,
  FEATURED_MOVIES,
  filterMoviesByGenreLocally,
  findFeaturedLocally,
  findMovieLocally,
  searchMoviesLocally,
} from "@/app/data/catalog";
import type { Movie, Movies } from "@/app/types/movie";
import { type RequestOptions, apiRequest } from "./ApiRequest";

/**
 * Camada de serviço de catálogo compatível com Next.js 16 Cache Components (`'use cache'`).
 * Todas as consultas definem `cacheLife("hours")` para permitir pré-renderização rápida
 * e fallback automático para `app/data/catalog.ts` caso não haja API externa ativa.
 */

/** Retorna um filme/série pelo ID (procura em `featured` e `movies`) ou `null`. */
export async function getMovieById(id: string): Promise<Movie | null> {
  "use cache";
  cacheLife("hours");

  const safeId = encodeURIComponent(id);
  const remoteMovie = await apiRequest<Movie>(`movies/${safeId}`);
  if (remoteMovie) {
    return remoteMovie;
  }

  return findMovieLocally(id);
}

export async function getFeaturedMovie(id = "107"): Promise<Movie> {
  "use cache";
  cacheLife("hours");

  const safeId = encodeURIComponent(id);
  const remoteFeatured = await apiRequest<Movie>(`featured/${safeId}`);
  if (remoteFeatured) {
    return remoteFeatured;
  }

  const local = findFeaturedLocally(id);
  if (!local) {
    throw new Error("No featured movie available in catalog.");
  }
  return local;
}

/**
 * Retorna os banners rotativos do Hero principal na ordem exibida na Home.
 * Para incluir/trocar banners, adicione o título em `db.json` e ajuste `heroIds`.
 */
export async function getHeroBanners(): Promise<Movies> {
  "use cache";
  cacheLife("hours");

  const heroIds = ["107", "108", "109"];
  const banners = await Promise.all(heroIds.map((id) => getFeaturedMovie(id)));
  return banners;
}

export async function getFeaturedMovies(limit = 10): Promise<Movies> {
  "use cache";
  cacheLife("hours");

  const remote = await apiRequest<Movies>("featured", {}, { _limit: limit });
  if (remote && remote.length > 0) {
    return remote.slice(0, limit);
  }

  return FEATURED_MOVIES.slice(0, limit);
}

/** Monta uma lista deduplicada de até 10 títulos para a fileira "Brasil: top 10". */
export async function getTopTenSeries(): Promise<Movies> {
  "use cache";
  cacheLife("hours");

  const seen = new Set<number>();
  const combined: Movies = [];

  for (const movie of [...FEATURED_MOVIES, ...CATALOG_MOVIES]) {
    if (!seen.has(movie.id)) {
      seen.add(movie.id);
      combined.push(movie);
    }
    if (combined.length === 10) {
      break;
    }
  }

  return combined;
}

export async function getMoviesByGenre(
  genre: string,
  options?: RequestOptions
): Promise<Movies> {
  "use cache";
  cacheLife("hours");

  const limit = options?._limit ?? 10;
  const remote = await apiRequest<Movies>(
    "movies",
    { genres_like: genre },
    options
  );
  if (remote && remote.length > 0) {
    return remote.slice(0, limit);
  }

  return filterMoviesByGenreLocally(genre, limit);
}

export async function searchMovies(
  title = "",
  genre = "",
  options: RequestOptions = { _limit: 100 }
): Promise<Movies> {
  "use cache";
  cacheLife("hours");

  const limit = options._limit ?? 100;
  const remote = await apiRequest<Movies>(
    "movies",
    {
      title_like: title,
      genres_like: genre,
    },
    options
  );
  if (remote && remote.length > 0) {
    return remote.slice(0, limit);
  }

  return searchMoviesLocally(title, genre, limit);
}

/** Lista de IDs pré-gerados em build via `generateStaticParams` em `/watch/[id]`. */
export async function getStaticMovieIds(): Promise<string[]> {
  "use cache";
  cacheLife("hours");

  const ids = new Set<string>();
  for (const movie of FEATURED_MOVIES) {
    ids.add(String(movie.id));
  }
  for (const movie of CATALOG_MOVIES.slice(0, 24)) {
    ids.add(String(movie.id));
  }
  return [...ids];
}
