const ALLOWED_TRAILER_HOSTS = new Set([
  "www.youtube.com",
  "youtube.com",
  "youtu.be",
]);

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
