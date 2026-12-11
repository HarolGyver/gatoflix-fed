import Image from "next/image";
import { Banner } from "./components/Banner";
import { Footer } from "./components/Footer";
import Header from "./components/Header";
import { MovieRow } from "./components/MovieRow";
import {
  getFeaturedMovie,
  getFeaturedMovies,
  getMoviesByGenre,
} from "./service/MovieService";

const GENRE_ROWS = [
  { title: "Drama", genre: "Drama" },
  { title: "Ação", genre: "Action" },
  { title: "Comédia", genre: "Comedy" },
  { title: "Animação", genre: "Animation" },
  { title: "Ficção Científica", genre: "Sci-Fi" },
];

export default async function Home() {
  const [featuredMovie, trendingMovies, ...genreRows] = await Promise.all([
    getFeaturedMovie("107"),
    getFeaturedMovies(10),
    ...GENRE_ROWS.map(async ({ title, genre }) => {
      const movies = await getMoviesByGenre(genre, { _limit: 12 });
      return { title, genre, movies };
    }),
  ]);

  return (
    <div className="relative min-h-screen bg-[#0a0a0c]">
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c] via-[#0a0a0c]/75 to-[#0a0a0c]" />
      </div>

      <Header />

      <main className="relative z-10 pb-8">
        <Banner movie={featuredMovie} />

        <div className="relative z-20 mt-2 space-y-6 sm:mt-4">
          <div id="em-alta" className="scroll-mt-24">
            <MovieRow
              sectionTitle="Em Alta no GatoFlix"
              movies={trendingMovies}
              showRanks
            />
          </div>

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
