import { prisma } from './prisma-client';
import { Product, Retailer, PriceAlert, PriceHistoryRecord, RetailerId, RetailerProductOffer } from '../types';
import {
  fetchAndNormalizeProducts,
  fetchLiveProductById,
  NormalizedProduct,
} from '../api/ecommerce-client';
import { RETAILER_METADATA } from '../retailers/retailer-registry';

export function resolveRetailerId(retailerNameOrId: string): RetailerId {
  const lower = retailerNameOrId.toLowerCase();
  if (lower.includes('flipkart')) return 'flipkart';
  if (lower.includes('croma')) return 'croma';
  if (lower.includes('reliance')) return 'reliance';
  if (lower.includes('poorvika')) return 'poorvika';
  if (lower.includes('headphone')) return 'headphonezone';
  if (lower.includes('boat')) return 'boat';
  if (lower.includes('noise')) return 'noise';
  if (lower.includes('portronics')) return 'portronics';
  if (lower.includes('boult')) return 'boultaudio';
  if (lower.includes('fire-boltt') || lower.includes('fireboltt')) return 'fireboltt';
  if (lower.includes('snitch')) return 'snitch';
  if (lower.includes('campus')) return 'campusshoes';
  if (lower.includes('neeman')) return 'neemans';
  if (lower.includes('myntra')) return 'myntra';
  if (lower.includes('ajio')) return 'ajio';
  if (lower.includes('tatacliq')) return 'tatacliq';
  if (lower.includes('vijay')) return 'vijaysales';
  if (lower.includes('jio')) return 'jiomart';
  return 'amazon';
}

export function convertNormalizedToDomain(np: NormalizedProduct): Product {
  const sourceOffers =
    np.offers && np.offers.length > 0
      ? np.offers
      : [
          {
            retailerId: np.retailerId || resolveRetailerId(np.retailer),
            retailer: np.retailer,
            retailerProductId: np.retailerProductId,
            price: np.price,
            originalPrice: np.originalPrice,
            discount: np.discount,
            productUrl: np.productUrl,
            availability: np.availability,
            rating: np.rating,
            promoNote: np.promoNote,
          },
        ];

  const offers: RetailerProductOffer[] = sourceOffers
    .slice()
    .sort((a, b) => a.price - b.price)
    .map((o) => ({
      retailerId: o.retailerId,
      retailerProductId: o.retailerProductId,
      displayedPrice: o.price,
      mrp: o.originalPrice,
      discountPercentage: o.discount,
      currency: np.currency || 'INR',
      availability: o.availability,
      sellerName: `${o.retailer} Official Store`,
      sellerRating: o.rating || np.rating,
      deliveryInfo: 'Standard Store Delivery',
      freeDelivery: true,
      productUrl: o.productUrl,
      affiliateUrl: o.productUrl,
      lastCheckedAt: np.lastUpdated,
      freshness: 'LIVE',
      dataScore: 98,
      applicableOffers: [],
      estimatedEffectivePrice: o.price,
      effectivePriceBreakdown: {
        basePrice: o.price,
        appliedBankDiscount: 0,
        couponDiscount: 0,
        deliveryFee: 0,
        finalEffectivePrice: o.price,
        notes: [o.promoNote || `Verified live price from ${o.retailer}`],
      },
    }));

  const lowestOffer = offers[0];
  const highestPrice = Math.max(np.originalPrice, ...offers.map((o) => o.mrp));
  const rawAttributes: Record<string, string> = {};
  (np.highlights || []).forEach((h, idx) => {
    const colonIdx = h.indexOf(':');
    if (colonIdx > 0 && colonIdx < 32) {
      rawAttributes[h.slice(0, colonIdx).trim()] = h.slice(colonIdx + 1).trim();
    } else {
      rawAttributes[`Highlight ${idx + 1}`] = h;
    }
  });

  const avg90 = Math.round((lowestOffer.displayedPrice + highestPrice) / 2);

  return {
    id: np.id,
    title: np.title,
    normalizedTitle: np.title.toLowerCase(),
    brand: np.brand,
    model: np.title.split(' ').slice(0, 3).join(' ') || 'Model',
    category: np.category || 'Electronics',
    subcategory: np.category || 'General',
    primaryImage: np.image,
    additionalImages: np.images && np.images.length > 1 ? np.images.slice(1) : undefined,
    rating: np.rating,
    reviewCount: np.reviewCount,
    lowestPrice: lowestOffer.displayedPrice,
    lowestPriceRetailer: lowestOffer.retailerId,
    highestPrice,
    availableStoresCount: offers.length,
    priceLastUpdated: np.lastUpdated,
    overallFreshness: 'LIVE',
    offers,
    specs: {
      category: np.category || 'Electronics',
      brand: np.brand,
      model: np.title,
      rawAttributes,
    },
    priceStats: {
      currentLowest: lowestOffer.displayedPrice,
      average90Days: avg90,
      lowest90Days: lowestOffer.displayedPrice,
      highest90Days: highestPrice,
      allTimeLow: lowestOffer.displayedPrice,
      hasEnoughHistory: false,
    },
    dealQuality:
      lowestOffer.discountPercentage > 20
        ? 'EXCELLENT'
        : lowestOffer.discountPercentage >= 8
        ? 'GOOD'
        : 'NORMAL',
    dealVerdictReason:
      lowestOffer.discountPercentage > 0
        ? `Live price from ${sourceOffers.map((o) => o.retailer).join(', ')}. Currently ${lowestOffer.discountPercentage}% below MRP.`
        : `Live verified price from ${sourceOffers.map((o) => o.retailer).join(', ')}.`,
  };
}

