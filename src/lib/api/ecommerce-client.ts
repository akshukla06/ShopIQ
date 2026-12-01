import type { RetailerId } from '../types';

export interface StoreOfferSummary {
  retailerId: RetailerId;
  retailer: string;
  retailerProductId: string;
  price: number;
  originalPrice: number;
  discount: number;
  productUrl: string;
  availability: 'IN_STOCK' | 'OUT_OF_STOCK';
  rating?: number;
  promoNote?: string;
}

export interface NormalizedProduct {
  id: string;
  title: string;
  brand: string;
  category?: string;
  image: string;
  images?: string[];
  price: number;
  originalPrice: number;
  mrp?: number;
  discount: number;
  currency: string;
  retailer: string;
  retailerId?: RetailerId;
  retailerProductId: string;
  productUrl: string;
  availability: 'IN_STOCK' | 'OUT_OF_STOCK';
  rating: number;
  reviewCount: number;
  lastUpdated: string;
  marketplace?: string;
  url?: string;
  inStock?: boolean;
  highlights?: string[];
  promoNote?: string;
  offers?: StoreOfferSummary[];
}

interface ShopifyStoreConfig {
  id: RetailerId;
  name: string;
  baseUrl: string;
  defaultCategory: string;
  defaultRating: number;
}

const SHOPIFY_STORES: ShopifyStoreConfig[] = [
  {
    id: 'headphonezone',
    name: 'Headphone Zone',
    baseUrl: 'https://www.headphonezone.in',
    defaultCategory: 'Audio',
    defaultRating: 4.7,
  },
  {
    id: 'boat',
    name: 'boAt',
    baseUrl: 'https://www.boat-lifestyle.com',
    defaultCategory: 'Audio',
    defaultRating: 4.4,
  },
  {
    id: 'noise',
    name: 'Noise',
    baseUrl: 'https://www.gonoise.com',
    defaultCategory: 'Wearables',
    defaultRating: 4.3,
  },
  {
    id: 'snitch',
    name: 'Snitch',
    baseUrl: 'https://www.snitch.co.in',
    defaultCategory: 'Fashion',
    defaultRating: 4.4,
  },
];

const BROWSER_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'application/json, text/plain, */*',
};

const CACHE_TTL_MS = 5 * 60 * 1000;
const productCache = new Map<string, { product: NormalizedProduct; expiresAt: number }>();
const searchCache = new Map<string, { products: NormalizedProduct[]; expiresAt: number }>();

function cacheProducts(products: NormalizedProduct[]) {
  const expiresAt = Date.now() + CACHE_TTL_MS;
  for (const p of products) {
    productCache.set(p.id, { product: p, expiresAt });
    if (p.offers) {
      for (const offer of p.offers) {
        const offerId = `${offer.retailerId}--${offer.retailerProductId}`;
        if (!productCache.has(offerId)) {
          productCache.set(offerId, { product: p, expiresAt });
        }
      }
    }
  }
}

export function getCachedProduct(id: string): NormalizedProduct | null {
  const hit = productCache.get(id);
  if (hit && hit.expiresAt > Date.now()) {
    return hit.product;
  }
  return null;
}

