import Image from "next/image";
import { Banner } from "./components/Banner";
import { Footer } from "./components/Footer";
import Header from "./components/Header";
import { MovieRow } from "./components/MovieRow";
import { TopTenRow } from "./components/TopTenRow";
import {
  getFeaturedMovies,
  getHeroBanners,
  getMoviesByGenre,
  getTopTenSeries,
} from "./service/MovieService";

/**
 * Seções de gênero exibidas abaixo dos destaques na Home.
 * `genre` deve corresponder ao valor em inglês presente em `db.json`.
 */
const GENRE_ROWS = [
  { title: "Drama", genre: "Drama" },
  { title: "Ação", genre: "Action" },
  { title: "Comédia", genre: "Comedy" },
  { title: "Animação", genre: "Animation" },
  { title: "Ficção Científica", genre: "Sci-Fi" },
];

/**
 * Página inicial (Server Component).
 * Busca em paralelo os 3 banners rotativos (`The Chosen`, `Dexter`, `Breaking Bad`),
 * a fileira "Em Alta", o "Brasil: top 10 em séries hoje" e as fileiras por gênero,
 * todos cacheados via `'use cache'` em `MovieService.ts`.
 */
export default async function Home() {
  const [heroBanners, trendingMovies, topTenSeries, ...genreRows] =
    await Promise.all([
      getHeroBanners(),
      getFeaturedMovies(10),
      getTopTenSeries(),
      ...GENRE_ROWS.map(async ({ title, genre }) => {
        const movies = await getMoviesByGenre(genre, { _limit: 12 });
        return { title, genre, movies };
      }),
    ]);

  return (
    <div className="relative min-h-screen bg-[#141414]">
      {/* Subtle animated GatoFlix wave background behind catalog rows */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-20">
        <Image
          src="/backgroundgif.gif"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141414] via-[#141414]/75 to-[#141414]" />
      </div>

      <Header />

      <main className="relative z-10 pb-8">
        <Banner movies={heroBanners} />

        <div className="relative z-20 mt-2 space-y-6 sm:mt-4">
          <div id="em-alta" className="scroll-mt-24">
            <MovieRow
              sectionTitle="Em Alta no GatoFlix"
              movies={trendingMovies}
              showRanks
            />
          </div>

          <TopTenRow
            sectionTitle="Brasil: top 10 em séries hoje"
            movies={topTenSeries}
          />

          {genreRows.map((row) => (
            <MovieRow
              key={row.genre}
              sectionTitle={row.title}
              genreSlug={row.genre}
              movies={row.movies}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
