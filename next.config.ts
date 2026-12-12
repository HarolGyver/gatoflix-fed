import type { NextConfig } from "next";

/**
 * Configuração principal do Next.js 16 (App Router + Turbopack).
 *
 * Pontos de manutenção:
 * - Ao adicionar novos domínios externos de pôsteres/vídeos, libere-os tanto em
 *   `images.remotePatterns` quanto nas diretivas `img-src` / `media-src` da CSP.
 * - `cacheComponents: true` exige que componentes que leem dados dinâmicos
 *   (`useSearchParams`, `params`, `searchParams`) estejam dentro de `<Suspense>`.
 */

// TODO(security): 'unsafe-inline' is temporarily kept in script-src and style-src
// to support Next.js 16 static shell prerendering under cacheComponents: true.
// Replace with per-request cryptographic nonces via Next.js proxy.ts when dynamic
// request-time rendering is introduced for authenticated routes.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "img-src 'self' data: blob: https://m.media-amazon.com",
  "media-src 'self' https://stream.mux.com https://tr.vid.web.acsta.net",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline'",
  "connect-src 'self'",
].join("; ");

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