function normalizeImageUrl(url?: string | null): string {
  if (!url) return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800';
  if (url.startsWith('//')) return `https:${url}`;
  return url;
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function inferCategory(title: string, rawCategory?: string): string {
  const text = `${title} ${rawCategory || ''}`.toLowerCase();
  if (/(iphone|smartphone|mobile|galaxy s|galaxy a|galaxy z|oneplus|redmi|realme|pixel|vivo|oppo|phone)/.test(text)) {
    return 'Mobiles';
  }
  if (/(macbook|laptop|notebook|thinkpad|ideapad|vivobook|zenbook|pavilion|inspiron|rog|chromebook)/.test(text)) {
    return 'Laptops';
  }
  if (/(headphone|earbud|earphone|airpods|airdopes|iem|speaker|soundbar|anc|bluetooth audio|tws)/.test(text)) {
    return 'Audio';
  }
  if (/(television|smart tv|oled|qled|bravia|\btv\b)/.test(text)) {
    return 'TVs';
  }
  if (/(playstation|ps5|xbox|nintendo|gaming console|controller)/.test(text)) {
    return 'Gaming';
  }
  if (/(camera|dslr|mirrorless|gopro|lens)/.test(text)) {
    return 'Cameras';
  }
  if (/(watch|smartwatch|band|wearable|noisefit)/.test(text)) {
    return 'Wearables';
  }
  if (/(shirt|t-shirt|jeans|jacket|hoodie|trouser|kurta|dress|sneaker|shoe|apparel)/.test(text)) {
    return 'Fashion';
  }
  if (/(refrigerator|fridge|washing machine|air conditioner|\bac\b|microwave|vacuum|purifier|fryer)/.test(text)) {
    return 'Appliances';
  }
  return rawCategory || 'Electronics';
}

function extractStorage(text: string): string | null {
  const m = text.match(/(\d+\s*(?:gb|tb))/i);
  return m ? m[1].replace(/\s+/g, '').toUpperCase() : null;
}

function tokenizeModel(title: string): Set<string> {
  const stopWords = new Set([
    'with', 'and', 'for', 'the', 'new', 'edition', 'series', 'india',
    'black', 'white', 'blue', 'green', 'red', 'silver', 'gold', 'grey', 'gray',
    'pink', 'purple', 'titanium', 'obsidian', 'midnight', 'starlight', 'cosmic',
    'orange', 'natural', 'ultramarine', 'teal', 'desert', '5g', '4g', 'wifi',
  ]);
  const cleaned = title
    .toLowerCase()
    .replace(/(\d+)\s+(gb|tb|mah|hz|mm|inch|w)\b/g, '$1$2')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !stopWords.has(t));
  return new Set(cleaned);
}

function areSameProduct(a: NormalizedProduct, b: NormalizedProduct): boolean {
  if (a.brand && b.brand && a.brand.toLowerCase() !== b.brand.toLowerCase()) {
    return false;
  }
  const storageA = extractStorage(a.title);
  const storageB = extractStorage(b.title);
  if (storageA && storageB && storageA !== storageB) {
    return false;
  }
  const tokensA = tokenizeModel(a.title);
  const tokensB = tokenizeModel(b.title);
  if (tokensA.size === 0 || tokensB.size === 0) return false;

  let intersection = 0;
  for (const t of tokensA) {
    if (tokensB.has(t)) intersection++;
  }
  const union = tokensA.size + tokensB.size - intersection;
  const jaccard = union > 0 ? intersection / union : 0;
  return jaccard >= 0.72;
}

function mergeCrossStoreProducts(items: NormalizedProduct[]): NormalizedProduct[] {
  const groups: NormalizedProduct[] = [];

  for (const item of items) {
    const itemOffer: StoreOfferSummary = {
      retailerId: item.retailerId || 'croma',
      retailer: item.retailer,
      retailerProductId: item.retailerProductId,
      price: item.price,
      originalPrice: item.originalPrice,
      discount: item.discount,
      productUrl: item.productUrl,
      availability: item.availability,
      rating: item.rating,
      promoNote: item.promoNote,
    };

    const existing = groups.find((g) => areSameProduct(g, item));
    if (!existing) {
      groups.push({
        ...item,
        offers: [itemOffer],
      });
      continue;
    }

    const offers = existing.offers || [];
    const alreadyFromStore = offers.some((o) => o.retailerId === itemOffer.retailerId);
    if (!alreadyFromStore) {
      offers.push(itemOffer);
      offers.sort((a, b) => a.price - b.price);
      const best = offers[0];
      existing.price = best.price;
      existing.originalPrice = Math.max(existing.originalPrice, best.originalPrice);
      existing.mrp = existing.originalPrice;
      existing.discount = best.discount;
      existing.retailer = best.retailer;
      existing.retailerId = best.retailerId;
      existing.productUrl = best.productUrl;
      existing.url = best.productUrl;
      existing.marketplace = best.retailer;
      if ((!existing.highlights || existing.highlights.length === 0) && item.highlights?.length) {
        existing.highlights = item.highlights;
      }
      if ((!existing.images || existing.images.length <= 1) && item.images && item.images.length > 1) {
        existing.images = item.images;
      }
    }
  }

  return groups;
}

