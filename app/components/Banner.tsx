"use client";

import {
  Check,
  Info,
  Play,
  Plus,
  ThumbsUp,
  Volume2,
  VolumeX,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import type { Movie } from "@/app/types/movie";
import { MovieDetailsModal } from "./MovieDetailsModal";
import { MovieRating } from "./MovieRating";

export function Banner({ movie }: { movie: Movie }) {
  const [inMyList, setInMyList] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const seasonsLabel = movie.seasons
    ? `${movie.seasons} temporada${movie.seasons > 1 ? "s" : ""}`
    : null;
  const isSeries = Boolean(movie.seasons || movie.episodes?.length);

  return (
    <>
      <div className="px-6 pt-[84px] pb-4 sm:px-10 sm:pt-[92px] sm:pb-6 lg:px-[5vw] lg:pb-9">
        <section
          aria-label={`Destaque: ${movie.title}`}
          className="relative flex min-h-[76vh] w-full items-end overflow-hidden rounded-[12px] border border-white/[0.08] pt-20 pb-12 shadow-[10px_20px_32px_0px_rgba(0,0,0,0.45)] sm:min-h-[82vh] sm:rounded-[20px] sm:pb-16 lg:min-h-[86vh] lg:rounded-[24px] lg:pb-20"
        >
          {/* Full-bleed animated Ken Burns artwork */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#141414]">
            <Image
              src={movie.bannerFileURL}
              alt={movie.title}
              fill
              priority
              sizes="100vw"
              className="animate-ken-burns object-cover object-[78%_20%] sm:object-right"
            />

            {/* Cinematic left-to-right mask keeping right artwork vivid while absorbing left poster text */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] via-[#0a0a0c]/92 via-42% to-transparent" />
            {/* Top-to-bottom subtle header contrast & deep bottom fade into catalog rows */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent via-35% to-[#0a0a0c]" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/85 to-transparent" />
            {/* Ambient warm crimson/gold glow */}
            <div className="absolute top-1/4 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-red-700/12 blur-[120px]" />
          </div>

          {/* Hero Foreground Content */}
          <div className="relative z-10 w-full px-6 font-banner-body sm:px-10 lg:px-12">
            <div className="max-w-3xl space-y-5">
              {/* Eyebrow Badges */}
              <div className="flex animate-fade-up flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-red-500/35 bg-red-600/20 px-3 py-1 text-[11px] font-bold tracking-[0.22em] text-red-300 uppercase backdrop-blur-md">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                  {isSeries ? "Série GatoFlix" : "Original GatoFlix"}
                </span>

                {movie.topRank && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs font-semibold text-zinc-100 backdrop-blur-md">
                    <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-black tracking-wider uppercase">
                      TOP {movie.topRank}
                    </span>
                    <span>
                      Top {movie.topRank} em {isSeries ? "séries" : "filmes"}{" "}
                      hoje
                    </span>
                  </span>
                )}
              </div>

              {/* Monumental Display Title */}
              <div className="animate-fade-up space-y-1.5 [animation-delay:80ms]">
                <h1 className="bg-gradient-to-b from-[#f6e3ba] via-[#e2c27e] to-[#b8924a] bg-clip-text font-banner-title text-4xl leading-[0.95] font-black tracking-[-0.02em] text-transparent uppercase drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)] sm:text-6xl lg:text-7xl">
                  {movie.title}
                </h1>
                {movie.seasons && (
                  <p className="font-banner-title text-lg leading-[0.95] font-extrabold tracking-[0.14em] text-amber-100/90 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-2xl">
                    {movie.seasons}ª Temporada
                  </p>
                )}
              </div>

              {/* Metadata Strip */}
              <div className="flex animate-fade-up flex-wrap items-center gap-2.5 text-xs font-semibold text-zinc-200 [animation-delay:140ms] sm:text-sm">
                <span className="font-semibold text-emerald-400">
                  {movie.yearLaunched}
                </span>

                {seasonsLabel && (
                  <>
                    <span className="text-zinc-500">·</span>
                    <span className="font-semibold text-zinc-100">
                      {seasonsLabel}
                    </span>
                  </>
                )}

                <span className="text-zinc-500">·</span>
                <span className="rounded border border-white/25 bg-white/10 px-2 py-0.5 text-[11px] font-semibold tracking-wider uppercase backdrop-blur-sm">
                  {movie.quality ?? "HD"}
                </span>

                <span className="rounded border border-white/25 bg-white/10 px-2 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                  {movie.audio ?? "Áudio Espacial"}
                </span>

                <MovieRating rating={movie.maturityRating ?? movie.rating} />

                {movie.topRank && (
                  <span className="rounded bg-red-600/90 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">
                    Top {movie.topRank}
                  </span>
                )}
              </div>

              {/* Synopsis */}
              <p className="max-w-2xl animate-fade-up text-sm leading-6 font-normal text-white drop-shadow [animation-delay:200ms] sm:text-base sm:leading-7 lg:text-[20px] lg:leading-[30px]">
                {movie.description}
              </p>

              {/* Floating Action Bar */}
              <div className="flex animate-fade-up flex-wrap items-center gap-3 pt-1 [animation-delay:260ms]">
                <Link
                  href={`/watch/${movie.id}`}
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_12px_32px_rgba(255,255,255,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-200 active:translate-y-0 sm:px-7 sm:text-base"
                >
                  <Play className="h-5 w-5 fill-black" />
                  {isSeries ? "Próximo episódio" : "Assistir agora"}
                </Link>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-[rgba(128,128,128,0.4)] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[rgba(128,128,128,0.58)] sm:px-7 sm:text-base"
                >
                  <Info className="h-5 w-5" />
                  Mais informações
                </button>

                {/* Floating Circular Controls */}
                <div className="flex items-center gap-2.5 pl-0 sm:pl-1">
                  <button
                    type="button"
                    onClick={() => setInMyList((prev) => !prev)}
                    title={
                      inMyList ? "Na sua lista" : "Adicionar à Minha Lista"
                    }
                    aria-label={
                      inMyList
                        ? "Remover da Minha Lista"
                        : "Adicionar à Minha Lista"
                    }
                    aria-pressed={inMyList}
                    className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${
                      inMyList
                        ? "border-emerald-400/70 bg-emerald-500/25 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                        : "border-white/25 bg-black/45 text-white hover:border-white hover:bg-white/15"
                    }`}
                  >
                    {inMyList ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsLiked((prev) => !prev)}
                    title={isLiked ? "Curtido" : "Curtir"}
                    aria-label={isLiked ? "Remover curtida" : "Curtir"}
                    aria-pressed={isLiked}
                    className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${
                      isLiked
                        ? "scale-105 border-red-500/80 bg-red-600/30 text-red-300 shadow-[0_0_20px_rgba(229,9,20,0.35)]"
                        : "border-white/25 bg-black/45 text-white hover:border-white hover:bg-white/15"
                    }`}
                  >
                    <ThumbsUp className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    title={isMuted ? "Ativar som ambiente" : "Silenciar"}
                    aria-label={isMuted ? "Ativar som ambiente" : "Silenciar"}
                    aria-pressed={!isMuted}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/15"
                  >
                    {isMuted ? (
                      <VolumeX className="h-5 w-5 text-zinc-300" />
                    ) : (
                      <span className="flex items-center gap-0.5">
                        <Volume2 className="h-4 w-4 text-amber-300" />
                        <span className="flex h-3 items-end gap-0.5">
                          <span className="h-full w-0.5 animate-soundbar rounded-full bg-amber-300" />
                          <span className="h-2/3 w-0.5 animate-soundbar rounded-full bg-amber-300 [animation-delay:180ms]" />
                        </span>
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Cast & Genres Strip */}
              <div className="flex animate-fade-up flex-col gap-1.5 pt-2 text-xs font-normal text-zinc-400 [animation-delay:320ms] sm:text-sm">
                <p>
                  <span className="font-semibold text-zinc-500">Elenco: </span>
                  <span className="text-zinc-200">
                    {movie.castMembers.slice(0, 4).join(", ")}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-zinc-500">Gêneros: </span>
                  <span className="text-zinc-200">
                    {movie.genres.join(" · ")}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <MovieDetailsModal
        movie={movie}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        inMyList={inMyList}
        onToggleList={() => setInMyList((prev) => !prev)}
        isLiked={isLiked}
        onToggleLike={() => setIsLiked((prev) => !prev)}
      />
    </>
  );
}
