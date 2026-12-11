export type Episode = {
  number: number;
  title: string;
  duration: string;
  synopsis: string;
  thumbnail?: string;
};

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