function scoreRelevance(product: NormalizedProduct, query: string): number {
  const q = query.toLowerCase().trim();
  const title = product.title.toLowerCase();
  const brand = product.brand.toLowerCase();
  let score = 0;

  if (title.includes(q)) score += 50;
  const terms = q.split(/\s+/).filter(Boolean);
  for (const term of terms) {
    if (title.includes(term)) score += 15;
    if (brand.includes(term)) score += 10;
  }
  if ((product.offers?.length || 1) > 1) score += 20;
  if (product.availability === 'IN_STOCK') score += 5;
  return score;
}

async function fetchCromaProducts(query: string): Promise<NormalizedProduct[]> {
  try {
    const url = `https://api.croma.com/searchservices/v1/search?currentPage=0&query=${encodeURIComponent(
      query
    )}:relevance&fields=FULL&channel=WEB&channelCode=400049`;

    const res = await fetch(url, {
      headers: BROWSER_HEADERS,
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 120 },
    });
    if (!res.ok) return [];

    const data = await res.json();
    const rawProducts: any[] = data?.products || [];
    const now = new Date().toISOString();

    return rawProducts
      .map((p): NormalizedProduct | null => {
        const price = Math.round(Number(p?.price?.value || p?.pincodePrice?.value || 0));
        if (!price || !p?.name || !p?.code) return null;

        const mrp = Math.round(Number(p?.mrp?.value || price));
        const originalPrice = mrp >= price ? mrp : price;
        const parsedDisc = parseInt(String(p?.discountValue || '0').replace('%', ''), 10);
        const discount =
          parsedDisc > 0
            ? parsedDisc
            : originalPrice > price
            ? Math.round(((originalPrice - price) / originalPrice) * 100)
            : 0;

        const productUrl = p.url?.startsWith('http')
          ? p.url
          : `https://www.croma.com${p.url || `/p/${p.code}`}`;

        const highlights: string[] = [];
        if (typeof p.quickViewDesc === 'string') {
          const liMatches = p.quickViewDesc.match(/<li[^>]*>(.*?)<\/li>/gi) || [];
          for (const li of liMatches.slice(0, 6)) {
            const clean = stripHtmlTags(li);
            if (clean) highlights.push(clean);
          }
        }

        const image = normalizeImageUrl(p.plpImage);
        const stockCount = Array.isArray(p.stockFlag) ? p.stockFlag.length : 1;

        return {
          id: `croma--${p.code}`,
          title: String(p.name).trim(),
          brand: String(p.manufacturer || p.name.split(' ')[0] || 'Brand').trim(),
          category: inferCategory(p.name, p.categoryName),
          image,
          images: [image],
          price,
          originalPrice,
          mrp: originalPrice,
          discount,
          currency: 'INR',
          retailer: 'Croma',
          retailerId: 'croma',
          retailerProductId: String(p.code),
          productUrl,
          url: productUrl,
          marketplace: 'Croma',
          availability: stockCount > 0 ? 'IN_STOCK' : 'OUT_OF_STOCK',
          inStock: stockCount > 0,
          rating: Number(p.finalReviewRating || p.averageRating || 4.4),
          reviewCount: Number(p.finalReviewRatingCount || 48),
          lastUpdated: now,
          highlights,
          promoNote: p.productMessage ? String(p.productMessage) : undefined,
        };
      })
      .filter((x): x is NormalizedProduct => x !== null);
  } catch (err) {
    console.warn('Croma live fetch failed:', err);
    return [];
  }
}