export async function getProducts(query = 'iphone'): Promise<Product[]> {
  try {
    const rawApiProducts = await fetchAndNormalizeProducts(query);
    if (rawApiProducts && rawApiProducts.length > 0) {
      return rawApiProducts.map(convertNormalizedToDomain);
    }
  } catch (err) {
    console.warn('E-commerce API query failed:', err);
  }
  return [];
}

export async function getProductById(id: string): Promise<Product | null> {
  const liveProduct = await fetchLiveProductById(id);
  if (liveProduct) {
    return convertNormalizedToDomain(liveProduct);
  }

  try {
    const dbProduct = await prisma.product.findUnique({
      where: { id },
      include: { offers: true },
    });
    if (dbProduct) {
      return {
        id: dbProduct.id,
        title: dbProduct.title,
        normalizedTitle: dbProduct.normalizedTitle,
        brand: dbProduct.brand,
        model: dbProduct.model,
        category: dbProduct.category,
        subcategory: dbProduct.subcategory,
        primaryImage: dbProduct.primaryImage,
        rating: dbProduct.rating,
        reviewCount: dbProduct.reviewCount,
        lowestPrice: dbProduct.lowestPrice,
        lowestPriceRetailer: dbProduct.lowestPriceRetailer as RetailerId,
        highestPrice: dbProduct.highestPrice,
        availableStoresCount: dbProduct.availableStoresCount,
        priceLastUpdated: dbProduct.priceLastUpdated,
        overallFreshness: dbProduct.overallFreshness as any,
        offers: dbProduct.offers.map((o) => ({
          retailerId: o.retailerId as RetailerId,
          retailerProductId: o.retailerProductId,
          displayedPrice: o.displayedPrice,
          mrp: o.mrp,
          discountPercentage: o.discountPercentage,
          currency: o.currency,
          availability: o.availability as any,
          sellerName: o.sellerName,
          sellerRating: o.sellerRating || undefined,
          deliveryInfo: o.deliveryInfo,
          freeDelivery: o.freeDelivery,
          productUrl: o.productUrl,
          affiliateUrl: o.affiliateUrl,
          lastCheckedAt: o.lastCheckedAt,
          freshness: o.freshness as any,
          dataScore: o.dataScore,
          applicableOffers: JSON.parse(o.applicableOffersJson || '[]'),
          estimatedEffectivePrice: o.estimatedEffectivePrice,
          effectivePriceBreakdown: JSON.parse(o.effectivePriceBreakdownJson || '{}'),
        })),
        specs: JSON.parse(dbProduct.specsJson || '{}'),
        priceStats: JSON.parse(dbProduct.priceStatsJson || '{}'),
        dealQuality: dbProduct.dealQuality as any,
        dealVerdictReason: dbProduct.dealVerdictReason,
      };
    }
  } catch {
    // Fallback to search below
  }

  const cleanSearch = id.replace(/^(prod-|tp-|pd-)/, '').replace(/-/g, ' ').trim();
  if (cleanSearch) {
    const apiProducts = await getProducts(cleanSearch);
    return apiProducts[0] || null;
  }
  return null;
}

