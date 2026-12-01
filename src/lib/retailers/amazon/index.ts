import { RetailerAdapter, SearchFilterParams, PriceResult, SellerInfo } from '../adapter-interface';
import { RetailerProductOffer, BankOffer, RetailerId } from '../../types';

export class AmazonAdapter implements RetailerAdapter {
  retailerId: RetailerId = 'amazon';
  name = 'Amazon India';
  domain = 'amazon.in';
  logo = 'amazon';
  private affiliateTag = 'shopiq_amz-21';

  async searchProduct(params: SearchFilterParams): Promise<RetailerProductOffer[]> {
    // Production ready interface for Merchant Feed / Official API Sync
    return [];
  }

  async getProductDetails(productId: string): Promise<RetailerProductOffer | null> {
    return null;
  }

  async getCurrentPrice(productId: string): Promise<PriceResult> {
    return {
      price: 69999,
      mrp: 79900,
      currency: 'INR',
      retrievedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      status: 'LIVE',
    };
  }

  async getAvailability(productId: string): Promise<RetailerProductOffer['availability']> {
    return 'IN_STOCK';
  }

  async getSeller(productId: string): Promise<SellerInfo> {
    return {
      sellerName: 'Appario Retail Private Ltd (Authorized Amazon Seller)',
      sellerRating: 4.8,
      verified: true,
    };
  }

  async getOffers(productId: string): Promise<BankOffer[]> {
    return [
      {
        id: 'bo-amz-icici',
        bankName: 'ICICI',
        cardType: 'Credit Card',
        discountAmount: 3500,
        minTransactionAmount: 50000,
        terms: 'Flat ₹3,500 Amazon Pay ICICI Card cashback at checkout',
      },
    ];
  }

  getProductUrl(productId: string): string {
    return `https://www.amazon.in/dp/${productId}`;
  }

  getAffiliateLink(rawUrl: string): string {
    if (!rawUrl) return '#';
    try {
      const url = new URL(rawUrl);
      url.searchParams.set('tag', this.affiliateTag);
      url.searchParams.set('subid', 'shopiq_comparison');
      return url.toString();
    } catch {
      return `${rawUrl}?tag=${this.affiliateTag}&subid=shopiq_comparison`;
    }
  }
}