function mapRelianceItem(p: any): NormalizedProduct | null {
  const price = Math.round(Number(p?.price?.effective?.min || 0));
  if (!price || !p?.name || !p?.slug) return null;

  const mrp = Math.round(Number(p?.price?.marked?.min || price));
  const originalPrice = mrp >= price ? mrp : price;
  const discount =
    originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const images = Array.isArray(p.medias)
    ? p.medias
        .filter((m: any) => m?.type === 'image' && m?.url)
        .map((m: any) => normalizeImageUrl(m.url))
    : [];

  const metaArr: Array<{ key: string; value: string }> = Array.isArray(p._custom_meta)
    ? p._custom_meta
    : [];
  const metaMap = new Map(metaArr.map((m) => [m.key, m.value]));
  const rating = parseFloat(metaMap.get('averageRating') || '0') || 4.4;
  const reviewCount = parseInt(metaMap.get('ratingsCount') || '0', 10) || 64;

  const attrs = p.attributes || {};
  const highlights: string[] = [];
  const attrLabels: Array<[string, string]> = [
    ['screen_size_diagonal', 'Display'],
    ['processor', 'Processor'],
    ['ram', 'RAM'],
    ['internal_memory', 'Storage'],
    ['primary_camera', 'Camera'],
    ['battery_capacity', 'Battery'],
    ['operating_system', 'OS'],
    ['bluetooth_version', 'Bluetooth'],
    ['quick_charge', 'Fast Charge'],
  ];
  for (const [key, label] of attrLabels) {
    if (attrs[key]) {
      highlights.push(`${label}: ${attrs[key]}`);
    }
  }

  const productUrl = `https://www.reliancedigital.in/product/${p.slug}`;
  const rawCategory = p.categories?.[0]?.name || p.category_map?.l3?.name;

  return {
    id: `reliance--${p.slug}`,
    title: String(p.name).trim(),
    brand: String(p.brand?.name || p.name.split(' ')[0] || 'Brand').trim(),
    category: inferCategory(p.name, rawCategory),
    image: images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    images: images.length > 0 ? images : undefined,
    price,
    originalPrice,
    mrp: originalPrice,
    discount,
    currency: 'INR',
    retailer: 'Reliance Digital',
    retailerId: 'reliance',
    retailerProductId: String(p.slug),
    productUrl,
    url: productUrl,
    marketplace: 'Reliance Digital',
    availability: p.sellable === false ? 'OUT_OF_STOCK' : 'IN_STOCK',
    inStock: p.sellable !== false,
    rating,
    reviewCount,
    lastUpdated: new Date().toISOString(),
    highlights: highlights.slice(0, 6),
    promoNote: p.teaser_tag ? String(p.teaser_tag).replace(/\|/g, ' · ') : undefined,
  };
}

async function fetchRelianceProducts(query: string): Promise<NormalizedProduct[]> {
  try {
    const url = `https://www.reliancedigital.in/ext/raven-api/catalog/v1.0/products?q=${encodeURIComponent(
      query
    )}&page_size=12`;

    const res = await fetch(url, {
      headers: BROWSER_HEADERS,
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 120 },
    });
    if (!res.ok) return [];

    const data = await res.json();
    const rawItems: any[] = data?.items || [];
    return rawItems.map(mapRelianceItem).filter((x): x is NormalizedProduct => x !== null);
  } catch (err) {
    console.warn('Reliance Digital live fetch failed:', err);
    return [];
  }
}

