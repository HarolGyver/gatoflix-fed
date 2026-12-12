"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import type { Movies } from "@/app/types/movie";
import { CarouselTrack } from "./CarouselTrack";
import { MovieCard } from "./MovieCard";

type MovieRowProps = {
  sectionTitle: string;
  genreSlug?: string;
  movies: Movies;
  showRanks?: boolean;
};

/**
 * Fileira de catálogo por categoria/gênero.
 * Utiliza `CarouselTrack` para manter alinhamento lateral (`72px`), scroll-snap
 * e botões de navegação Hawkins padronizados em todas as seções.
 */
export function MovieRow({
  sectionTitle,
  genreSlug,
  movies,
  showRanks = false,
}: MovieRowProps) {
  if (movies.length === 0) return null;

  return (
    <section className="group/row relative flex flex-col gap-2.5 py-3">
      <div className="flex items-baseline justify-between px-6 sm:px-10 lg:px-[72px]">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-medium tracking-tight text-white sm:text-xl lg:text-2xl">
            {sectionTitle}
          </h2>
          {genreSlug && (
            <Link
              href={`/search?genre=${encodeURIComponent(genreSlug)}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-red-400 opacity-80 transition hover:text-red-300 hover:opacity-100 sm:text-sm"
            >
              Ver todos
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      <CarouselTrack label={sectionTitle}>
        {movies.map((movie, index) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            rank={showRanks ? index + 1 : undefined}
          />
        ))}
      </CarouselTrack>
    </section>
  );
}
