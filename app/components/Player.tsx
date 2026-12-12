"use client";

import {
  ArrowLeft,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import React, { useCallback, useEffect, useRef, useState } from "react";
import type { Movie } from "@/app/types/movie";

interface PlayerProps {
  movie: Movie;
  episodeNumber?: number;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Player de vídeo HTML5 customizado em React 19 (substitui o antigo `@vidstack/react`).
 * Suporta atalhos de teclado (`Space`/`K` play-pause, `M` mudo, `F` tela cheia,
 * `←`/`→` avançar/voltar 10s) e ocultamento automático dos controles durante a reprodução.
 */
export default function Player({ movie, episodeNumber }: PlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);

  const activeEpisode =
    episodeNumber && movie.episodes
      ? movie.episodes.find((ep) => ep.number === episodeNumber)
      : movie.episodes?.[0];

  const scheduleHideControls = useCallback(() => {
    setShowControls(true);
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) {
        setShowControls(false);
      }
    }, 2800);
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      video.pause();
    }
    scheduleHideControls();
  }, [scheduleHideControls]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    scheduleHideControls();
  }, [scheduleHideControls]);

  const skipBy = useCallback(
    (delta: number) => {
      const video = videoRef.current;
      if (!video) return;
      const maxTime = Number.isFinite(video.duration) ? video.duration : 0;
      video.currentTime = Math.min(
        Math.max(video.currentTime + delta, 0),
        maxTime || video.currentTime + Math.max(delta, 0)
      );
      scheduleHideControls();
    },
    [scheduleHideControls]
  );

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;

    try {
      if (!document.fullscreenElement) {
        await container.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted environments
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (event.key.toLowerCase()) {
        case " ":
        case "k":
          event.preventDefault();
          togglePlay();
          break;
        case "m":
          toggleMute();
          break;
        case "f":
          void toggleFullscreen();
          break;
        case "arrowleft":
          skipBy(-10);
          break;
        case "arrowright":
          skipBy(10);
          break;
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      window.removeEventListener("keydown", handleKeyDown);
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, [skipBy, toggleFullscreen, toggleMute, togglePlay]);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      onMouseMove={scheduleHideControls}
      onTouchStart={scheduleHideControls}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black select-none"
    >
      <video
        ref={videoRef}
        src={movie.videoFileURL}
        poster={movie.bannerFileURL}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onPlay={() => {
          setIsPlaying(true);
          scheduleHideControls();
        }}
        onPause={() => {
          setIsPlaying(false);
          setShowControls(true);
        }}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        className="h-full w-full cursor-pointer object-contain"
      />

      {/* Top Floating Bar */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between bg-gradient-to-b from-black/90 via-black/45 to-transparent p-5 transition-opacity duration-300 sm:p-8 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="pointer-events-auto flex items-center gap-4">
          <Link
            href="/"
            aria-label="Voltar para o catálogo"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-black"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
                {movie.title}
              </h1>
              {activeEpisode && (
                <span className="rounded-full border border-red-500/40 bg-red-600/25 px-2.5 py-0.5 text-xs font-semibold text-red-200 backdrop-blur-sm">
                  T{movie.seasons ?? 6}:E{activeEpisode.number} ·{" "}
                  {activeEpisode.title}
                </span>
              )}
            </div>
            <p className="mt-0.5 line-clamp-1 hidden max-w-2xl text-xs text-zinc-300 sm:block">
              {activeEpisode ? activeEpisode.synopsis : movie.description}
            </p>
          </div>
        </div>
      </div>

      {/* Center Play Overlay when Paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Reproduzir vídeo"
          className="absolute z-20 flex h-20 w-20 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/65 text-white shadow-[0_0_50px_rgba(229,9,20,0.45)] backdrop-blur-md transition hover:scale-110 hover:bg-red-600"
        >
          <Play className="ml-1 h-9 w-9 fill-white" />
        </button>
      )}

      {/* Bottom Floating Controls */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-5 pt-12 pb-6 transition-opacity duration-300 sm:px-8 ${
          showControls ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto max-w-6xl space-y-3">
          {/* Seek Bar */}
          <div className="flex items-center gap-3">
            <span className="w-11 font-mono text-xs text-zinc-300">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              aria-label="Progresso do vídeo"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={(e) => {
                const nextTime = Number(e.target.value);
                if (videoRef.current) {
                  videoRef.current.currentTime = nextTime;
                }
                setCurrentTime(nextTime);
              }}
              style={{
                background: `linear-gradient(to right, #e50914 ${progress}%, rgba(255,255,255,0.22) ${progress}%)`,
              }}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-red-600"
            />
            <span className="w-11 text-right font-mono text-xs text-zinc-400">
              {formatTime(duration)}
            </span>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pausar" : "Reproduzir"}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-black"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={() => skipBy(-10)}
                aria-label="Voltar 10 segundos"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => skipBy(10)}
                aria-label="Avançar 10 segundos"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <RotateCw className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 pl-1">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Ativar áudio" : "Silenciar áudio"}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-4 w-4 text-zinc-400" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                <input
                  type="range"
                  aria-label="Volume"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    const nextVol = Number(e.target.value);
                    setVolume(nextVol);
                    if (videoRef.current) {
                      videoRef.current.volume = nextVol;
                      videoRef.current.muted = nextVol === 0;
                    }
                    setIsMuted(nextVol === 0);
                  }}
                  className="hidden h-1 w-20 cursor-pointer accent-red-500 sm:block"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              {isFullscreen ? (
                <Minimize className="h-4 w-4" />
              ) : (
                <Maximize className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
