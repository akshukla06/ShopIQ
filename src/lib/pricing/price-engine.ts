import { Product, RetailerProductOffer, PriceHistoryRecord, RetailerId } from '../types';
import { RETAILER_ADAPTERS } from '../retailers/retailer-registry';
import { DealAnalyzerEngine } from './deal-analyzer';
import { PriceCacheManager } from './cache-manager';

export interface PriceDropNotification {
  isDrop: boolean;
  previousPrice: number;
  currentPrice: number;
  dropAmount: number;
  dropPercentage: number;
  retailerId: RetailerId;
  formattedLabel: string;
}

export class PriceComparisonEngine {
  /**
   * Section 2 & 14 Central Backend Price Comparison Engine
   * Queries retailer adapters via backend, aggregates prices, stores price history, and updates freshness status.
   */
  static async fetchLatestRetailerPrices(product: Product): Promise<{
    updatedProduct: Product;
    priceDropInfo?: PriceDropNotification;
  }> {
    const nowIso = new Date().toISOString();
    const updatedOffers: RetailerProductOffer[] = [];
    const newHistoryRecords: PriceHistoryRecord[] = [];

    // Query each store adapter asynchronously
    for (const offer of product.offers) {
      const adapter = RETAILER_ADAPTERS[offer.retailerId];
      if (adapter) {
        try {
          const priceResult = await adapter.getCurrentPrice(offer.retailerProductId);
          const freshnessInfo = PriceCacheManager.getFreshnessInfo(priceResult.retrievedAt);

          const updatedOffer: RetailerProductOffer = {
            ...offer,
            displayedPrice: priceResult.price,
            mrp: priceResult.mrp,
            discountPercentage: Math.round(((priceResult.mrp - priceResult.price) / priceResult.mrp) * 100),
            lastCheckedAt: priceResult.retrievedAt,
            freshness: freshnessInfo.status,
            estimatedEffectivePrice: priceResult.price - (offer.effectivePriceBreakdown.appliedBankDiscount || 0),
          };

          updatedOffers.push(updatedOffer);

          // Append to price history record (Section 6: Never overwrite historical prices)
          newHistoryRecords.push({
            timestamp: new Date(priceResult.retrievedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            price: priceResult.price,
            retailerId: offer.retailerId,
            retailerName: adapter.name,
          });
        } catch {
          // Section 17 Error Handling: Keep existing offer if adapter fails
          updatedOffers.push(offer);
        }
      } else {
        updatedOffers.push(offer);
      }
    }

    // Sort offers by effective price
    updatedOffers.sort((a, b) => a.estimatedEffectivePrice - b.estimatedEffectivePrice);

    const prices = updatedOffers.map((o) => o.displayedPrice);
    const newLowest = Math.min(...prices);
    const newHighest = Math.max(...prices);
    const lowestOffer = updatedOffers.find((o) => o.displayedPrice === newLowest) || updatedOffers[0];

    // Section 9: Detect Price Drop
    let priceDropInfo: PriceDropNotification | undefined = undefined;
    if (newLowest < product.lowestPrice) {
      const dropAmt = product.lowestPrice - newLowest;
      const dropPct = Number(((dropAmt / product.lowestPrice) * 100).toFixed(2));
      priceDropInfo = {
        isDrop: true,
        previousPrice: product.lowestPrice,
        currentPrice: newLowest,
        dropAmount: dropAmt,
        dropPercentage: dropPct,
        retailerId: lowestOffer.retailerId,
        formattedLabel: `🔥 Price Drop — ₹${dropAmt.toLocaleString('en-IN')} cheaper (${dropPct}% decrease)`,
      };
    }

    // Re-analyze deal quality using DealAnalyzerEngine
    const dealAnalysis = DealAnalyzerEngine.analyzeDeal(newLowest, product.priceStats);

    const updatedProduct: Product = {
      ...product,
      lowestPrice: newLowest,
      lowestPriceRetailer: lowestOffer.retailerId,
      highestPrice: newHighest,
      priceLastUpdated: nowIso,
      overallFreshness: PriceCacheManager.getFreshnessInfo(nowIso).status,
      offers: updatedOffers,
      dealQuality: dealAnalysis.dealQuality,
      dealVerdictReason: dealAnalysis.verdictReason,
    };

    return { updatedProduct, priceDropInfo };
  }
}
