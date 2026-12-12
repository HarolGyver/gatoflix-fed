/**
 * Domínios explicitamente autorizados para abertura externa de trailers.
 * Impede injeção de esquemas perigosos (`javascript:`, `data:`) ou redirecionamentos abertos.
 */
const ALLOWED_TRAILER_HOSTS = new Set([
  "www.youtube.com",
  "youtube.com",
  "youtu.be",
]);

/**
 * Valida se uma URL de trailer usa HTTPS e pertence à allow-list do YouTube.
 * Retorna a URL normalizada ou `null` quando inválida/não autorizada.
 */
export function getSafeTrailerUrl(url?: string): string | null {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    if (
      parsed.protocol === "https:" &&
      ALLOWED_TRAILER_HOSTS.has(parsed.hostname)
    ) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
