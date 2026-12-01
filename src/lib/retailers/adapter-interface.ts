import { RetailerId, RetailerProductOffer, ProductSpecification, BankOffer } from '../types';

export interface SearchFilterParams {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
}

export interface PriceResult {
  price: number;
  mrp: number;
  currency: string;
  retrievedAt: string; // ISO String timestamp
  status: 'LIVE' | 'RECENT' | 'STALE' | 'UNAVAILABLE';
}

export interface SellerInfo {
  sellerName: string;
  sellerRating?: number;
  verified: boolean;
}

export interface RetailerAdapter {
  retailerId: RetailerId;
  name: string;
  domain: string;
  logo: string;
  
  // Section 3 Required Retailer Adapter Methods
  searchProduct(params: SearchFilterParams): Promise<RetailerProductOffer[]>;
  getProductDetails(productId: string): Promise<RetailerProductOffer | null>;
  getCurrentPrice(productId: string): Promise<PriceResult>;
  getAvailability(productId: string): Promise<RetailerProductOffer['availability']>;
  getSeller(productId: string): Promise<SellerInfo>;
  getOffers(productId: string): Promise<BankOffer[]>;
  getProductUrl(productId: string): string;
  getAffiliateLink(rawUrl: string): string;
}
