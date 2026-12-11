import { describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
}));

import {
  getFeaturedMovie,
  getHeroBanners,
  getMovieById,
  getMoviesByGenre,
  getTopTenSeries,
  searchMovies,
} from "@/app/service/MovieService";

describe("MovieService", () => {
  it("returns The Chosen Season 6 as featured hero 107", async () => {
    const featured = await getFeaturedMovie("107");

    expect(featured.id).toBe(107);
    expect(featured.title).toBe("The Chosen");
    expect(featured.yearLaunched).toBe("2026");
    expect(featured.seasons).toBe(6);
    expect(featured.maturityRating).toBe("A16");
    expect(featured.topRank).toBe(5);
    expect(featured.bannerFileURL).toBe("/TheChosen_S6.avif");
    expect(featured.trailerUrl).toBe(
      "https://www.youtube.com/watch?v=Yzs9vTdPeQM"
    );
    expect(featured.episodes).toHaveLength(6);
  });

  it("retrieves The Chosen by id and returns null for unknown ids", async () => {
    const movie = await getMovieById("107");
    expect(movie?.title).toBe("The Chosen");

    const missing = await getMovieById("non-existent-id");
    expect(missing).toBeNull();
  });

  it("filters movies by genre with limit", async () => {
    const dramas = await getMoviesByGenre("Drama", { _limit: 8 });
    expect(dramas.length).toBe(8);
    expect(dramas.every((m) => m.genres.includes("Drama"))).toBe(true);
  });

  it("searches movies by title and genre", async () => {
    const results = await searchMovies("Chosen", "Drama");
    expect(results.some((m) => m.id === 107)).toBe(true);
  });

  it("returns 10 unique titles for Top 10 series", async () => {
    const topTen = await getTopTenSeries();
    expect(topTen).toHaveLength(10);
    expect(new Set(topTen.map((m) => m.id)).size).toBe(10);
  });

  it("returns The Chosen, Dexter, and Breaking Bad as rotating hero banners", async () => {
    const banners = await getHeroBanners();
    expect(banners.map((m) => m.title)).toEqual([
      "The Chosen",
      "Dexter",
      "Breaking Bad",
    ]);
    expect(banners.map((m) => m.bannerFileURL)).toEqual([
      "/TheChosen_S6.avif",
      "/dexter.jpeg",
      "/breaking_bad.webp",
    ]);
  });
});
