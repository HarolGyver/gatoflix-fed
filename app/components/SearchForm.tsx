"use client";

import { Search, X } from "lucide-react";
import React, { type ChangeEvent, type FormEvent, useState } from "react";

interface SearchFormProps {
  searchTerm: string;
  onSearch: (event: FormEvent<HTMLFormElement>) => void;
  onSearchTermChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onClear?: () => void;
}

/**
 * Campo de busca expansível do `Header`.
 * Inicia compacto como ícone de lupa e expande suavemente ao clicar ou quando há `searchTerm`.
 */
export function SearchForm({
  searchTerm,
  onSearch,
  onSearchTermChange,
  onClear,
}: SearchFormProps) {
  const [expanded, setExpanded] = useState(Boolean(searchTerm));

  return (
    <form
      onSubmit={onSearch}
      role="search"
      className={`flex items-center rounded-full border transition-all duration-300 ${
        expanded || searchTerm
          ? "w-44 border-white/25 bg-black/75 px-3 py-1.5 backdrop-blur-md sm:w-64"
          : "w-10 justify-center border-white/15 bg-white/5 p-2 hover:border-white/30 hover:bg-white/10"
      }`}
    >
      <button
        type={expanded || searchTerm ? "submit" : "button"}
        onClick={() => {
          if (!expanded) {
            setExpanded(true);
          }
        }}
        aria-label="Buscar títulos no catálogo"
        className="flex shrink-0 cursor-pointer items-center justify-center text-zinc-200 transition hover:text-white"
      >
        <Search className="h-4 w-4" />
      </button>

      {(expanded || searchTerm) && (
        <>
          <input
            type="search"
            id="search"
            name="search"
            aria-label="Buscar filmes ou séries"
            placeholder="Títulos, elenco..."
            value={searchTerm}
            onChange={onSearchTermChange}
            onBlur={() => {
              if (!searchTerm) {
                setExpanded(false);
              }
            }}
            autoFocus={expanded && !searchTerm}
            className="ml-2 w-full bg-transparent text-sm text-white placeholder-zinc-400 outline-none"
          />
          {searchTerm && onClear && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Limpar busca"
              className="ml-1 shrink-0 cursor-pointer text-zinc-400 transition hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </>
      )}
    </form>
  );
}
