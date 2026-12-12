"use client";

import { useEffect, useState } from "react";

/**
 * Hook que detecta quando a página foi rolada verticalmente (> 12px).
 * Usado pelo `Header` para alternar entre o degradê transparente inicial
 * e a barra fixa com fundo escuro translúcido (`backdrop-blur`).
 */
export function useScroll(): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return isScrolled;
}
