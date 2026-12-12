"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface CarouselTrackProps {
  label: string;
  children: React.ReactNode;
}

/**
 * Container reutilizável de carrossel horizontal estilo Netflix Hawkins.
 *
 * Detalhes importantes de layout:
 * - `scroll-px-6 sm:scroll-px-10 lg:scroll-px-[72px]` deve permanecer idêntico ao `px-*`
 *   para que o `snap-start` não encoste o primeiro card na borda esquerda da viewport.
 * - Os degradês laterais (`peek-scrim`) e botões Hawkins só aparecem quando há conteúdo
 *   disponível na respectiva direção (`canScrollLeft` / `canScrollRight`).
 */
export function CarouselTrack({ label, children }: CarouselTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScrollLeft - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => updateScrollState());
    observer.observe(el);
    window.addEventListener("resize", updateScrollState);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByPage = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;

    // Scroll ~1 full visible viewport minus horizontal edge inset (Netflix Hawkins paging)
    const pageDistance = Math.max(el.clientWidth - 144, 280);
    el.scrollBy({
      left: direction === "left" ? -pageDistance : pageDistance,
      behavior: "smooth",
    });
  };

  return (
    <div data-uia="carousel-scroller" className="relative">
      {/* Left Peek Scrim */}
      <div
        aria-hidden="true"
        data-uia="carousel-hawkins-left-button-peek-scrim"
        className={`pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-16 bg-gradient-to-r from-[#141414] via-[#141414]/70 to-transparent transition-opacity duration-300 md:block lg:w-[72px] ${
          canScrollLeft ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Left Hawkins Edge Button */}
      <button
        type="button"
        onClick={() => scrollByPage("left")}
        disabled={!canScrollLeft}
        tabIndex={canScrollLeft ? 0 : -1}
        aria-label={`Ver títulos anteriores em ${label}`}
        data-uia="carousel-hawkins-left-button"
        className={`group/nav absolute inset-y-3 left-0 z-30 hidden w-14 cursor-pointer items-center justify-center rounded-r-xl transition-all duration-200 md:flex lg:w-[68px] ${
          canScrollLeft
            ? "opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <span className="flex h-12 w-10 items-center justify-center rounded-full bg-black/55 text-white/90 backdrop-blur-md transition-all duration-200 group-hover/nav:scale-110 group-hover/nav:bg-black/80 group-hover/nav:text-white">
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            aria-hidden="true"
            fill="none"
            className="h-6 w-6"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="m8.414 12 7.293-7.293-1.414-1.414-8 8a1 1 0 0 0 0 1.414l8 8 1.414-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </button>

      {/* Scrollable Horizontal Track */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="scrollbar-hide flex snap-x snap-mandatory scroll-px-6 gap-2 overflow-x-auto px-6 pt-3 pb-4 sm:scroll-px-10 sm:px-10 lg:scroll-px-[72px] lg:px-[72px]"
      >
        {children}
      </div>

      {/* Right Peek Scrim */}
      <div
        aria-hidden="true"
        data-uia="carousel-hawkins-right-button-peek-scrim"
        className={`pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-16 bg-gradient-to-l from-[#141414] via-[#141414]/70 to-transparent transition-opacity duration-300 md:block lg:w-[72px] ${
          canScrollRight ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Right Hawkins Edge Button */}
      <button
        type="button"
        onClick={() => scrollByPage("right")}
        disabled={!canScrollRight}
        tabIndex={canScrollRight ? 0 : -1}
        aria-label={`Ver mais títulos em ${label}`}
        data-uia="carousel-hawkins-right-button"
        className={`group/nav absolute inset-y-3 right-0 z-30 hidden w-14 cursor-pointer items-center justify-center rounded-l-xl transition-all duration-200 md:flex lg:w-[68px] ${
          canScrollRight
            ? "opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <span className="flex h-12 w-10 items-center justify-center rounded-full bg-black/55 text-white/90 backdrop-blur-md transition-all duration-200 group-hover/nav:scale-110 group-hover/nav:bg-black/80 group-hover/nav:text-white">
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            aria-hidden="true"
            fill="none"
            className="h-6 w-6"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="m15.586 12-7.293 7.293 1.414 1.414 8-8a1 1 0 0 0 0-1.414l-8-8-1.414 1.414z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </button>
    </div>
  );
}
