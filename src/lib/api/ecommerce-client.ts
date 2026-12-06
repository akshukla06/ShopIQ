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
  {
    id: 'portronics',
    name: 'Portronics',
    baseUrl: 'https://www.portronics.com',
    defaultCategory: 'Electronics',
    defaultRating: 4.4,
  },
  {
    id: 'boultaudio',
    name: 'Boult Audio',
    baseUrl: 'https://www.boultaudio.com',
    defaultCategory: 'Audio',
    defaultRating: 4.3,
  },
  {
    id: 'fireboltt',
    name: 'Fire-Boltt',
    baseUrl: 'https://www.fireboltt.com',
    defaultCategory: 'Wearables',
    defaultRating: 4.3,
  },
  {
    id: 'campusshoes',
    name: 'Campus Shoes',
    baseUrl: 'https://www.campusshoes.com',
    defaultCategory: 'Fashion',
    defaultRating: 4.4,
  },
  {
    id: 'neemans',
    name: "Neeman's",
    baseUrl: 'https://www.neemans.com',
    defaultCategory: 'Fashion',
    defaultRating: 4.5,
  },
];

const BROWSER_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'application/json, text/plain, */*',
};

const CACHE_TTL_MS = 10 * 60 * 1000;
const STALE_TTL_MS = 30 * 60 * 1000;

interface SharedEcommerceCache {
  productCache: Map<string, { product: NormalizedProduct; expiresAt: number }>;
  searchCache: Map<string, { products: NormalizedProduct[]; freshUntil: number; staleUntil: number }>;
  inflight: Map<string, Promise<NormalizedProduct[]>>;
}

const globalForShopCache = globalThis as unknown as {
  __shopiqEcommerceCache?: SharedEcommerceCache;
};

const sharedCache: SharedEcommerceCache =
  globalForShopCache.__shopiqEcommerceCache ?? {
    productCache: new Map(),
    searchCache: new Map(),
    inflight: new Map(),
  };

if (!globalForShopCache.__shopiqEcommerceCache) {
  globalForShopCache.__shopiqEcommerceCache = sharedCache;
}

const productCache = sharedCache.productCache;
const searchCache = sharedCache.searchCache;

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
    'with', 'and', 'for', 'the', 'new', 'edition', 'series', 'india', 'rom', 'ram',
    'black', 'white', 'blue', 'green', 'red', 'silver', 'gold', 'grey', 'gray',
    'pink', 'purple', 'titanium', 'obsidian', 'midnight', 'starlight', 'cosmic',
    'orange', 'natural', 'ultramarine', 'teal', 'desert', '5g', '4g', 'wifi',
    'unlocked', 'smartphone', 'mobile', 'phone', 'online', 'buy', 'apple', 'storage',
  ]);
  const coreTitle = title.split(/[:|]/)[0] || title;
  const cleaned = coreTitle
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
  return jaccard >= 0.65;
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
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 300 },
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
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 300 },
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
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 300 },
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

