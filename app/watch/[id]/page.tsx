import Link from "next/link";
import React, { Suspense } from "react";
import Header from "@/app/components/Header";
import Player from "@/app/components/Player";
import { getMovieById, getStaticMovieIds } from "@/app/service/MovieService";

/**
 * Pré-gera os IDs principais em build (`cacheComponents: true` exige ao menos 1 param).
 * IDs adicionais não listados continuam sendo renderizados sob demanda via PPR.
 */
export async function generateStaticParams() {
  const ids = await getStaticMovieIds();
  return ids.map((id) => ({ id }));
}

/**
 * Página do player (`/watch/[id]?ep=N`).
 * Aguarda `params` e `searchParams` (Promises no Next.js 16) dentro de `<Suspense>`
 * e exibe um estado amigável caso o título não exista no catálogo.
 */
async function WatchContent({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ep?: string }>;
}) {
  const { id } = await params;
  const { ep } = await searchParams;
  const movie = await getMovieById(id);

  if (!movie) {
    return (
      <div className="flex min-h-screen flex-col bg-[#0a0a0c]">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <span className="rounded-full border border-red-500/30 bg-red-600/15 px-3 py-1 text-xs font-semibold text-red-300 uppercase">
            Indisponível
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
            Título não encontrado
          </h1>
          <p className="mt-3 max-w-md text-sm text-zinc-400">
            Desculpe, este filme ou episódio não está disponível no momento.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-lg bg-white px-6 py-2.5 text-sm font-bold text-black transition hover:bg-zinc-200"
          >
            Voltar ao catálogo
          </Link>
        </main>
      </div>
    );
  }

  const parsedEp = ep ? Number(ep) : undefined;
  const episodeNumber =
    parsedEp && Number.isFinite(parsedEp) ? parsedEp : undefined;

  return <Player movie={movie} episodeNumber={episodeNumber} />;
}

export default function WatchPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ep?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-black text-sm text-zinc-400">
          Carregando player GatoFlix...
        </div>
      }
    >
      <WatchContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
