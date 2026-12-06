import { NextResponse } from 'next/server';
import {
  fetchAndNormalizeProducts,
  fetchLiveProductById,
  NormalizedProduct,
} from '@/lib/api/ecommerce-client';
import { convertNormalizedToDomain } from '@/lib/db';
import { RetailerId } from '@/lib/types';

interface PastedUrlMetadata {
  title?: string;
  brand?: string;
  image?: string;
  price?: number;
  currency?: string;
}

function detectGlobalStoreName(hostname: string): { detectedStore: string; storeId: RetailerId } {
  const host = hostname.toLowerCase().replace(/^www\./, '');
  if (host.includes('croma.')) return { detectedStore: 'Croma', storeId: 'croma' };
  if (host.includes('reliancedigital.')) return { detectedStore: 'Reliance Digital', storeId: 'reliance' };
  if (host.includes('poorvika.')) return { detectedStore: 'Poorvika', storeId: 'poorvika' };
  if (host.includes('ajio.')) return { detectedStore: 'AJIO', storeId: 'ajio' };
  if (host.includes('headphonezone.')) return { detectedStore: 'Headphone Zone', storeId: 'headphonezone' };
  if (host.includes('boat-lifestyle.')) return { detectedStore: 'boAt', storeId: 'boat' };
  if (host.includes('gonoise.')) return { detectedStore: 'Noise', storeId: 'noise' };
  if (host.includes('portronics.')) return { detectedStore: 'Portronics', storeId: 'portronics' };
  if (host.includes('boultaudio.')) return { detectedStore: 'Boult Audio', storeId: 'boultaudio' };
  if (host.includes('fireboltt.')) return { detectedStore: 'Fire-Boltt', storeId: 'fireboltt' };
  if (host.includes('snitch.')) return { detectedStore: 'Snitch', storeId: 'snitch' };
  if (host.includes('campusshoes.')) return { detectedStore: 'Campus Shoes', storeId: 'campusshoes' };
  if (host.includes('neemans.')) return { detectedStore: "Neeman's", storeId: 'neemans' };
  if (host.includes('flipkart.') || host.includes('dl.flipkart.')) return { detectedStore: 'Flipkart', storeId: 'flipkart' };
  if (host.includes('amazon.in') || host.includes('amzn.in')) return { detectedStore: 'Amazon India', storeId: 'amazon' };
  if (host.includes('amazon.com')) return { detectedStore: 'Amazon US', storeId: 'amazon' };
  if (host.includes('amazon.co.uk')) return { detectedStore: 'Amazon UK', storeId: 'amazon' };
  if (host.includes('amazon.')) return { detectedStore: `Amazon (${host.split('.').pop()?.toUpperCase() || 'Global'})`, storeId: 'amazon' };
  if (host.includes('myntra.')) return { detectedStore: 'Myntra', storeId: 'myntra' };
  if (host.includes('tatacliq.')) return { detectedStore: 'Tata CLiQ', storeId: 'tatacliq' };
  if (host.includes('vijaysales.')) return { detectedStore: 'Vijay Sales', storeId: 'vijaysales' };
  if (host.includes('jiomart.')) return { detectedStore: 'JioMart', storeId: 'jiomart' };
  if (host.includes('nykaa.')) return { detectedStore: 'Nykaa', storeId: 'nykaa' };
  if (host.includes('meesho.')) return { detectedStore: 'Meesho', storeId: 'meesho' };
  if (host.includes('snapdeal.')) return { detectedStore: 'Snapdeal', storeId: 'snapdeal' };
  if (host.includes('decathlon.')) return { detectedStore: 'Decathlon', storeId: 'decathlon' };

  const base = host.split('.')[0] || 'Global Store';
  const pretty = base.charAt(0).toUpperCase() + base.slice(1);
  return { detectedStore: pretty, storeId: 'amazon' };
}