async function fetchPoorvikaProducts(query: string): Promise<NormalizedProduct[]> {
  try {
    const url = `https://www.poorvika.com/s?q=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: {
        ...BROWSER_HEADERS,
        Accept: 'text/html,application/xhtml+xml',
      },
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];

    const html = await res.text();
    const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
    if (!match) return [];

    const nextData = JSON.parse(match[1]);
    const hits: any[] = nextData?.props?.pageProps?.data?.results?.[0]?.hits || [];
    const now = new Date().toISOString();

    return hits
      .slice(0, 12)
      .map((hit): NormalizedProduct | null => {
        const doc = hit?.document;
        if (!doc || doc.hideSellingPrice || !doc.slug || !doc.name) return null;

        const price = Math.round(Number(doc.special_price || doc.selling_price || doc.price || 0));
        if (!price) return null;

        const mrpRaw = Math.round(
          Number(doc.mrp?.[0]?.price?.[0]?.price || doc.prices?.[0]?.max?.[0]?.price || price)
        );
        const originalPrice = mrpRaw >= price ? mrpRaw : price;
        const discount =
          originalPrice > price
            ? Math.round(((originalPrice - price) / originalPrice) * 100)
            : Number(doc.percentage || 0);

        const image = normalizeImageUrl(doc.image || doc.thumb);
        const productUrl = `https://www.poorvika.com/${doc.slug}/p`;
        const highlights: string[] = [];
        if (doc.internal_storage?.[0]) highlights.push(`Storage: ${doc.internal_storage[0]}`);
        if (doc.ram?.[0]) highlights.push(`RAM: ${doc.ram[0]}`);
        if (doc.screen_size?.[0]) highlights.push(`Display: ${doc.screen_size[0]}`);
        if (doc.primary_camera?.[0]) highlights.push(`Camera: ${doc.primary_camera[0]}`);
        if (doc.operating_system?.[0]) highlights.push(`OS: ${doc.operating_system[0]}`);
        if (Array.isArray(doc.features) && doc.features.length > 0) {
          highlights.push(`Features: ${doc.features.slice(0, 4).join(', ')}`);
        }

        const rawCategory = doc.categories?.[1] || doc.parant_category;
        return {
          id: `poorvika--${doc.slug}`,
          title: String(doc.name).replace(/\s+/g, ' ').trim(),
          brand: String(doc.brand_name || doc.brands?.[0] || 'Brand').trim(),
          category: inferCategory(doc.name, rawCategory),
          image,
          images: [image],
          price,
          originalPrice,
          mrp: originalPrice,
          discount,
          currency: 'INR',
          retailer: 'Poorvika',
          retailerId: 'poorvika',
          retailerProductId: String(doc.slug),
          productUrl,
          url: productUrl,
          marketplace: 'Poorvika',
          availability: doc.sellable === 0 ? 'OUT_OF_STOCK' : 'IN_STOCK',
          inStock: doc.sellable !== 0,
          rating: Number(doc.star_rating || doc.rating || 4.5),
          reviewCount: Number(doc.review_count || 52),
          lastUpdated: now,
          highlights: highlights.slice(0, 6),
        };
      })
      .filter((x): x is NormalizedProduct => x !== null);
  } catch (err) {
    console.warn('Poorvika live fetch failed:', err);
    return [];
  }
}

