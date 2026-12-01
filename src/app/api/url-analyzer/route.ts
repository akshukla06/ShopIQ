import { NextResponse } from 'next/server';
import { fetchAndNormalizeProducts, fetchLiveProductById } from '@/lib/api/ecommerce-client';
import { convertNormalizedToDomain } from '@/lib/db';

function extractSearchTermsFromUrl(rawUrl: string): {
  directId: string | null;
  searchQuery: string;
  detectedStore: string;
  storeId: string;
} {
  let detectedStore = 'E-Commerce Store';
  let storeId = 'croma';
  let directId: string | null = null;
  let searchQuery = 'iphone';

  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname;

    if (host.includes('croma')) {
      detectedStore = 'Croma';
      storeId = 'croma';
      const codeMatch = path.match(/\/p\/(\d+)/);
      if (codeMatch) directId = `croma--${codeMatch[1]}`;
    } else if (host.includes('reliancedigital')) {
      detectedStore = 'Reliance Digital';
      storeId = 'reliance';
      const slugMatch = path.match(/\/product\/([^/?#]+)/);
      if (slugMatch) directId = `reliance--${slugMatch[1]}`;
    } else if (host.includes('headphonezone')) {
      detectedStore = 'Headphone Zone';
      storeId = 'headphonezone';
      const h = path.match(/\/products\/([^/?#]+)/);
      if (h) directId = `headphonezone--${h[1]}`;
    } else if (host.includes('boat-lifestyle')) {
      detectedStore = 'boAt';
      storeId = 'boat';
      const h = path.match(/\/products\/([^/?#]+)/);
      if (h) directId = `boat--${h[1]}`;
    } else if (host.includes('gonoise')) {
      detectedStore = 'Noise';
      storeId = 'noise';
      const h = path.match(/\/products\/([^/?#]+)/);
      if (h) directId = `noise--${h[1]}`;
    } else if (host.includes('snitch')) {
      detectedStore = 'Snitch';
      storeId = 'snitch';
      const h = path.match(/\/products\/([^/?#]+)/);
      if (h) directId = `snitch--${h[1]}`;
    } else if (host.includes('amazon')) {
      detectedStore = 'Amazon India';
      storeId = 'amazon';
    } else if (host.includes('flipkart')) {
      detectedStore = 'Flipkart';
      storeId = 'flipkart';
    } else if (host.includes('vijaysales')) {
      detectedStore = 'Vijay Sales';
      storeId = 'vijaysales';
    } else if (host.includes('jiomart')) {
      detectedStore = 'JioMart';
      storeId = 'jiomart';
    } else if (host.includes('myntra')) {
      detectedStore = 'Myntra';
      storeId = 'myntra';
    }

    const segments = path
      .split('/')
      .filter((s) => s && !['p', 'dp', 'gp', 'product', 'products', 'buy'].includes(s.toLowerCase()));
    const slugSegment =
      segments.find((s) => s.includes('-') && !/^itm|^B0[A-Z0-9]{8}$/i.test(s)) || segments[0] || '';

    const extracted = slugSegment
      .replace(/\.(html|htm)$/i, '')
      .replace(/-[a-z0-9]{6,}-\d+$/i, '')
      .replace(/-/g, ' ')
      .trim();

    if (extracted.length >= 3) {
      searchQuery = extracted.split(/\s+/).slice(0, 5).join(' ');
    }
  } catch {
    searchQuery = rawUrl.trim();
  }

  return { directId, searchQuery, detectedStore, storeId };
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

    const { directId, searchQuery, detectedStore, storeId } = extractSearchTermsFromUrl(url);

    let topLive = directId ? await fetchLiveProductById(directId) : null;
    if (!topLive) {
      const liveProducts = await fetchAndNormalizeProducts(searchQuery);
      topLive = liveProducts[0] || null;
    }

    if (!topLive) {
      return NextResponse.json(
        {
          error: `No live product match found for "${searchQuery}". Try pasting a product link from Croma, Reliance Digital, boAt, Noise, Headphone Zone, or a descriptive Amazon/Flipkart product URL.`,
        },
        { status: 404 }
      );
    }

    const matchedProduct = convertNormalizedToDomain(topLive);
    const discountPct = matchedProduct.offers[0]?.discountPercentage || 0;
    const speedometerScore = Math.min(96, Math.max(62, 70 + discountPct));

    return NextResponse.json({
      analyzedUrl: url,
      detectedRetailer: detectedStore,
      storeId,
      product: matchedProduct,
      matchConfidence: directId ? 99 : 91,
      speedometerScore,
      buyRecommendation: discountPct >= 10 ? 'Go Ahead & Buy now' : 'Fair Market Price',
      recommendationReason: matchedProduct.dealVerdictReason,
      priceStats: {
        highestPrice: matchedProduct.highestPrice,
        averagePrice: matchedProduct.priceStats.average90Days,
        lowestPrice: matchedProduct.lowestPrice,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to inspect link' }, { status: 500 });
  }
}
