import Image from "next/image";
import Link from "next/link";
import React from "react";

/**
 * Layout compartilhado pelas rotas `/auth/login`, `/auth/register` e `/auth/forgot-password`.
 * Aplica o fundo animado `/backgroundgif.gif` com vinheta escura e a logo animada no topo.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0c] px-4 py-12 text-white">
      <div className="pointer-events-none fixed inset-0 z-0">
        <Image
          src="/backgroundgif.gif"
          alt=""
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#0a0a0c]/75 to-black/95" />
      </div>

      <div className="relative z-10 mb-8">
        <Link href="/" aria-label="Voltar para GatoFlix TV">
          <Image
            src="/logogatoflixtvGIf.gif"
            alt="GatoFlix TV"
            width={176}
            height={99}
            unoptimized
            priority
            className="h-auto w-44 mix-blend-screen drop-shadow-[0_0_20px_rgba(255,77,46,0.45)] transition-transform duration-300 hover:scale-105"
          />
        </Link>
      </div>

      <main className="relative z-10 w-full max-w-md">{children}</main>
    </div>
  );
}