function getDirectProductId(parsed: URL): string | null {
  const host = parsed.hostname.toLowerCase();
  const path = parsed.pathname;

  if (host.includes('amazon.in')) {
    const m = path.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
    if (m) return `amazon--${m[1].toUpperCase()}`;
  }
  if (host.includes('flipkart.')) {
    const pid = parsed.searchParams.get('pid');
    if (pid) return `flipkart--${pid}`;
  }
  if (host.includes('croma.')) {
    const m = path.match(/\/p\/(\d+)/);
    return m ? `croma--${m[1]}` : null;
  }
  if (host.includes('reliancedigital.')) {
    const m = path.match(/\/product\/([^/?#]+)/);
    return m ? `reliance--${m[1]}` : null;
  }
  if (host.includes('poorvika.')) {
    const m = path.match(/^\/([^/]+)\/p\/?$/);
    return m ? `poorvika--${m[1]}` : null;
  }
  if (host.includes('ajio.')) {
    const m = path.match(/\/p\/([^/?#]+)/);
    return m ? `ajio--${m[1].split('_')[0]}` : null;
  }
  const shopifyHosts: Array<[string, string]> = [
    ['headphonezone.', 'headphonezone'],
    ['boat-lifestyle.', 'boat'],
    ['gonoise.', 'noise'],
    ['portronics.', 'portronics'],
    ['boultaudio.', 'boultaudio'],
    ['fireboltt.', 'fireboltt'],
    ['snitch.', 'snitch'],
    ['campusshoes.', 'campusshoes'],
    ['neemans.', 'neemans'],
  ];
  for (const [domain, idPrefix] of shopifyHosts) {
    if (host.includes(domain)) {
      const m = path.match(/\/products\/([^/?#]+)/);
      return m ? `${idPrefix}--${m[1]}` : null;
    }
  }
  return null;
}

function cleanExtractedTitle(raw: string): string {
  return raw
    .replace(/^buy\s+/i, '')
    .replace(/\s*[|\-–—:]\s*(amazon|flipkart|croma|reliance digital|poorvika|apple|best buy|walmart|target|ebay|ajio|myntra).*$/i, '')
    .replace(/\s+online at best price.*$/i, '')
    .replace(/\s+price in india.*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractQueryFromUrlString(parsed: URL): string {
  const qParam =
    parsed.searchParams.get('q') ||
    parsed.searchParams.get('k') ||
    parsed.searchParams.get('query') ||
    parsed.searchParams.get('keywords') ||
    parsed.searchParams.get('Ntt');
  if (qParam && qParam.trim().length >= 2) {
    return qParam.trim();
  }

  const ignoreSegments = new Set([
    'p', 'dp', 'gp', 'product', 'products', 'buy', 'shop', 'in', 'us', 'uk',
    'en', 'itm', 'item', 'site', 'detail', 's', 'buy-iphone', 'buy-mac', 'buy-ipad',
  ]);
  const segments = parsed.pathname
    .split('/')
    .map((s) => decodeURIComponent(s))
    .filter((s) => s && !ignoreSegments.has(s.toLowerCase()));

  const bestSegment =
    segments.find((s) => s.includes('-') && !/^itm|^B0[A-Z0-9]{8}$/i.test(s) && !/^\d+$/.test(s)) ||
    segments[0] ||
    '';

  return bestSegment
    .replace(/\.(html|htm|aspx|php)$/i, '')
    .replace(/-[a-z0-9]{6,}-\d+$/i, '')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function convertToInrEstimate(amount: number, currency?: string): { inr: number; note?: string } {
  if (!amount || amount <= 0) return { inr: 0 };
  const curr = (currency || 'INR').toUpperCase();
  if (curr === 'INR' || curr === 'RS' || curr === '₹') return { inr: Math.round(amount) };
  const rates: Record<string, number> = {
    USD: 84,
    EUR: 91,
    GBP: 107,
    AED: 23,
    CAD: 61,
    AUD: 55,
    SGD: 63,
    JPY: 0.56,
  };
  const rate = rates[curr];
  if (rate) {
    return {
      inr: Math.round(amount * rate),
      note: `Listed at ${curr} ${amount.toLocaleString()} (approx. ₹${Math.round(amount * rate).toLocaleString('en-IN')})`,
    };
  }
  return { inr: Math.round(amount), note: `Original currency: ${curr} ${amount}` };
}

async function fetchGlobalPageMetadata(parsed: URL): Promise<PastedUrlMetadata> {
  const headers = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    Accept: 'text/html,application/xhtml+xml,application/json',
  };

  // Try global Shopify .js endpoint if URL looks like a Shopify product
  const shopifyMatch = parsed.pathname.match(/\/products\/([^/?#]+)/);
  if (shopifyMatch) {
    try {
      const jsRes = await fetch(`${parsed.origin}/products/${shopifyMatch[1]}.js`, {
        headers,
        signal: AbortSignal.timeout(3500),
      });
      if (jsRes.ok) {
        const jsData = await jsRes.json();
        const rawPrice = Number(jsData?.price || 0) / 100;
        const img = Array.isArray(jsData?.images) ? jsData.images[0] : jsData?.featured_image;
        return {
          title: jsData?.title,
          brand: jsData?.vendor,
          image: typeof img === 'string' && img.startsWith('//') ? `https:${img}` : img,
          price: rawPrice > 0 ? rawPrice : undefined,
          currency: 'INR',
        };
      }
    } catch {
      // Fall through to HTML metadata
    }
  }

  try {
    const res = await fetch(parsed.toString(), {
      headers,
      redirect: 'follow',
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return {};
    const html = await res.text();

    // Check JSON-LD Product schema
    const ldMatches = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];
    for (const block of ldMatches.slice(0, 5)) {
      try {
        const jsonStr = block.replace(/<script[^>]*>|<\/script>/gi, '').trim();
        const parsedLd = JSON.parse(jsonStr);
        const candidates = Array.isArray(parsedLd)
          ? parsedLd
          : parsedLd['@graph']
          ? parsedLd['@graph']
          : [parsedLd];
        const prodLd = candidates.find(
          (c: any) =>
            c &&
            (c['@type'] === 'Product' ||
              (Array.isArray(c['@type']) && c['@type'].includes('Product')))
        );
        if (prodLd) {
          const offer = Array.isArray(prodLd.offers) ? prodLd.offers[0] : prodLd.offers;
          const ldPrice = Number(offer?.price || offer?.lowPrice || 0);
          const ldImg = Array.isArray(prodLd.image) ? prodLd.image[0] : prodLd.image?.url || prodLd.image;
          return {
            title: prodLd.name,
            brand: typeof prodLd.brand === 'string' ? prodLd.brand : prodLd.brand?.name,
            image: typeof ldImg === 'string' ? ldImg : undefined,
            price: ldPrice > 0 ? ldPrice : undefined,
            currency: offer?.priceCurrency,
          };
        }
      } catch {
        // Ignore malformed JSON-LD block
      }
    }

    const ogTitle =
      html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i)?.[1] ||
      html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1];
    const ogImage =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1];
    const metaPrice =
      html.match(/<meta[^>]+property=["'](?:product|og):price:amount["'][^>]+content=["']([^"']+)["']/i)?.[1];
    const metaCurr =
      html.match(/<meta[^>]+property=["'](?:product|og):price:currency["'][^>]+content=["']([^"']+)["']/i)?.[1];

    return {
      title: ogTitle ? cleanExtractedTitle(ogTitle) : undefined,
      image: ogImage,
      price: metaPrice ? Number(metaPrice) : undefined,
      currency: metaCurr,
    };
  } catch {
    return {};
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'Please provide a valid product link or URL' },
        { status: 400 }
      );
    }

    const trimmed = url.trim();
    let parsed: URL;
    try {
      parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    } catch {
      return NextResponse.json(
        { error: 'Invalid URL format. Please paste a complete https:// product link.' },
        { status: 400 }
      );
    }

    const { detectedStore, storeId } = detectGlobalStoreName(parsed.hostname);
    const directId = getDirectProductId(parsed);

    let topLive: NormalizedProduct | null = directId ? await fetchLiveProductById(directId) : null;
    let globalMeta: PastedUrlMetadata = {};

    if (!topLive) {
      globalMeta = await fetchGlobalPageMetadata(parsed);
    }

    const slugFallback = extractQueryFromUrlString(parsed);
    const rawQuery = topLive?.title || globalMeta.title || slugFallback;
    const cleanQuery = cleanExtractedTitle(rawQuery)
      .replace(/\(.*?\)/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanQuery || cleanQuery.length < 2) {
      return NextResponse.json(
        {
          error:
            'Could not identify the product name from that link (the store blocked metadata and the URL has no product title). Try pasting the full product URL with its title or search by product name.',
        },
        { status: 404 }
      );
    }

    // Short broad query (up to 5 core words) so all Indian stores return matching models
    const broadWords = cleanQuery.split(/\s+/).slice(0, 5).join(' ');
    const allLiveMatches = await fetchAndNormalizeProducts(broadWords);

    if (!topLive && allLiveMatches.length > 0) {
      topLive = allLiveMatches[0];
    }

    // Collect every store offer across exact match + closely matching store variants
    const matchedDomain = topLive ? convertNormalizedToDomain(topLive) : null;

    if (!matchedDomain) {
      // Even if Indian stores don't stock that specific global item, if globalMeta has product details, surface it!
      if (globalMeta.title) {
        const converted = convertToInrEstimate(globalMeta.price || 0, globalMeta.currency);
        return NextResponse.json({
          analyzedUrl: parsed.toString(),
          detectedRetailer: detectedStore,
          storeId,
          searchQuery: broadWords,
          product: {
            id: `${storeId}--global`,
            title: globalMeta.title,
            normalizedTitle: globalMeta.title.toLowerCase(),
            brand: globalMeta.brand || detectedStore,
            model: globalMeta.title,
            category: 'Global Product',
            subcategory: 'External Store',
            primaryImage: globalMeta.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
            rating: 4.5,
            reviewCount: 0,
            lowestPrice: converted.inr,
            lowestPriceRetailer: storeId,
            highestPrice: converted.inr,
            availableStoresCount: 1,
            priceLastUpdated: new Date().toISOString(),
            overallFreshness: 'LIVE',
            specs: { category: 'Global Product', brand: globalMeta.brand || detectedStore, model: globalMeta.title, rawAttributes: {} },
            priceStats: {
              currentLowest: converted.inr,
              average90Days: converted.inr,
              lowest90Days: converted.inr,
              highest90Days: converted.inr,
              allTimeLow: converted.inr,
              hasEnoughHistory: false,
            },
            dealQuality: 'INSUFFICIENT_DATA',
            dealVerdictReason: converted.note || `Extracted from ${detectedStore}. No matching Indian store stock found for "${broadWords}".`,
            offers: [
              {
                retailerId: storeId,
                retailerProductId: 'global-source',
                displayedPrice: converted.inr,
                mrp: converted.inr,
                discountPercentage: 0,
                currency: globalMeta.currency || 'INR',
                availability: 'IN_STOCK',
                sellerName: detectedStore,
                deliveryInfo: converted.note || `Pasted from ${detectedStore}`,
                freeDelivery: true,
                productUrl: parsed.toString(),
                affiliateUrl: parsed.toString(),
                lastCheckedAt: new Date().toISOString(),
                freshness: 'LIVE',
                dataScore: 85,
                applicableOffers: [],
                estimatedEffectivePrice: converted.inr,
                effectivePriceBreakdown: {
                  basePrice: converted.inr,
                  appliedBankDiscount: 0,
                  couponDiscount: 0,
                  deliveryFee: 0,
                  finalEffectivePrice: converted.inr,
                  notes: [converted.note || `Source link: ${detectedStore}`],
                },
              },
            ],
          },
          otherStoreListings: [],
          matchConfidence: 80,
          speedometerScore: 70,
          buyRecommendation: `Available on ${detectedStore}`,
          recommendationReason: `No identical Indian store stock found for "${broadWords}".`,
          priceStats: {
            highestPrice: converted.inr,
            averagePrice: converted.inr,
            lowestPrice: converted.inr,
          },
        });
      }

      return NextResponse.json(
        {
          error: `No live store matches found for "${broadWords}". Try a clearer product link or search directly.`,
        },
        { status: 404 }
      );
    }

    // Include pasted global source offer if it had a real extracted price and isn't already represented
    if (globalMeta.price && globalMeta.price > 0) {
      const converted = convertToInrEstimate(globalMeta.price, globalMeta.currency);
      const alreadyHasStore = matchedDomain.offers.some(
        (o) => o.retailerId === storeId && o.sellerName.toLowerCase().includes(detectedStore.toLowerCase())
      );
      if (!alreadyHasStore && converted.inr > 0) {
        matchedDomain.offers.push({
          retailerId: storeId,
          retailerProductId: 'pasted-source',
          displayedPrice: converted.inr,
          mrp: converted.inr,
          discountPercentage: 0,
          currency: 'INR',
          availability: 'IN_STOCK',
          sellerName: `${detectedStore} (Pasted Link)`,
          deliveryInfo: converted.note || `Listed on ${detectedStore}`,
          freeDelivery: true,
          productUrl: parsed.toString(),
          affiliateUrl: parsed.toString(),
          lastCheckedAt: new Date().toISOString(),
          freshness: 'LIVE',
          dataScore: 95,
          applicableOffers: [],
          estimatedEffectivePrice: converted.inr,
          effectivePriceBreakdown: {
            basePrice: converted.inr,
            appliedBankDiscount: 0,
            couponDiscount: 0,
            deliveryFee: 0,
            finalEffectivePrice: converted.inr,
            notes: [converted.note || `Price from pasted ${detectedStore} link`],
          },
        });
        matchedDomain.offers.sort((a, b) => a.displayedPrice - b.displayedPrice);
        matchedDomain.lowestPrice = matchedDomain.offers[0].displayedPrice;
        matchedDomain.lowestPriceRetailer = matchedDomain.offers[0].retailerId;
        matchedDomain.availableStoresCount = matchedDomain.offers.length;
      }
    }

    // Collect distinct store listings for related variants / other stores carrying this product line
    const exactOfferKeys = new Set(
      matchedDomain.offers.map((o) => `${o.retailerId}:${o.retailerProductId}`)
    );
    const otherStoreListings = allLiveMatches
      .filter((m) => !exactOfferKeys.has(`${m.retailerId}:${m.retailerProductId}`) && m.id !== matchedDomain.id)
      .slice(0, 8)
      .map((m) => ({
        id: m.id,
        title: m.title,
        retailer: m.retailer,
        retailerId: m.retailerId || 'croma',
        price: m.price,
        originalPrice: m.originalPrice,
        discount: m.discount,
        image: m.image,
        productUrl: m.productUrl,
      }));

    const bestOffer = matchedDomain.offers[0];
    const highestOfferPrice = Math.max(...matchedDomain.offers.map((o) => o.displayedPrice));
    const storeSpreadSavings = Math.max(0, highestOfferPrice - bestOffer.displayedPrice);
    const bestStoreLabel = bestOffer.sellerName.replace(/ Official Store$/, '');
    const discountPct = bestOffer.discountPercentage || 0;
    const speedometerScore = Math.min(
      98,
      Math.max(66, 72 + discountPct + (storeSpreadSavings > 0 ? 10 : 0))
    );

    const buyRecommendation =
      storeSpreadSavings > 0
        ? `Recommended: ${bestStoreLabel}`
        : discountPct >= 10
        ? `Buy Now on ${bestStoreLabel}`
        : `Best Price: ${bestStoreLabel}`;

    const recommendationReason =
      storeSpreadSavings > 0
        ? `Save ₹${storeSpreadSavings.toLocaleString('en-IN')} by choosing ${bestStoreLabel} (₹${bestOffer.displayedPrice.toLocaleString('en-IN')}) over the highest store listing (₹${highestOfferPrice.toLocaleString('en-IN')}).`
        : matchedDomain.dealVerdictReason;

    return NextResponse.json({
      analyzedUrl: parsed.toString(),
      detectedRetailer: detectedStore,
      storeId,
      searchQuery: broadWords,
      product: matchedDomain,
      otherStoreListings,
      matchConfidence: directId ? 99 : 90,
      speedometerScore,
      buyRecommendation,
      recommendationReason,
      priceStats: {
        highestPrice: matchedDomain.highestPrice,
        averagePrice: matchedDomain.priceStats.average90Days,
        lowestPrice: matchedDomain.lowestPrice,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to inspect link' }, { status: 500 });
  }
}