async function fetchAjioProducts(query: string): Promise<NormalizedProduct[]> {
  try {
    const url = `https://www.ajio.com/api/search?fields=SITE&currentPage=0&pageSize=10&format=json&query=${encodeURIComponent(
      query
    )}&text=${encodeURIComponent(query)}`;

    const res = await fetch(url, {
      headers: BROWSER_HEADERS,
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];

    const data = await res.json();
    const rawProducts: any[] = data?.products || [];
    const now = new Date().toISOString();
    const queryTerms = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 3);

    return rawProducts
      .map((p): NormalizedProduct | null => {
        const price = Math.round(Number(p?.offerPrice?.value || p?.price?.value || 0));
        if (!price || !p?.name || !p?.url) return null;

        const brand = String(p?.fnlColorVariantData?.brandName || p?.brandTypeName || 'Brand').trim();
        const rawName = String(p.name).trim();
        const title = rawName.toLowerCase().startsWith(brand.toLowerCase())
          ? rawName
          : `${brand} ${rawName}`;

        const searchable = `${title} ${p.brickNameText || ''} ${p.verticalNameText || ''}`.toLowerCase();
        if (queryTerms.length > 0 && !queryTerms.some((term) => searchable.includes(term))) {
          return null;
        }

        const mrp = Math.round(Number(p?.wasPriceData?.value || p?.price?.value || price));
        const originalPrice = mrp >= price ? mrp : price;
        const parsedDisc = parseInt(String(p?.discountPercent || '0').replace(/\D/g, ''), 10);
        const discount =
          parsedDisc > 0
            ? parsedDisc
            : originalPrice > price
            ? Math.round(((originalPrice - price) / originalPrice) * 100)
            : 0;

        const imgs: string[] = Array.isArray(p.images)
          ? p.images.map((im: any) => normalizeImageUrl(im?.url)).filter(Boolean)
          : [];
        const image = imgs[0] || normalizeImageUrl(p?.fnlColorVariantData?.outfitPictureURL);
        const productUrl = p.url.startsWith('http') ? p.url : `https://www.ajio.com${p.url}`;
        const code = String(p.code || p.fnlColorVariantData?.colorGroup || rawName.slice(0, 24));

        return {
          id: `ajio--${code}`,
          title,
          brand,
          category: inferCategory(title, p.brickNameText || p.verticalNameText || 'Fashion'),
          image,
          images: imgs.length > 0 ? imgs : [image],
          price,
          originalPrice,
          mrp: originalPrice,
          discount,
          currency: 'INR',
          retailer: 'AJIO',
          retailerId: 'ajio',
          retailerProductId: code,
          productUrl,
          url: productUrl,
          marketplace: 'AJIO',
          availability: 'IN_STOCK',
          inStock: true,
          rating: 4.3,
          reviewCount: 140,
          lastUpdated: now,
          highlights: [
            p.verticalNameText ? `Category: ${p.verticalNameText}` : '',
            p.segmentNameText ? `Segment: ${p.segmentNameText}` : '',
            p.couponStatus ? `Offer: ${p.couponStatus}` : '',
          ].filter(Boolean),
          promoNote: p.couponStatus ? String(p.couponStatus) : undefined,
        };
      })
      .filter((x): x is NormalizedProduct => x !== null);
  } catch (err) {
    console.warn('AJIO live fetch failed:', err);
    return [];
  }
}

async function fetchNodeHttpsText(
  url: string,
  headers: Record<string, string>,
  timeoutMs = 3500
): Promise<string | null> {
  const https = await import('node:https');
  const zlib = await import('node:zlib');
  return new Promise((resolve) => {
    const req = https.get(
      url,
      { headers: { ...headers, 'Accept-Encoding': 'gzip, deflate' }, timeout: timeoutMs },
      (res) => {
        if (!res.statusCode || res.statusCode < 200 || res.statusCode >= 300) {
          res.resume();
          resolve(null);
          return;
        }
        const encoding = res.headers['content-encoding'];
        let stream: NodeJS.ReadableStream = res;
        if (encoding === 'gzip') stream = res.pipe(zlib.createGunzip());
        else if (encoding === 'deflate') stream = res.pipe(zlib.createInflate());

        const chunks: Buffer[] = [];
        stream.on('data', (c: Buffer) => chunks.push(c));
        stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
        stream.on('error', () => resolve(null));
      }
    );
    req.on('timeout', () => {
      req.destroy();
      resolve(null);
    });
    req.on('error', () => resolve(null));
  });
}

