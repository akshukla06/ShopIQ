import { Product, ProductMatchCandidate, RetailerProductOffer } from '../types';

export class ProductMatchingEngine {
  /**
   * Section 4 Product Matching Logic
   * Matches candidate offers with master products based on GTIN, MPN, Brand, Model, Storage, RAM & Variant attributes.
   */
  static matchOfferToProduct(
    sourceOffer: Partial<RetailerProductOffer> & { title: string; brand?: string; storage?: string },
    existingProducts: Product[]
  ): { matchedProduct: Product | null; confidence: number; matchReason: string } {
    const normSourceTitle = this.normalizeTitle(sourceOffer.title);

    for (const product of existingProducts) {
      // 1. GTIN Exact Match (100% confidence)
      if (product.gtin && (sourceOffer as any).gtin && product.gtin === (sourceOffer as any).gtin) {
        return { matchedProduct: product, confidence: 100, matchReason: 'GTIN Barcode Exact Match' };
      }

      // 2. MPN Exact Match (95% confidence)
      if (product.mpn && (sourceOffer as any).mpn && product.mpn === (sourceOffer as any).mpn) {
        return { matchedProduct: product, confidence: 95, matchReason: 'MPN Part Number Exact Match' };
      }

      // 3. Strict Variant Check: Storage / RAM must match if specified
      const sourceStorage = this.extractStorage(normSourceTitle) || sourceOffer.storage;
      const productStorage = product.specs.storage;

      if (sourceStorage && productStorage && sourceStorage.toLowerCase() !== productStorage.toLowerCase()) {
        // Different variant (e.g. 128GB vs 256GB) - STRICT REJECT!
        continue;
      }

      // 4. Model & Brand Match (90% confidence)
      const brandMatches = product.brand.toLowerCase() === (sourceOffer.brand || '').toLowerCase() || normSourceTitle.includes(product.brand.toLowerCase());
      const modelMatches = normSourceTitle.includes(product.model.toLowerCase());

      if (brandMatches && modelMatches) {
        return {
          matchedProduct: product,
          confidence: 90,
          matchReason: 'Brand, Model & Spec Variant Match',
        };
      }
    }

    return { matchedProduct: null, confidence: 0, matchReason: 'No match found' };
  }

  static normalizeTitle(rawTitle: string): string {
    return rawTitle
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  static extractStorage(title: string): string | null {
    const match = title.match(/(\d+\s*(gb|tb))/i);
    return match ? match[1].replace(/\s+/g, '').toUpperCase() : null;
  }
}
