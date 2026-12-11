import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Cinzel,
  Geist,
  Geist_Mono,
  Inter,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GatoFlix TV — Streaming Cinematográfico",
  description:
    "Plataforma de streaming GatoFlix TV com catálogo de séries e filmes em alta definição, áudio espacial e destaques como The Chosen 6ª Temporada.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} ${barlowCondensed.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden bg-[#141414] font-sans text-white antialiased selection:bg-red-600/80 selection:text-white">
        {children}
      </body>
    </html>
  );
}