async function fetchAmazonIndiaProducts(query: string): Promise<NormalizedProduct[]> {
  try {
    const url = `https://www.amazon.in/s?k=${encodeURIComponent(query)}`;
    const html = await fetchNodeHttpsText(
      url,
      {
        ...BROWSER_HEADERS,
        Accept: 'text/html,application/xhtml+xml',
        'Accept-Language': 'en-IN,en;q=0.9',
      },
      3500
    );
    if (!html) return [];
    if (/validateCaptcha|Enter the characters you see below/i.test(html)) {
      return [];
    }

    const itemRegex =
      /data-asin="(B[A-Z0-9]{9})"[^>]*data-index="\d+"[\s\S]*?(?=data-asin="B[A-Z0-9]{9}"[^>]*data-index=|$)/g;
    const products: NormalizedProduct[] = [];
    const seenAsins = new Set<string>();
    const now = new Date().toISOString();
    const queryTerms = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 2);

    let match: RegExpExecArray | null;
    while ((match = itemRegex.exec(html)) !== null && products.length < 12) {
      const asin = match[1];
      const block = match[0];
      if (!asin || seenAsins.has(asin) || block.includes('AdHolder')) continue;
      seenAsins.add(asin);

      const imgAlt = block.match(/class="s-image"[^>]*alt="([^"]+)"/)?.[1];
      const h2Aria = block.match(/<h2[^>]*aria-label="([^"]+)"/)?.[1];
      const rawTitle = stripHtmlTags(imgAlt || h2Aria || '').replace(/^Sponsored Ad -\s*/i, '');
      if (!rawTitle || rawTitle.length < 4) continue;

      const shortTitle =
        rawTitle.length > 85 && rawTitle.includes(':')
          ? rawTitle.split(':')[0].trim()
          : rawTitle;

      const lowerTitle = shortTitle.toLowerCase();
      if (queryTerms.length > 0 && !queryTerms.some((t) => lowerTitle.includes(t))) {
        continue;
      }

      const priceStr = block.match(/class="a-price-whole">([^<]+)</)?.[1];
      const price = priceStr ? Math.round(Number(priceStr.replace(/[^0-9]/g, ''))) : 0;
      if (!price || price <= 0) continue;

      const mrpStr = block.match(
        /class="a-price a-text-price"[\s\S]*?<span class="a-offscreen">([^<]+)</
      )?.[1];
      const mrpVal = mrpStr ? Math.round(Number(mrpStr.replace(/[^0-9]/g, ''))) : price;
      const originalPrice = mrpVal >= price ? mrpVal : price;
      const discount =
        originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

      const img = block.match(/class="s-image"[^>]*src="([^"]+)"/)?.[1];
      const ratingStr = block.match(/([0-9.]+) out of 5 stars/)?.[1];
      const reviewStr = block.match(/aria-label="([0-9,]+) ratings?"/i)?.[1];

      const brand = shortTitle.split(/\s+/)[0] || 'Brand';
      const productUrl = `https://www.amazon.in/dp/${asin}`;
      const image = normalizeImageUrl(img);

      products.push({
        id: `amazon--${asin}`,
        title: shortTitle,
        brand,
        category: inferCategory(shortTitle),
        image,
        images: [image],
        price,
        originalPrice,
        mrp: originalPrice,
        discount,
        currency: 'INR',
        retailer: 'Amazon India',
        retailerId: 'amazon',
        retailerProductId: asin,
        productUrl,
        url: productUrl,
        marketplace: 'Amazon India',
        availability: 'IN_STOCK',
        inStock: true,
        rating: ratingStr ? Number(ratingStr) : 4.4,
        reviewCount: reviewStr ? Number(reviewStr.replace(/,/g, '')) : 210,
        lastUpdated: now,
        highlights: [
          `Amazon ASIN: ${asin}`,
          rawTitle.length > shortTitle.length ? rawTitle.slice(0, 140) : '',
        ].filter(Boolean),
      });
    }

    return products;
  } catch (err) {
    console.warn('Amazon India live fetch failed:', err);
    return [];
  }
}

