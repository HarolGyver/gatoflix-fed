/**
 * Cliente HTTP leve para consumo opcional de uma API REST externa (`process.env.API_URL`).
 * Quando `API_URL` não estiver definida ou falhar dentro do timeout (3s), retorna `null`
 * para que `MovieService.ts` faça fallback transparente ao catálogo local (`app/data/catalog.ts`).
 */
export interface ApiQueryParams {
  [key: string]: string | number | boolean | undefined;
}

export interface RequestOptions {
  page?: number;
  _limit?: number;
  rating_like?: string;
}

export const defaultOptions: RequestOptions = {
  page: 1,
  _limit: 10,
};

function getValidatedApiUrl(): string | null {
  const rawUrl = process.env.API_URL?.trim();
  if (!rawUrl) {
    return null;
  }

  try {
    const parsed = new URL(rawUrl);
    const isLocalhost =
      parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
    const isSafeProtocol =
      parsed.protocol === "https:" ||
      (parsed.protocol === "http:" && isLocalhost);

    if (!isSafeProtocol) {
      return null;
    }

    return rawUrl.replace(/\/+$/, "");
  } catch {
    return null;
  }
}

export function buildQueryString(params: ApiQueryParams): string {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([key, value]) => [key, String(value)]);

  const serialized = new URLSearchParams(Object.fromEntries(query)).toString();
  return serialized ? `?${serialized}` : "";
}

export async function apiRequest<T>(
  endpoint: string,
  query: ApiQueryParams = {},
  options: RequestOptions = {}
): Promise<T | null> {
  const baseUrl = getValidatedApiUrl();
  if (!baseUrl) {
    return null;
  }

  const mergedOptions: RequestOptions = { ...defaultOptions, ...options };
  const queryString = buildQueryString({ ...query, ...mergedOptions });
  const normalizedEndpoint = endpoint.replace(/^\/+/, "");

  try {
    const response = await fetch(
      `${baseUrl}/${normalizedEndpoint}${queryString}`,
      {
        signal: AbortSignal.timeout(3000),
      }
    );

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}