async function fetchShopifyStoreProducts(
  store: ShopifyStoreConfig,
  query: string
): Promise<NormalizedProduct[]> {
  try {
    const url = `${store.baseUrl}/search/suggest.json?q=${encodeURIComponent(
      query
    )}&resources[type]=product&resources[limit]=6`;

    const res = await fetch(url, {
      headers: BROWSER_HEADERS,
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 120 },
    });
    if (!res.ok) return [];

    const data = await res.json();
    const rawProducts: any[] = data?.resources?.results?.products || [];
    const now = new Date().toISOString();

    const queryTerms = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 3);

    return rawProducts
      .map((p): NormalizedProduct | null => {
        const price = Math.round(Number(p?.price || p?.price_min || 0));
        if (!price || !p?.title) return null;

        const searchableText = `${p.title} ${p.type || ''} ${p.vendor || ''}`.toLowerCase();
        if (queryTerms.length > 0 && !queryTerms.some((term) => searchableText.includes(term))) {
          return null;
        }

        const handle =
          p.handle ||
          (typeof p.url === 'string' ? p.url.split('/products/')[1]?.split('?')[0] : '') ||
          String(p.id);
        if (!handle) return null;

        const mrpRaw = Math.round(
          Number(p?.compare_at_price_max || p?.compare_at_price_min || price)
        );
        const originalPrice = mrpRaw >= price ? mrpRaw : price;
        const discount =
          originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

        const image = normalizeImageUrl(p.image || p.featured_image?.url);
        const productUrl = `${store.baseUrl}/products/${handle}`;
        const highlights: string[] = [];
        if (p.type) highlights.push(`Type: ${p.type}`);
        if (p.vendor) highlights.push(`Official Brand: ${p.vendor}`);
        if (Array.isArray(p.tags)) {
          const cleanTags = p.tags
            .filter((t: string) => typeof t === 'string' && !t.includes('_') && t.length < 28)
            .slice(0, 3);
          if (cleanTags.length) highlights.push(`Tags: ${cleanTags.join(', ')}`);
        }

        return {
          id: `${store.id}--${handle}`,
          title: String(p.title).trim(),
          brand: String(p.vendor || store.name).trim(),
          category: inferCategory(p.title, p.type || store.defaultCategory),
          image,
          images: [image],
          price,
          originalPrice,
          mrp: originalPrice,
          discount,
          currency: 'INR',
          retailer: store.name,
          retailerId: store.id,
          retailerProductId: handle,
          productUrl,
          url: productUrl,
          marketplace: store.name,
          availability: p.available === false ? 'OUT_OF_STOCK' : 'IN_STOCK',
          inStock: p.available !== false,
          rating: store.defaultRating,
          reviewCount: 85,
          lastUpdated: now,
          highlights,
        };
      })
      .filter((x): x is NormalizedProduct => x !== null);
  } catch (err) {
    console.warn(`${store.name} live fetch failed:`, err);
    return [];
  }
}

