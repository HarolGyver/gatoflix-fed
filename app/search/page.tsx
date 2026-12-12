import Link from "next/link";
import React, { Suspense } from "react";
import { Footer } from "../components/Footer";
import Header from "../components/Header";
import { MovieCard } from "../components/MovieCard";
import { searchMovies } from "../service/MovieService";

const QUICK_GENRES = [
  { label: "Todos", value: "" },
  { label: "Drama", value: "Drama" },
  { label: "Ação", value: "Action" },
  { label: "Comédia", value: "Comedy" },
  { label: "Animação", value: "Animation" },
  { label: "Ficção Científica", value: "Sci-Fi" },
  { label: "Crime", value: "Crime" },
  { label: "Suspense", value: "Thriller" },
];

function SearchGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 12 }).map((_, idx) => (
        <div
          key={idx}
          className="aspect-[1.74033/1] w-full animate-pulse rounded-[12px] bg-zinc-900/80"
        />
      ))}
    </div>
  );
}

/**
 * Conteúdo assíncrono da página de busca (`/search?title=...&genre=...`).
 * No Next.js 16, `searchParams` é uma `Promise` e precisa ser aguardada dentro de
 * `<Suspense>` (em `SearchPage`) para manter a compatibilidade com `cacheComponents: true`.
 */
async function SearchResultsContent({
  searchParams,
}: {
  searchParams: Promise<{ title?: string; genre?: string }>;
}) {
  const { title = "", genre = "" } = await searchParams;
  const movies = await searchMovies(title, genre);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            {title ? (
              <>
                Resultados para: <span className="text-red-500">{title}</span>
              </>
            ) : genre ? (
              <>
                Gênero: <span className="text-red-500">{genre}</span>
              </>
            ) : (
              "Explorar catálogo GatoFlix"
            )}
          </h1>
          <span className="text-sm text-zinc-400">
            {movies.length} {movies.length === 1 ? "título" : "títulos"}
          </span>
        </div>

        {/* Genre Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {QUICK_GENRES.map((item) => {
            const active = genre.toLowerCase() === item.value.toLowerCase();
            const qs = new URLSearchParams();
            if (title) qs.set("title", title);
            if (item.value) qs.set("genre", item.value);
            const href = qs.toString() ? `/search?${qs.toString()}` : "/search";

            return (
              <Link
                key={item.label}
                href={href}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "border-red-500 bg-red-600 text-white shadow-lg"
                    : "border-white/15 bg-white/5 text-zinc-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {movies.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
          <p className="text-lg font-semibold text-white">
            Nenhum título encontrado
          </p>
          <p className="mt-2 text-sm text-zinc-400">
            Tente buscar outro termo ou limpar os filtros de gênero.
          </p>
          <Link
            href="/search"
            className="mt-6 inline-flex rounded-lg bg-white px-5 py-2 text-sm font-bold text-black transition hover:bg-zinc-200"
          >
            Ver todo o catálogo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ title?: string; genre?: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0c]">
      <Header />
      <main className="mx-auto w-full max-w-[1480px] flex-1 px-4 pt-28 pb-16 sm:px-8 lg:px-14">
        <Suspense fallback={<SearchGridSkeleton />}>
          <SearchResultsContent searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