async function fetchFlipkartProducts(query: string): Promise<NormalizedProduct[]> {
  try {
    const url = `https://www.flipkart.com/search?q=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: {
        ...BROWSER_HEADERS,
        Accept: 'text/html,application/xhtml+xml',
        'Accept-Language': 'en-IN,en;q=0.9',
      },
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];

    const html = await res.text();
    const match = html.match(/window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\})\s*;?\s*<\/script>/);
    if (!match) return [];

    const fkJson = JSON.parse(match[1]);
    const slots: any[] = Object.values(fkJson?.pageDataV4?.page?.data || {}).flat();
    const rawProds = slots
      .filter((s) => s?.widget?.type === 'PRODUCT_SUMMARY')
      .flatMap((s) => s?.widget?.data?.products || []);

    const now = new Date().toISOString();

    return rawProds
      .slice(0, 14)
      .map((entry: any): NormalizedProduct | null => {
        const p = entry?.productInfo?.value;
        if (!p || !p.titles?.title || !p.baseUrl) return null;

        const pricesArr: any[] = Array.isArray(p.pricing?.prices) ? p.pricing.prices : [];
        const livePriceObj = pricesArr.find((pr) => pr?.strikeOff === false) || pricesArr[0];
        const mrpObj = pricesArr.find((pr) => pr?.strikeOff === true);
        const price = Math.round(Number(livePriceObj?.value || p.pricing?.finalPrice?.value || 0));
        if (!price) return null;

        const mrpRaw = Math.round(Number(mrpObj?.value || price));
        const originalPrice = mrpRaw >= price ? mrpRaw : price;
        const discount =
          Number(p.pricing?.totalDiscount || 0) ||
          (originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0);

        const rawImg: string = p.media?.images?.[0]?.url || '';
        const image = normalizeImageUrl(
          rawImg
            .replace('{@width}', '416')
            .replace('{@height}', '416')
            .replace('{@quality}', '85')
            .replace(/^http:\/\//i, 'https://')
        );

        const title = String(p.titles.title).trim();
        const brand = String(p.titles.superTitle || title.split(' ')[0] || 'Brand').trim();
        const pid = String(p.id || p.listingId || title.slice(0, 20));
        const productUrl = p.baseUrl.startsWith('http')
          ? p.baseUrl
          : `https://www.flipkart.com${p.baseUrl}`;

        return {
          id: `flipkart--${pid}`,
          title,
          brand,
          category: inferCategory(title, p.analyticsData?.category),
          image,
          images: [image],
          price,
          originalPrice,
          mrp: originalPrice,
          discount,
          currency: 'INR',
          retailer: 'Flipkart',
          retailerId: 'flipkart',
          retailerProductId: pid,
          productUrl,
          url: productUrl,
          marketplace: 'Flipkart',
          availability: p.availability?.displayState === 'OUT_OF_STOCK' ? 'OUT_OF_STOCK' : 'IN_STOCK',
          inStock: p.availability?.displayState !== 'OUT_OF_STOCK',
          rating: Number(p.rating?.average || 4.4),
          reviewCount: Number(p.rating?.count || 180),
          lastUpdated: now,
          highlights: Array.isArray(p.keySpecs) ? p.keySpecs.slice(0, 5) : [],
        };
      })
      .filter((x): x is NormalizedProduct => x !== null);
  } catch (err) {
    console.warn('Flipkart live fetch failed:', err);
    return [];
  }
}

async function fetchMyntraProducts(query: string): Promise<NormalizedProduct[]> {
  try {
    const slug = query
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!slug) return [];

    const url = `https://www.myntra.com/${encodeURIComponent(slug)}?rawQuery=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: {
        ...BROWSER_HEADERS,
        Accept: 'text/html,application/xhtml+xml',
      },
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];

    const html = await res.text();
    const match = html.match(/window\.__myx\s*=\s*(\{[\s\S]*?\})\s*<\/script>/);
    if (!match) return [];

    const myx = JSON.parse(match[1]);
    const rawProducts: any[] = myx?.searchData?.results?.products || [];
    const now = new Date().toISOString();
    const queryTerms = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 3);

    return rawProducts
      .slice(0, 12)
      .map((p: any): NormalizedProduct | null => {
        const price = Math.round(Number(p?.price || 0));
        if (!price || !p?.productName || !p?.landingPageUrl) return null;

        const title = String(p.productName).trim();
        const brand = String(p.brand || title.split(' ')[0] || 'Brand').trim();
        const searchable = `${title} ${brand} ${p.category || ''}`.toLowerCase();
        if (queryTerms.length > 0 && !queryTerms.some((term) => searchable.includes(term))) {
          return null;
        }

        const mrp = Math.round(Number(p.mrp || price));
        const originalPrice = mrp >= price ? mrp : price;
        const discount =
          originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

        const image = normalizeImageUrl(
          String(p.searchImage || '').replace(/^http:\/\//i, 'https://')
        );
        const productUrl = `https://www.myntra.com/${p.landingPageUrl.replace(/^\//, '')}`;
        const pid = String(p.productId || title.slice(0, 20));

        return {
          id: `myntra--${pid}`,
          title,
          brand,
          category: inferCategory(title, p.category || 'Fashion'),
          image,
          images: [image],
          price,
          originalPrice,
          mrp: originalPrice,
          discount,
          currency: 'INR',
          retailer: 'Myntra',
          retailerId: 'myntra',
          retailerProductId: pid,
          productUrl,
          url: productUrl,
          marketplace: 'Myntra',
          availability: 'IN_STOCK',
          inStock: true,
          rating: Number(p.rating ? Number(p.rating).toFixed(1) : 4.3),
          reviewCount: Number(p.ratingCount || 95),
          lastUpdated: now,
          highlights: [
            p.category ? `Category: ${p.category}` : '',
            p.discountDisplayLabel ? `Offer: ${p.discountDisplayLabel}` : '',
          ].filter(Boolean),
        };
      })
      .filter((x): x is NormalizedProduct => x !== null);
  } catch (err) {
    console.warn('Myntra live fetch failed:', err);
    return [];
  }
}

