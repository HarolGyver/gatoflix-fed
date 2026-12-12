"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import { useScroll } from "@/app/hooks/useScroll";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { SearchForm } from "./SearchForm";
import { UserProfile } from "./UserProfile";

/**
 * Subcomponente isolado para leitura de `useSearchParams()`.
 * O isolamento dentro de `<Suspense>` no `Header` é obrigatório sob `cacheComponents: true`
 * no Next.js 16 para evitar bloqueio da pré-renderização estática das rotas.
 */
function HeaderSearch() {
  const router = useRouter();
  const params = useSearchParams();
  const initialSearchTerm = params.get("title") ?? "";
  const [searchTerm, setSearchTerm] = useState<string>(initialSearchTerm);

  const onSearchTermChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const onSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newParams = new URLSearchParams(params.toString());
    if (searchTerm.trim()) {
      newParams.set("title", searchTerm.trim());
    } else {
      newParams.delete("title");
    }
    const qs = newParams.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  const onClear = () => {
    setSearchTerm("");
    const newParams = new URLSearchParams(params.toString());
    newParams.delete("title");
    const qs = newParams.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  return (
    <SearchForm
      onSearch={onSearch}
      searchTerm={searchTerm}
      onSearchTermChange={onSearchTermChange}
      onClear={onClear}
    />
  );
}

/**
 * Barra superior fixa estilo Netflix (`h-20`, alinhamento lateral `lg:px-[72px]`).
 * Alterna automaticamente para fundo escuro com blur quando `useScroll()` detecta rolagem.
 */
export default function Header() {
  const isScrolled = useScroll();

  return (
    <header
      className={`fixed top-0 z-50 flex h-20 w-full items-center justify-between px-6 transition-all duration-300 sm:px-10 lg:px-[72px] ${
        isScrolled
          ? "border-b border-white/10 bg-[#141414]/90 shadow-2xl backdrop-blur-xl"
          : "bg-gradient-to-b from-[#141414]/90 via-[#141414]/45 to-transparent"
      }`}
    >
      <div className="flex items-center gap-4 md:gap-6">
        <Link href="/" aria-label="Página inicial GatoFlix TV">
          <Logo />
        </Link>
        <NavLinks />
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <Suspense
          fallback={
            <div className="h-9 w-10 rounded-full border border-white/10 bg-white/5" />
          }
        >
          <HeaderSearch />
        </Suspense>
        <UserProfile />
      </div>
    </header>
  );
}
