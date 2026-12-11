"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import React, { useRef } from "react";
import type { Movies } from "@/app/types/movie";
import { MovieCard } from "./MovieCard";

type MovieRowProps = {
  sectionTitle: string;
  genreSlug?: string;
  movies: Movies;
  showRanks?: boolean;
};

export function MovieRow({
  sectionTitle,
  genreSlug,
  movies,
  showRanks = false,
}: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    const container = rowRef.current;
    if (!container) return;

    const delta =
      direction === "left"
        ? -container.clientWidth * 0.78
        : container.clientWidth * 0.78;
    container.scrollBy({ left: delta, behavior: "smooth" });
  };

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

      <div className="relative">
        {/* Left Floating Carousel Chevron */}
        <button
          type="button"
          onClick={() => handleScroll("left")}
          aria-label={`Rolar ${sectionTitle} para a esquerda`}
          className="absolute top-1/2 left-2 z-30 hidden h-12 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-black/70 text-white opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover/row:opacity-100 hover:scale-105 hover:border-white/35 hover:bg-black/90 md:flex"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Horizontal Scrollable Track */}
        <div
          ref={rowRef}
          className="scrollbar-hide flex snap-x snap-mandatory scroll-px-6 gap-2 overflow-x-auto px-6 pt-3 pb-4 sm:scroll-px-10 sm:px-10 lg:scroll-px-[72px] lg:px-[72px]"
        >
          {movies.map((movie, index) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              rank={showRanks ? index + 1 : undefined}
            />
          ))}
        </div>

        {/* Right Floating Carousel Chevron */}
        <button
          type="button"
          onClick={() => handleScroll("right")}
          aria-label={`Rolar ${sectionTitle} para a direita`}
          className="absolute top-1/2 right-2 z-30 hidden h-12 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-black/70 text-white opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover/row:opacity-100 hover:scale-105 hover:border-white/35 hover:bg-black/90 md:flex"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