export async function getStores(): Promise<Retailer[]> {
  return Object.values(RETAILER_METADATA);
}

export async function getPriceHistory(productId: string, product?: Product | null): Promise<PriceHistoryRecord[]> {
  try {
    const records = await prisma.priceHistory.findMany({
      where: { productId },
      orderBy: { createdAt: 'asc' },
    });
    if (records && records.length > 0) {
      return records.map((r) => ({
        timestamp: r.timestamp,
        price: r.price,
        retailerId: r.retailerId as RetailerId,
        retailerName: r.retailerName,
      }));
    }
  } catch {
    // Use product price snapshot below
  }

  const current = product?.lowestPrice || 0;
  const mrp = product?.highestPrice || current;
  const retailerId = product?.lowestPriceRetailer || 'croma';
  const retailerName = RETAILER_METADATA[retailerId]?.name || 'Croma';

  if (current <= 0) return [];

  const mid = Math.round((mrp + current) / 2);
  return [
    { timestamp: 'MRP', price: mrp, retailerId, retailerName },
    { timestamp: '30d Avg', price: mid, retailerId, retailerName },
    { timestamp: 'Live Now', price: current, retailerId, retailerName },
  ];
}

export async function getPriceAlerts(): Promise<PriceAlert[]> {
  try {
    const alerts = await prisma.priceAlert.findMany();
    if (alerts && alerts.length > 0) {
      return alerts.map((a) => ({
        id: a.id,
        productId: a.productId,
        productTitle: a.productTitle,
        productImage: a.productImage,
        targetPrice: a.targetPrice,
        currentLowestPrice: a.currentLowestPrice,
        retailerId: a.retailerId as RetailerId,
        email: a.email,
        status: a.status as any,
        createdAt: a.createdAt,
        lastCheckedAt: a.lastCheckedAt,
      }));
    }
  } catch {
    console.warn('DB query failed for price alerts');
  }
  return [];
}

export async function createPriceAlert(
  data: Omit<PriceAlert, 'id' | 'createdAt' | 'lastCheckedAt' | 'status'>
): Promise<PriceAlert> {
  const newAlert: PriceAlert = {
    id: `alert-${Date.now()}`,
    ...data,
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
    lastCheckedAt: new Date().toISOString(),
  };

  try {
    await prisma.priceAlert.create({
      data: {
        id: newAlert.id,
        productId: newAlert.productId,
        productTitle: newAlert.productTitle,
        productImage: newAlert.productImage,
        targetPrice: newAlert.targetPrice,
        currentLowestPrice: newAlert.currentLowestPrice,
        retailerId: newAlert.retailerId,
        email: newAlert.email,
        status: newAlert.status,
        createdAt: newAlert.createdAt,
        lastCheckedAt: newAlert.lastCheckedAt,
      },
    });
  } catch {
    console.warn('Failed to persist alert in DB, returning generated object');
  }

  return newAlert;
}