async function fetchSerpApiGoogleShopping(query: string): Promise<NormalizedProduct[]> {
  const serpKey = process.env.SERPAPI_KEY;
  if (!serpKey) return [];

  try {
    const url = new URL('https://serpapi.com/search.json');
    url.searchParams.set('engine', 'google_shopping');
    url.searchParams.set('q', query);
    url.searchParams.set('gl', 'in');
    url.searchParams.set('hl', 'en');
    url.searchParams.set('api_key', serpKey);

    const res = await fetch(url.toString(), { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return [];

    const data = await res.json();
    const results: any[] = data?.shopping_results || [];
    const now = new Date().toISOString();

    return results
      .slice(0, 10)
      .map((item, idx): NormalizedProduct | null => {
        const price = Math.round(Number(item.extracted_price || 0));
        if (!price || !item.title) return null;
        const source = String(item.source || 'Online Store');
        const lowerSource = source.toLowerCase();
        const retailerId: RetailerId = lowerSource.includes('amazon')
          ? 'amazon'
          : lowerSource.includes('flipkart')
          ? 'flipkart'
          : lowerSource.includes('croma')
          ? 'croma'
          : lowerSource.includes('reliance')
          ? 'reliance'
          : 'amazon';

        const mrp = Math.round(Number(item.extracted_old_price || price));
        const originalPrice = mrp >= price ? mrp : price;
        const discount =
          originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

        return {
          id: `${retailerId}--${item.product_id || idx}`,
          title: String(item.title),
          brand: String(item.title.split(' ')[0] || 'Brand'),
          category: inferCategory(item.title),
          image: normalizeImageUrl(item.thumbnail),
          price,
          originalPrice,
          mrp: originalPrice,
          discount,
          currency: 'INR',
          retailer: source,
          retailerId,
          retailerProductId: String(item.product_id || idx),
          productUrl: String(item.link || item.product_link || 'https://www.google.co.in/shopping'),
          availability: 'IN_STOCK',
          rating: Number(item.rating || 4.4),
          reviewCount: Number(item.reviews || 100),
          lastUpdated: now,
        };
      })
      .filter((x): x is NormalizedProduct => x !== null);
  } catch {
    return [];
  }
}

export async function fetchAndNormalizeProducts(query: string): Promise<NormalizedProduct[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const cacheKey = cleanQuery.toLowerCase();
  const cachedSearch = searchCache.get(cacheKey);
  if (cachedSearch && cachedSearch.expiresAt > Date.now()) {
    return cachedSearch.products;
  }

  const results = await Promise.allSettled([
    fetchCromaProducts(cleanQuery),
    fetchRelianceProducts(cleanQuery),
    ...SHOPIFY_STORES.map((store) => fetchShopifyStoreProducts(store, cleanQuery)),
    fetchSerpApiGoogleShopping(cleanQuery),
  ]);

  const combined: NormalizedProduct[] = [];
  for (const res of results) {
    if (res.status === 'fulfilled' && res.value.length > 0) {
      combined.push(...res.value);
    }
  }

  const merged = mergeCrossStoreProducts(combined);
  merged.sort((a, b) => scoreRelevance(b, cleanQuery) - scoreRelevance(a, cleanQuery));

  cacheProducts(merged);
  if (merged.length > 0) {
    searchCache.set(cacheKey, { products: merged, expiresAt: Date.now() + CACHE_TTL_MS });
  }

  return merged;
}

export async function fetchLiveProductById(id: string): Promise<NormalizedProduct | null> {
  const cached = getCachedProduct(id);
  if (cached) return cached;

  const sepIdx = id.indexOf('--');
  if (sepIdx === -1) return null;

  const storePrefix = id.slice(0, sepIdx) as RetailerId;
  const nativeId = id.slice(sepIdx + 2);
  if (!nativeId) return null;

  let primary: NormalizedProduct | null = null;

  if (storePrefix === 'croma') {
    const cromaHits = await fetchCromaProducts(nativeId);
    primary = cromaHits.find((p) => p.retailerProductId === nativeId) || cromaHits[0] || null;
  } else if (storePrefix === 'reliance') {
    try {
      const res = await fetch(
        `https://www.reliancedigital.in/ext/raven-api/catalog/v1.0/products/${encodeURIComponent(nativeId)}`,
        { headers: BROWSER_HEADERS, signal: AbortSignal.timeout(6000) }
      );
      if (res.ok) {
        const data = await res.json();
        primary = mapRelianceItem(data);
      }
    } catch {
      const relHits = await fetchRelianceProducts(nativeId.replace(/-/g, ' '));
      primary = relHits.find((p) => p.retailerProductId === nativeId) || relHits[0] || null;
    }
  } else {
    const shopifyStore = SHOPIFY_STORES.find((s) => s.id === storePrefix);
    if (shopifyStore) {
      try {
        const res = await fetch(`${shopifyStore.baseUrl}/products/${encodeURIComponent(nativeId)}.js`, {
          headers: BROWSER_HEADERS,
          signal: AbortSignal.timeout(5000),
        });
        if (res.ok) {
          const p = await res.json();
          const price = Math.round(Number(p.price || 0) / 100);
          const mrp = Math.round(Number(p.compare_at_price || p.price || 0) / 100);
          const originalPrice = mrp >= price ? mrp : price;
          const discount =
            originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
          const imgs: string[] = Array.isArray(p.images)
            ? p.images.map((u: string) => normalizeImageUrl(u))
            : [];
          const productUrl = `${shopifyStore.baseUrl}/products/${p.handle || nativeId}`;

          primary = {
            id,
            title: String(p.title),
            brand: String(p.vendor || shopifyStore.name),
            category: inferCategory(p.title, p.type || shopifyStore.defaultCategory),
            image: imgs[0] || normalizeImageUrl(p.featured_image),
            images: imgs.length > 0 ? imgs : undefined,
            price,
            originalPrice,
            mrp: originalPrice,
            discount,
            currency: 'INR',
            retailer: shopifyStore.name,
            retailerId: shopifyStore.id,
            retailerProductId: nativeId,
            productUrl,
            url: productUrl,
            marketplace: shopifyStore.name,
            availability: p.available === false ? 'OUT_OF_STOCK' : 'IN_STOCK',
            inStock: p.available !== false,
            rating: shopifyStore.defaultRating,
            reviewCount: 85,
            lastUpdated: new Date().toISOString(),
            highlights: [
              p.type ? `Type: ${p.type}` : '',
              p.vendor ? `Official Brand: ${p.vendor}` : '',
              p.description ? stripHtmlTags(p.description).slice(0, 140) : '',
            ].filter(Boolean),
          };
        }
      } catch {
        // Ignore network error, return null below
      }
    }
  }

  if (!primary) return null;

  // Cross-check other live stores for multi-store price comparison
  const shortQuery = primary.title
    .replace(/\(.*?\)/g, ' ')
    .split(/\s+/)
    .slice(0, 4)
    .join(' ');
  const comparisonCandidates = await fetchAndNormalizeProducts(shortQuery);
  const matchedGroup = comparisonCandidates.find(
    (c) => c.id === primary!.id || areSameProduct(c, primary!)
  );

  if (matchedGroup && (matchedGroup.offers?.length || 0) > 1) {
    const enriched: NormalizedProduct = {
      ...matchedGroup,
      id: primary.id,
      images: primary.images && primary.images.length > (matchedGroup.images?.length || 0)
        ? primary.images
        : matchedGroup.images,
      highlights: primary.highlights?.length ? primary.highlights : matchedGroup.highlights,
    };
    cacheProducts([enriched]);
    return enriched;
  }

  const singleOffer: StoreOfferSummary = {
    retailerId: primary.retailerId || storePrefix,
    retailer: primary.retailer,
    retailerProductId: primary.retailerProductId,
    price: primary.price,
    originalPrice: primary.originalPrice,
    discount: primary.discount,
    productUrl: primary.productUrl,
    availability: primary.availability,
    rating: primary.rating,
    promoNote: primary.promoNote,
  };
  const enrichedSingle = { ...primary, offers: [singleOffer] };
  cacheProducts([enrichedSingle]);
  return enrichedSingle;
}

export async function fetchHomeHighlights(): Promise<{
  trending: NormalizedProduct[];
  priceDrops: NormalizedProduct[];
  featuredComparison: NormalizedProduct | null;
}> {
  const queries = ['iphone', 'laptop', 'sony headphones', 'smartwatch'];
  const batches = await Promise.all(queries.map((q) => fetchAndNormalizeProducts(q)));
  const seen = new Set<string>();
  const all: NormalizedProduct[] = [];

  for (const batch of batches) {
    for (const p of batch) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        all.push(p);
      }
    }
  }

  const multiStore = all.filter((p) => (p.offers?.length || 0) > 1);
  const discounted = all
    .filter((p) => p.originalPrice > p.price && p.discount >= 5)
    .sort((a, b) => b.originalPrice - b.price - (a.originalPrice - a.price));

  const trending = [...multiStore, ...all.filter((p) => !multiStore.includes(p))].slice(0, 8);
  const priceDrops = (discounted.length >= 4 ? discounted : all).slice(0, 8);
  const featuredComparison = multiStore[0] || all[0] || null;

  return { trending, priceDrops, featuredComparison };
}
