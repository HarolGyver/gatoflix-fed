import db from "@/db.json";
import type { Movie, Movies } from "@/app/types/movie";

/**
 * Fonte de dados local baseada em `db.json`.
 * Usada como fallback resiliente quando `process.env.API_URL` não está configurada
 * ou indisponível (garantindo build estático na Vercel e execução local sem json-server).
 */
export const FEATURED_MOVIES: Movies = db.featured as Movies;
export const CATALOG_MOVIES: Movies = db.movies as Movies;

/** Busca um título por ID numérico, priorizando a lista `featured` antes de `movies`. */
export function findMovieLocally(id: string): Movie | null {
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) {
    return null;
  }

  return (
    FEATURED_MOVIES.find((movie) => movie.id === numericId) ??
    CATALOG_MOVIES.find((movie) => movie.id === numericId) ??
    null
  );
}

export function findFeaturedLocally(id: string): Movie | null {
  const numericId = Number(id);
  if (Number.isFinite(numericId)) {
    const match = FEATURED_MOVIES.find((movie) => movie.id === numericId);
    if (match) {
      return match;
    }
  }
  return FEATURED_MOVIES[0] ?? CATALOG_MOVIES[0] ?? null;
}

export function filterMoviesByGenreLocally(genre: string, limit = 10): Movies {
  const normalized = genre.trim().toLowerCase();
  const filtered = normalized
    ? CATALOG_MOVIES.filter((movie) =>
        movie.genres.some((g) => g.toLowerCase().includes(normalized))
      )
    : CATALOG_MOVIES;

  return filtered.slice(0, limit);
}

export function searchMoviesLocally(
  title = "",
  genre = "",
  limit = 100
): Movies {
  const normalizedTitle = title.trim().toLowerCase();
  const normalizedGenre = genre.trim().toLowerCase();

  return CATALOG_MOVIES.filter((movie) => {
    const matchesTitle =
      !normalizedTitle ||
      movie.title.toLowerCase().includes(normalizedTitle) ||
      movie.description.toLowerCase().includes(normalizedTitle) ||
      movie.castMembers.some((member) =>
        member.toLowerCase().includes(normalizedTitle)
      );

    const matchesGenre =
      !normalizedGenre ||
      movie.genres.some((g) => g.toLowerCase().includes(normalizedGenre));

    return matchesTitle && matchesGenre;
  }).slice(0, limit);
}
