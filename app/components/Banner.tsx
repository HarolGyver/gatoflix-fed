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
import React, { useEffect, useMemo, useState } from "react";
import type { Movie } from "@/app/types/movie";
import { getSafeTrailerUrl } from "@/app/utils/externalUrl";
import { MovieDetailsModal } from "./MovieDetailsModal";
import { MovieRating } from "./MovieRating";

/** Intervalo padrão de rotação automática entre os banners do Hero (30s). */
const ROTATION_INTERVAL_MS = 30_000;

interface BannerProps {
  movies?: Movie[];
  movie?: Movie;
}

/**
 * Define enquadramento da imagem, paleta do título e brilho ambiente por ID de destaque.
 * Ao adicionar um novo banner principal em `db.json` e `getHeroBanners()`, inclua um case aqui
 * caso deseje customizar o foco (`object-position`) ou o degradê do título.
 */
function getBannerVisualConfig(movie: Movie) {
  switch (movie.id) {
    case 108: // Dexter
      return {
        imagePosition: "object-[58%_15%] sm:object-[62%_12%]",
        titleGradient: "from-[#fff5f5] via-[#f87171] to-[#dc2626]",
        subtitleColor: "text-red-200/90",
        ambientGlow: "bg-red-700/20",
      };
    case 109: // Breaking Bad
      return {
        imagePosition: "object-[76%_18%] sm:object-right",
        titleGradient: "from-[#fef08a] via-[#facc15] to-[#ca8a04]",
        subtitleColor: "text-amber-200/95",
        ambientGlow: "bg-amber-500/18",
      };
    default: // The Chosen
      return {
        imagePosition: "object-[78%_20%] sm:object-right",
        titleGradient: "from-[#f6e3ba] via-[#e2c27e] to-[#b8924a]",
        subtitleColor: "text-amber-100/90",
        ambientGlow: "bg-red-700/12",
      };
  }
}

/**
 * Hero Banner flutuante com rotação automática (estilo Netflix 2026).
 *
 * Comportamento:
 * - Alterna um banner por vez a cada 30s (`ROTATION_INTERVAL_MS`), pausando enquanto
 *   o modal `MovieDetailsModal` estiver aberto.
 * - Mantém estados independentes de Minha Lista e Curtir por `movie.id`.
 * - Quando o título possui `trailerUrl` válido (YouTube), o botão principal abre o trailer
 *   em nova aba; caso contrário, navega para o player interno `/watch/[id]`.
 */
