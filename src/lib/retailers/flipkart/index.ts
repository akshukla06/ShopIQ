import { RetailerAdapter, SearchFilterParams, PriceResult, SellerInfo } from '../adapter-interface';
import { RetailerProductOffer, BankOffer, RetailerId } from '../../types';

export class FlipkartAdapter implements RetailerAdapter {
  retailerId: RetailerId = 'flipkart';
  name = 'Flipkart';
  domain = 'flipkart.com';
  logo = 'flipkart';
  private affiliateTag = 'shopiq_fk';

  async searchProduct(params: SearchFilterParams): Promise<RetailerProductOffer[]> {
    return [];
  }

  async getProductDetails(productId: string): Promise<RetailerProductOffer | null> {
    return null;
  }

  async getCurrentPrice(productId: string): Promise<PriceResult> {
    return {
      price: 68499,
      mrp: 79900,
      currency: 'INR',
      retrievedAt: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
      status: 'LIVE',
    };
  }

  async getAvailability(productId: string): Promise<RetailerProductOffer['availability']> {
    return 'IN_STOCK';
  }

  async getSeller(productId: string): Promise<SellerInfo> {
    return {
      sellerName: 'SuperComNet (Authorized Retailer)',
      sellerRating: 4.7,
      verified: true,
    };
  }

  async getOffers(productId: string): Promise<BankOffer[]> {
    return [
      {
        id: 'bo-fk-sbi',
        bankName: 'SBI',
        cardType: 'Credit Card',
        discountAmount: 4000,
        minTransactionAmount: 50000,
        terms: 'Instant ₹4,000 off on SBI Credit Cards',
      },
    ];
  }

  getProductUrl(productId: string): string {
    return `https://www.flipkart.com/p/${productId}`;
  }

  getAffiliateLink(rawUrl: string): string {
    if (!rawUrl) return '#';
    try {
      const url = new URL(rawUrl);
      url.searchParams.set('affid', this.affiliateTag);
      return url.toString();
    } catch {
      return `${rawUrl}?affid=${this.affiliateTag}`;
    }
  }
}
