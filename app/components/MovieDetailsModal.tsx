"use client";

import { Check, Play, Plus, ThumbsUp, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import type { Movie } from "@/app/types/movie";
import { getSafeTrailerUrl } from "@/app/utils/externalUrl";
import { MovieRating } from "./MovieRating";

interface MovieDetailsModalProps {
  movie: Movie;
  isOpen: boolean;
  onClose: () => void;
  inMyList?: boolean;
  onToggleList?: () => void;
  isLiked?: boolean;
  onToggleLike?: () => void;
}

/**
 * Modal acessível (`role="dialog"`, fechamento por `Escape` ou clique no backdrop)
 * com sinopse completa, elenco, metadados e lista interativa de episódios.
 * Trava o scroll do `body` enquanto aberto e respeita `trailerUrl` seguro no botão principal.
 */
export function MovieDetailsModal({
  movie,
  isOpen,
  onClose,
  inMyList = false,
  onToggleList,
  isLiked = false,
  onToggleLike,
}: MovieDetailsModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const episodes = movie.episodes ?? [];
  const safeTrailerUrl = getSafeTrailerUrl(movie.trailerUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-movie-title"
      onClick={onClose}
    >
      <div
        className="relative scrollbar-hide max-h-[90vh] w-full max-w-4xl animate-fade-up overflow-y-auto rounded-2xl border border-white/15 bg-[#121216] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes"
          className="absolute top-4 right-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-black"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Hero Artwork */}
        <div className="relative h-64 w-full overflow-hidden sm:h-80 md:h-96">
          <Image
            src={movie.bannerFileURL}
            alt={movie.title}
            fill
            className="object-cover object-right sm:object-center"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121216]/90 via-[#121216]/30 to-transparent" />

          <div className="absolute right-6 bottom-6 left-6 z-10 flex flex-col gap-3 sm:right-8 sm:left-8">
            <div className="flex flex-wrap items-center gap-2">
              {movie.topRank && (
                <span className="rounded bg-red-600 px-2 py-0.5 text-[11px] font-extrabold tracking-wider text-white uppercase">
                  Top {movie.topRank}
                </span>
              )}
              {movie.tagline && (
                <span className="text-xs font-semibold tracking-widest text-amber-300/95 uppercase">
                  {movie.tagline}
                </span>
              )}
            </div>

            <h2
              id="modal-movie-title"
              className="font-display text-3xl font-bold tracking-wide text-white sm:text-4xl md:text-5xl"
            >
              {movie.title}
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {safeTrailerUrl ? (
                <a
                  href={safeTrailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-bold text-black shadow-lg transition hover:scale-[1.02] hover:bg-zinc-200"
                >
                  <Play className="h-4 w-4 fill-black" />
                  {episodes.length > 0
                    ? "Assistir próximo episódio"
                    : "Assistir"}
                </a>
              ) : (
                <Link
                  href={`/watch/${movie.id}`}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-bold text-black shadow-lg transition hover:scale-[1.02] hover:bg-zinc-200"
                >
                  <Play className="h-4 w-4 fill-black" />
                  {episodes.length > 0
                    ? "Assistir próximo episódio"
                    : "Assistir"}
                </Link>
              )}

              {onToggleList && (
                <button
                  type="button"
                  onClick={onToggleList}
                  aria-label={
                    inMyList
                      ? "Remover da Minha Lista"
                      : "Adicionar à Minha Lista"
                  }
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${
                    inMyList
                      ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-300"
                      : "border-white/30 bg-white/10 text-white hover:border-white hover:bg-white/20"
                  }`}
                >
                  {inMyList ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </button>
              )}

              {onToggleLike && (
                <button
                  type="button"
                  onClick={onToggleLike}
                  aria-label={isLiked ? "Remover curtida" : "Curtir título"}
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${
                    isLiked
                      ? "border-red-500/70 bg-red-500/25 text-red-300"
                      : "border-white/30 bg-white/10 text-white hover:border-white hover:bg-white/20"
                  }`}
                >
                  <ThumbsUp className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Metadata & Details */}
        <div className="space-y-6 p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-4 md:col-span-2">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-zinc-300 sm:text-sm">
                <span className="font-semibold text-emerald-400">
                  {movie.yearLaunched}
                </span>
                {movie.seasons && (
                  <>
                    <span className="text-zinc-500">·</span>
                    <span>{movie.seasons} temporadas</span>
                  </>
                )}
                {movie.quality && (
                  <span className="rounded border border-white/25 bg-white/5 px-1.5 py-0.5 text-[11px] font-semibold text-zinc-200">
                    {movie.quality}
                  </span>
                )}
                {movie.audio && (
                  <span className="rounded border border-white/25 bg-white/5 px-1.5 py-0.5 text-[11px] font-semibold text-zinc-200">
                    {movie.audio}
                  </span>
                )}
                <MovieRating rating={movie.maturityRating ?? movie.rating} />
              </div>

              <p className="text-sm leading-relaxed text-zinc-200 sm:text-base">
                {movie.description}
              </p>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              <div>
                <span className="text-zinc-500">Elenco: </span>
                <span className="text-zinc-200">
                  {movie.castMembers.join(", ")}
                </span>
              </div>
              <div>
                <span className="text-zinc-500">Gêneros: </span>
                <span className="text-zinc-200">{movie.genres.join(", ")}</span>
              </div>
            </div>
          </div>

          {/* Season 6 Episodes List */}
          {episodes.length > 0 && (
            <div className="border-t border-white/10 pt-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">
                  Episódios · {movie.seasons ?? 6}ª Temporada
                </h3>
                <span className="text-xs text-zinc-400">
                  {episodes.length} episódios disponíveis
                </span>
              </div>

              <div className="space-y-3">
                {episodes.map((ep) => (
                  <Link
                    key={ep.number}
                    href={`/watch/${movie.id}?ep=${ep.number}`}
                    className="group flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-white/25 hover:bg-white/[0.08] sm:flex-row sm:items-center"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-zinc-200 transition group-hover:bg-red-600 group-hover:text-white">
                      {ep.number}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate font-semibold text-white group-hover:text-red-300">
                          {ep.title}
                        </h4>
                        <span className="shrink-0 text-xs text-zinc-400">
                          {ep.duration}
                        </span>
                      </div>
                      <p className="line-clamp-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {ep.synopsis}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
