// ─────────────────────────────────────────────────────────────
// Reads content from the Sanity admin panel (studio/) at build time.
// Set PUBLIC_SANITY_PROJECT_ID in .env (or on the host) to turn it on;
// without it, the sample data in properties.ts / news.ts is used.
// ─────────────────────────────────────────────────────────────
export const SANITY_ID = import.meta.env.PUBLIC_SANITY_PROJECT_ID as string | undefined;
const DATASET = (import.meta.env.PUBLIC_SANITY_DATASET as string | undefined) || "production";

export async function sanityQuery<T = any>(query: string): Promise<T> {
  // api (not apicdn): always the latest published content, no CDN delay
  const url = `https://${SANITY_ID}.api.sanity.io/v2025-01-01/data/query/${DATASET}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity request failed: ${res.status} ${await res.text()}`);
  return ((await res.json()) as { result: T }).result;
}

/** Sanity resizes images on the fly and serves WebP/AVIF automatically */
export const sanityImage = (url: string, width = 1600) => `${url}?w=${width}&auto=format&q=80`;