export function Banner({ movies, movie }: BannerProps) {
  const slides = useMemo(() => {
    if (movies && movies.length > 0) return movies;
    return movie ? [movie] : [];
  }, [movies, movie]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [myListById, setMyListById] = useState<Record<number, boolean>>({});
  const [likedById, setLikedById] = useState<Record<number, boolean>>({});
  const [isMuted, setIsMuted] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Rotate automatically every 30 seconds (paused while Details Modal is open)
  useEffect(() => {
    if (slides.length <= 1 || isModalOpen) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, ROTATION_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [slides.length, isModalOpen, activeIndex]);

  const activeMovie = slides[activeIndex] ?? slides[0];
  if (!activeMovie) return null;

  const visual = getBannerVisualConfig(activeMovie);
  const inMyList = Boolean(myListById[activeMovie.id]);
  const isLiked = Boolean(likedById[activeMovie.id]);
  const seasonsLabel = activeMovie.seasons
    ? `${activeMovie.seasons} temporada${activeMovie.seasons > 1 ? "s" : ""}`
    : null;
  const isSeries = Boolean(activeMovie.seasons || activeMovie.episodes?.length);
  const safeTrailerUrl = getSafeTrailerUrl(activeMovie.trailerUrl);

  const toggleMyList = () => {
    setMyListById((prev) => ({
      ...prev,
      [activeMovie.id]: !prev[activeMovie.id],
    }));
  };

  const toggleLike = () => {
    setLikedById((prev) => ({
      ...prev,
      [activeMovie.id]: !prev[activeMovie.id],
    }));
  };

  return (
    <>
      <div className="px-6 pt-[84px] pb-4 sm:px-10 sm:pt-[92px] sm:pb-6 lg:px-[5vw] lg:pb-9">
        <section
          aria-label={`Destaque: ${activeMovie.title}`}
          className="relative flex min-h-[76vh] w-full items-end overflow-hidden rounded-[12px] border border-white/[0.08] pt-20 pb-12 shadow-[10px_20px_32px_0px_rgba(0,0,0,0.45)] sm:min-h-[82vh] sm:rounded-[20px] sm:pb-16 lg:min-h-[86vh] lg:rounded-[24px] lg:pb-20"
        >
          {/* Full-bleed cross-fading Ken Burns artwork layers */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#141414]">
            {slides.map((slide, index) => {
              const slideVisual = getBannerVisualConfig(slide);
              const isActive = index === activeIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={slide.bannerFileURL}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className={`animate-ken-burns object-cover ${slideVisual.imagePosition}`}
                  />
                </div>
              );
            })}

            {/* Cinematic left-to-right mask keeping right artwork vivid while absorbing left poster text */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] via-[#0a0a0c]/92 via-42% to-transparent" />
            {/* Top-to-bottom subtle header contrast & deep bottom fade into catalog rows */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent via-35% to-[#0a0a0c]" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/85 to-transparent" />
            {/* Ambient accent glow */}
            <div
              className={`absolute top-1/4 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full blur-[120px] transition-colors duration-1000 ${visual.ambientGlow}`}
            />
          </div>

          {/* Hero Foreground Content */}
          <div
            key={activeMovie.id}
            className="relative z-10 w-full px-6 font-banner-body sm:px-10 lg:px-12"
          >
            <div className="max-w-3xl space-y-5">
              {/* Eyebrow Badges */}
              <div className="flex animate-fade-up flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-red-500/35 bg-red-600/20 px-3 py-1 text-[11px] font-bold tracking-[0.22em] text-red-300 uppercase backdrop-blur-md">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                  {isSeries ? "Série GatoFlix" : "Original GatoFlix"}
                </span>

                {activeMovie.topRank && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs font-semibold text-zinc-100 backdrop-blur-md">
                    <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-black tracking-wider uppercase">
                      TOP {activeMovie.topRank}
                    </span>
                    <span>
                      Top {activeMovie.topRank} em{" "}
                      {isSeries ? "séries" : "filmes"} hoje
                    </span>
                  </span>
                )}
              </div>

              {/* Monumental Display Title */}
              <div className="animate-fade-up space-y-1.5 [animation-delay:80ms]">
                <h1
                  className={`bg-gradient-to-b ${visual.titleGradient} bg-clip-text font-banner-title text-4xl leading-[0.95] font-black tracking-[-0.02em] text-transparent uppercase drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)] sm:text-6xl lg:text-7xl`}
                >
                  {activeMovie.title}
                </h1>
                {activeMovie.seasons && (
                  <p
                    className={`font-banner-title text-lg leading-[0.95] font-extrabold tracking-[0.14em] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-2xl ${visual.subtitleColor}`}
                  >
                    {activeMovie.id === 107
                      ? `${activeMovie.seasons}ª Temporada`
                      : `${activeMovie.seasons} Temporadas`}
                  </p>
                )}
              </div>

              {/* Metadata Strip */}
              <div className="flex animate-fade-up flex-wrap items-center gap-2.5 text-xs font-semibold text-zinc-200 [animation-delay:140ms] sm:text-sm">
                <span className="font-semibold text-emerald-400">
                  {activeMovie.yearLaunched}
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
                  {activeMovie.quality ?? "HD"}
                </span>

                <span className="rounded border border-white/25 bg-white/10 px-2 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                  {activeMovie.audio ?? "Áudio Espacial"}
                </span>

                <MovieRating
                  rating={activeMovie.maturityRating ?? activeMovie.rating}
                />

                {activeMovie.topRank && (
                  <span className="rounded bg-red-600/90 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">
                    Top {activeMovie.topRank}
                  </span>
                )}
              </div>

              {/* Synopsis */}
              <p className="max-w-2xl animate-fade-up text-sm leading-6 font-normal text-white drop-shadow [animation-delay:200ms] sm:text-base sm:leading-7 lg:text-[20px] lg:leading-[30px]">
                {activeMovie.description}
              </p>

              {/* Floating Action Bar */}
              <div className="flex animate-fade-up flex-wrap items-center gap-3 pt-1 [animation-delay:260ms]">
                {safeTrailerUrl ? (
                  <a
                    href={safeTrailerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_12px_32px_rgba(255,255,255,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-200 active:translate-y-0 sm:px-7 sm:text-base"
                  >
                    <Play className="h-5 w-5 fill-black" />
                    {isSeries ? "Próximo episódio" : "Assistir agora"}
                  </a>
                ) : (
                  <Link
                    href={`/watch/${activeMovie.id}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_12px_32px_rgba(255,255,255,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-200 active:translate-y-0 sm:px-7 sm:text-base"
                  >
                    <Play className="h-5 w-5 fill-black" />
                    {isSeries ? "Próximo episódio" : "Assistir agora"}
                  </Link>
                )}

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
                    onClick={toggleMyList}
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
                    onClick={toggleLike}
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
                    {activeMovie.castMembers.slice(0, 5).join(", ")}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-zinc-500">Gêneros: </span>
                  <span className="text-zinc-200">
                    {activeMovie.genres.join(" · ")}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Rotating Slide Indicators */}
          {slides.length > 1 && (
            <div
              role="tablist"
              aria-label="Selecionar destaque principal"
              className="absolute right-6 bottom-6 z-20 flex items-center gap-2 sm:right-10 sm:bottom-8 lg:right-12"
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Exibir banner ${slide.title}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-10 bg-white shadow-[0_0_12px_rgba(255,255,255,0.6)]"
                        : "w-3 bg-white/35 hover:bg-white/65"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </section>
      </div>

      <MovieDetailsModal
        movie={activeMovie}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        inMyList={inMyList}
        onToggleList={toggleMyList}
        isLiked={isLiked}
        onToggleLike={toggleLike}
      />
    </>
  );
}
