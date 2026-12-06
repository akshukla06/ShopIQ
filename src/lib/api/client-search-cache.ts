import type { NormalizedProduct } from './ecommerce-client';

const CLIENT_CACHE_TTL = 5 * 60 * 1000;
const memCache = new Map<string, { products: NormalizedProduct[]; expiresAt: number }>();
const inflightMap = new Map<string, Promise<NormalizedProduct[]>>();

export async function fetchProductsCached(query: string): Promise<NormalizedProduct[]> {
  const clean = query.trim();
  if (!clean) return [];

  const key = clean.toLowerCase();
  const now = Date.now();

  const memHit = memCache.get(key);
  if (memHit && memHit.expiresAt > now) {
    return memHit.products;
  }

  if (typeof window !== 'undefined') {
    try {
      const raw = sessionStorage.getItem(`shopiq_q_${key}`);
      if (raw) {
        const parsed = JSON.parse(raw) as { products: NormalizedProduct[]; expiresAt: number };
        if (parsed.expiresAt > now && Array.isArray(parsed.products)) {
          memCache.set(key, parsed);
          return parsed.products;
        }
      }
    } catch {
      // ignore storage quota errors
    }
  }

  const inflight = inflightMap.get(key);
  if (inflight) return inflight;

  const req = fetch(`/api/products/search?q=${encodeURIComponent(clean)}`)
    .then(async (res) => {
      if (!res.ok) return [];
      const data = await res.json();
      const products: NormalizedProduct[] = data.products || [];
      if (products.length > 0) {
        const entry = { products, expiresAt: Date.now() + CLIENT_CACHE_TTL };
        memCache.set(key, entry);
        if (typeof window !== 'undefined') {
          try {
            sessionStorage.setItem(`shopiq_q_${key}`, JSON.stringify(entry));
          } catch {
            // ignore
          }
        }
      }
      return products;
    })
    .catch(() => [] as NormalizedProduct[])
    .finally(() => {
      inflightMap.delete(key);
    });

  inflightMap.set(key, req);
  return req;
}
