import { RetailerAdapter, SearchFilterParams, PriceResult, SellerInfo } from '../adapter-interface';
import { RetailerProductOffer, BankOffer, RetailerId } from '../../types';

export class CromaAdapter implements RetailerAdapter {
  retailerId: RetailerId = 'croma';
  name = 'Croma';
  domain = 'croma.com';
  logo = 'croma';
  private affiliateTag = 'shopiq_croma';

  async searchProduct(params: SearchFilterParams): Promise<RetailerProductOffer[]> {
    return [];
  }

  async getProductDetails(productId: string): Promise<RetailerProductOffer | null> {
    return null;
  }

  async getCurrentPrice(productId: string): Promise<PriceResult> {
    return {
      price: 70990,
      mrp: 79900,
      currency: 'INR',
      retrievedAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
      status: 'LIVE',
    };
  }

  async getAvailability(productId: string): Promise<RetailerProductOffer['availability']> {
    return 'IN_STOCK';
  }

  async getSeller(productId: string): Promise<SellerInfo> {
    return {
      sellerName: 'Croma Electronics Retail',
      sellerRating: 4.6,
      verified: true,
    };
  }

  async getOffers(productId: string): Promise<BankOffer[]> {
    return [
      {
        id: 'bo-croma-hdfc',
        bankName: 'HDFC',
        cardType: 'Credit Card',
        discountAmount: 3000,
        minTransactionAmount: 50000,
        terms: 'Instant ₹3,000 discount on HDFC Cards',
      },
    ];
  }

  getProductUrl(productId: string): string {
    return `https://www.croma.com/p/${productId}`;
  }

  getAffiliateLink(rawUrl: string): string {
    if (!rawUrl) return '#';
    return `${rawUrl}?tag=${this.affiliateTag}`;
  }
}
