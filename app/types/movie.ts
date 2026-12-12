/**
 * Representa um episódio individual exibido no guia de episódios do modal de detalhes
 * e utilizado pelo player (`/watch/[id]?ep=N`).
 */
export type Episode = {
  number: number;
  title: string;
  duration: string;
  synopsis: string;
  thumbnail?: string;
};

/**
 * Modelo principal de filme ou série do catálogo GatoFlix (`db.json` ou API externa).
 * Campos opcionais (`seasons`, `topRank`, `trailerUrl`, `episodes`, etc.) enriquecem
 * o Hero Banner, o modal de detalhes e os selos de qualidade/áudio/classificação.
 */
export type Movie = {
  id: number;
  title: string;
  description: string;
  yearLaunched: string;
  link: string;
  castMembers: string[];
  genres: string[];
  thumbFileURL: string;
  bannerFileURL: string;
  videoFileURL: string;
  rating: string;
  seasons?: number;
  duration?: string;
  maturityRating?: string;
  quality?: string;
  audio?: string;
  topRank?: number;
  tagline?: string;
  trailerUrl?: string;
  episodes?: Episode[];
};

export type Movies = Movie[];