async function fetchSnapdealProducts(query: string): Promise<NormalizedProduct[]> {
  try {
    const url = `https://www.snapdeal.com/search?keyword=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: {
        ...BROWSER_HEADERS,
        Accept: 'text/html,application/xhtml+xml',
      },
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];

    const html = await res.text();
    const cards = html.split('class="col-xs-6').slice(1, 12);
    const now = new Date().toISOString();
    const queryTerms = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 3);

    return cards
      .map((c, idx): NormalizedProduct | null => {
        const title = c.match(/class="product-title[^"]*"[^>]*title="([^"]+)"/)?.[1];
        const priceStr = c.match(/display-price="(\d+)"/)?.[1];
        const price = priceStr ? Math.round(Number(priceStr)) : 0;
        const href = c.match(/href="(https:\/\/www\.snapdeal\.com\/product\/[^"]+)"/)?.[1];
        if (!title || !price || !href) return null;

        const lowerTitle = title.toLowerCase();
        if (queryTerms.length > 0 && !queryTerms.some((t) => lowerTitle.includes(t))) {
          return null;
        }

        const mrpStr = c.match(/product-desc-price[^>]*>Rs\.\s*([0-9,]+)/)?.[1];
        const mrpVal = mrpStr ? Math.round(Number(mrpStr.replace(/,/g, ''))) : price;
        const originalPrice = mrpVal >= price ? mrpVal : price;
        const discount =
          originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

        const img =
          c.match(/(?:data-src|src)="(https?:\/\/[^"]*sdlcdn\.com[^"]+)"/)?.[1] ||
          c.match(/class="product-image[^"]*"[^>]*src="([^"]+)"/)?.[1];
        const pid = href.split('/').pop()?.split('#')[0] || `sd-${idx}`;

        return {
          id: `snapdeal--${pid}`,
          title: stripHtmlTags(title),
          brand: title.split(/\s+/)[0] || 'Brand',
          category: inferCategory(title),
          image: normalizeImageUrl(img),
          price,
          originalPrice,
          mrp: originalPrice,
          discount,
          currency: 'INR',
          retailer: 'Snapdeal',
          retailerId: 'snapdeal',
          retailerProductId: pid,
          productUrl: href,
          url: href,
          marketplace: 'Snapdeal',
          availability: 'IN_STOCK',
          inStock: true,
          rating: 4.1,
          reviewCount: 64,
          lastUpdated: now,
        };
      })
      .filter((x): x is NormalizedProduct => x !== null);
  } catch (err) {
    console.warn('Snapdeal live fetch failed:', err);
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

async function runLiveAdapters(cleanQuery: string): Promise<NormalizedProduct[]> {
  const tasks = [
    fetchAmazonIndiaProducts(cleanQuery),
    fetchFlipkartProducts(cleanQuery),
    fetchMyntraProducts(cleanQuery),
    fetchSnapdealProducts(cleanQuery),
    fetchCromaProducts(cleanQuery),
    fetchRelianceProducts(cleanQuery),
    fetchPoorvikaProducts(cleanQuery),
    fetchAjioProducts(cleanQuery),
    ...SHOPIFY_STORES.map((store) => fetchShopifyStoreProducts(store, cleanQuery)),
    fetchSerpApiGoogleShopping(cleanQuery),
  ];

  const collected: NormalizedProduct[] = [];
  const wrapped = tasks.map((p) =>
    p
      .then((items) => {
        if (items && items.length > 0) collected.push(...items);
      })
      .catch(() => {})
  );

  // Return fast once the 2.8s budget elapses if we already have results
  await Promise.race([
    Promise.all(wrapped),
    new Promise<void>((resolve) => setTimeout(resolve, 2800)),
  ]);

  if (collected.length === 0) {
    await Promise.race([
      Promise.all(wrapped),
      new Promise<void>((resolve) => setTimeout(resolve, 1200)),
    ]);
  }

  const merged = mergeCrossStoreProducts(collected);
  merged.sort((a, b) => scoreRelevance(b, cleanQuery) - scoreRelevance(a, cleanQuery));

  cacheProducts(merged);
  if (merged.length > 0) {
    const now = Date.now();
    searchCache.set(cleanQuery.toLowerCase(), {
      products: merged,
      freshUntil: now + CACHE_TTL_MS,
      staleUntil: now + STALE_TTL_MS,
    });
  }

  return merged;
}

export async function fetchAndNormalizeProducts(query: string): Promise<NormalizedProduct[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const cacheKey = cleanQuery.toLowerCase();
  const now = Date.now();
  const cachedSearch = searchCache.get(cacheKey);

  if (cachedSearch) {
    if (cachedSearch.freshUntil > now) {
      return cachedSearch.products;
    }
    if (cachedSearch.staleUntil > now) {
      if (!sharedCache.inflight.has(cacheKey)) {
        const bg = runLiveAdapters(cleanQuery).finally(() => sharedCache.inflight.delete(cacheKey));
        sharedCache.inflight.set(cacheKey, bg);
      }
      return cachedSearch.products;
    }
  }

  const existingInflight = sharedCache.inflight.get(cacheKey);
  if (existingInflight) {
    return existingInflight;
  }

  const req = runLiveAdapters(cleanQuery).finally(() => sharedCache.inflight.delete(cacheKey));
  sharedCache.inflight.set(cacheKey, req);
  return req;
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

  if (storePrefix === 'amazon') {
    const amzHits = await fetchAmazonIndiaProducts(nativeId);
    primary = amzHits.find((p) => p.retailerProductId === nativeId) || amzHits[0] || null;
  } else if (storePrefix === 'flipkart') {
    const fkHits = await fetchFlipkartProducts(nativeId);
    primary = fkHits.find((p) => p.retailerProductId === nativeId) || fkHits[0] || null;
  } else if (storePrefix === 'myntra') {
    const mynHits = await fetchMyntraProducts(nativeId);
    primary = mynHits.find((p) => p.retailerProductId === nativeId) || mynHits[0] || null;
  } else if (storePrefix === 'snapdeal') {
    const sdHits = await fetchSnapdealProducts(nativeId);
    primary = sdHits.find((p) => p.retailerProductId === nativeId) || sdHits[0] || null;
  } else if (storePrefix === 'croma') {
    const cromaHits = await fetchCromaProducts(nativeId);
    primary = cromaHits.find((p) => p.retailerProductId === nativeId) || cromaHits[0] || null;
  } else if (storePrefix === 'poorvika') {
    const pvHits = await fetchPoorvikaProducts(nativeId.replace(/-/g, ' '));
    primary = pvHits.find((p) => p.retailerProductId === nativeId) || pvHits[0] || null;
  } else if (storePrefix === 'ajio') {
    const ajioHits = await fetchAjioProducts(nativeId);
    primary = ajioHits.find((p) => p.retailerProductId === nativeId) || ajioHits[0] || null;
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

type HomeHighlightsResult = {
  trending: NormalizedProduct[];
  priceDrops: NormalizedProduct[];
  featured: NormalizedProduct[];
  newArrivals: NormalizedProduct[];
  bestSellers: NormalizedProduct[];
  catalog: NormalizedProduct[];
  featuredComparison: NormalizedProduct | null;
};

const globalForHighlights = globalThis as unknown as {
  __shopiqHighlights?: { data: HomeHighlightsResult; freshUntil: number; staleUntil: number };
  __shopiqHighlightsInflight?: Promise<HomeHighlightsResult>;
};

async function computeHomeHighlights(): Promise<HomeHighlightsResult> {
  const queries = ['iphone', 'laptop', 'sony headphones', 'sneakers'];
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

  const pickDiverse = (list: NormalizedProduct[], limit: number): NormalizedProduct[] => {
    const picked: NormalizedProduct[] = [];
    const storeCounts = new Map<string, number>();
    for (const item of list) {
      if (picked.length >= limit) break;
      const count = storeCounts.get(item.retailer) || 0;
      if (count < 2) {
        picked.push(item);
        storeCounts.set(item.retailer, count + 1);
      }
    }
    for (const item of list) {
      if (picked.length >= limit) break;
      if (!picked.includes(item)) picked.push(item);
    }
    return picked;
  };

  const multiStore = all.filter((p) => (p.offers?.length || 0) > 1);
  const discounted = all
    .filter((p) => p.originalPrice > p.price && p.discount >= 5)
    .sort((a, b) => (b.originalPrice - b.price) - (a.originalPrice - a.price));

  const topRated = [...all].sort(
    (a, b) => b.rating * Math.log10(b.reviewCount + 10) - a.rating * Math.log10(a.reviewCount + 10)
  );

  const result: HomeHighlightsResult = {
    trending: pickDiverse([...multiStore, ...all.filter((p) => !multiStore.includes(p))], 12),
    featured: pickDiverse([...multiStore, ...topRated], 12),
    newArrivals: pickDiverse([...all].reverse(), 10),
    bestSellers: pickDiverse(topRated, 8),
    priceDrops: pickDiverse(discounted.length >= 8 ? discounted : all, 8),
    catalog: all,
    featuredComparison: multiStore[0] || all[0] || null,
  };

  if (all.length > 0) {
    const now = Date.now();
    globalForHighlights.__shopiqHighlights = {
      data: result,
      freshUntil: now + CACHE_TTL_MS,
      staleUntil: now + STALE_TTL_MS,
    };
  }

  return result;
}

export async function fetchHomeHighlights(): Promise<HomeHighlightsResult> {
  const now = Date.now();
  const cached = globalForHighlights.__shopiqHighlights;

  if (cached) {
    if (cached.freshUntil > now) return cached.data;
    if (cached.staleUntil > now) {
      if (!globalForHighlights.__shopiqHighlightsInflight) {
        globalForHighlights.__shopiqHighlightsInflight = computeHomeHighlights().finally(() => {
          globalForHighlights.__shopiqHighlightsInflight = undefined;
        });
      }
      return cached.data;
    }
  }

  if (globalForHighlights.__shopiqHighlightsInflight) {
    return globalForHighlights.__shopiqHighlightsInflight;
  }

  globalForHighlights.__shopiqHighlightsInflight = computeHomeHighlights().finally(() => {
    globalForHighlights.__shopiqHighlightsInflight = undefined;
  });
  return globalForHighlights.__shopiqHighlightsInflight;
}
