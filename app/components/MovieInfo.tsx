"use client";

import { Check, Info, Play, Plus } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import type { Movie } from "@/app/types/movie";
import { MovieRating } from "./MovieRating";

interface MovieInfoProps {
  movie: Movie;
  onOpenDetails?: () => void;
}

/**
 * Painel compacto de ações rápidas exibido no hover do `MovieCard`
 * (Assistir, alternar Minha Lista local e abrir o modal de detalhes).
 */
export function MovieInfo({ movie, onOpenDetails }: MovieInfoProps) {
  const [inList, setInList] = useState(false);

  return (
    <div className="flex flex-col justify-between gap-2.5 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Link
            href={`/watch/${movie.id}`}
            aria-label={`Assistir ${movie.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow transition hover:scale-110 hover:bg-zinc-200"
          >
            <Play className="h-3.5 w-3.5 fill-black" />
          </Link>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setInList((prev) => !prev);
            }}
            aria-label={
              inList
                ? `Remover ${movie.title} da lista`
                : `Adicionar ${movie.title} à lista`
            }
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition hover:scale-110 ${
              inList
                ? "border-emerald-400/70 bg-emerald-500/25 text-emerald-300"
                : "border-white/30 bg-black/60 text-white hover:border-white"
            }`}
          >
            {inList ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Plus className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {onOpenDetails && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails();
            }}
            aria-label={`Detalhes de ${movie.title}`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition hover:scale-110 hover:border-white hover:bg-white/20"
          >
            <Info className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div>
        <h3 className="line-clamp-1 text-sm font-bold text-white">
          {movie.title}
        </h3>
        <div className="mt-1 flex items-center gap-2 text-[11px] text-zinc-300">
          <span className="font-semibold text-emerald-400">
            {movie.yearLaunched}
          </span>
          <MovieRating rating={movie.maturityRating ?? movie.rating} />
          <span className="text-zinc-400">{movie.quality ?? "HD"}</span>
        </div>
      </div>

      <p className="line-clamp-1 text-[11px] text-zinc-400">
        {movie.genres.slice(0, 3).join(" · ")}
      </p>
    </div>
  );
}
