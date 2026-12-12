"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import type { Movie } from "@/app/types/movie";
import { MovieDetailsModal } from "./MovieDetailsModal";
import { MovieInfo } from "./MovieInfo";

interface MovieCardProps {
  movie: Movie;
  rank?: number;
}

/**
 * Card horizontal padrão do catálogo (spec Netflix `1.74033:1`, `315×177px` no desktop, `rounded-[12px]`).
 * Inclui fallback visual automático caso uma imagem externa falhe (`onError`),
 * overlay de ações rápidas no hover (`MovieInfo`) e abertura do modal de detalhes.
 */
export function MovieCard({ movie, rank }: MovieCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <article className="group relative w-[224px] shrink-0 snap-start sm:w-[268px] md:w-[315px]">
        <div className="relative aspect-[1.74033/1] w-full overflow-hidden rounded-[12px] border border-white/10 bg-zinc-900 shadow-lg transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] group-hover:border-red-500/50 group-hover:shadow-[0_18px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(229,9,20,0.22)]">
          <Link
            href={`/watch/${movie.id}`}
            aria-label={`Assistir ${movie.title}`}
            className="block h-full w-full"
          >
            {!imageFailed ? (
              <Image
                alt={movie.title}
                src={movie.thumbFileURL || movie.bannerFileURL}
                fill
                sizes="(max-width: 640px) 224px, (max-width: 768px) 268px, 315px"
                onError={() => setImageFailed(true)}
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-zinc-800 via-zinc-900 to-black p-4">
                <span className="text-[10px] font-bold tracking-widest text-red-400 uppercase">
                  GatoFlix
                </span>
                <p className="mt-1 line-clamp-3 text-sm font-bold text-white">
                  {movie.title}
                </p>
                <span className="mt-1 text-xs text-zinc-400">
                  {movie.yearLaunched}
                </span>
              </div>
            )}
          </Link>

          {/* Optional Top Badge */}
          {(rank || movie.topRank) && (
            <div className="pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-md bg-red-600/95 px-2 py-0.5 text-[10px] font-black tracking-wider text-white uppercase shadow">
              Top {rank ?? movie.topRank}
            </div>
          )}

          {/* Frosted Hover Quick Actions Overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-2 bg-gradient-to-t from-black via-black/95 to-black/60 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
            <MovieInfo
              movie={movie}
              onOpenDetails={() => setIsModalOpen(true)}
            />
          </div>
        </div>
      </article>

      <MovieDetailsModal
        movie={movie}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
