export type RetailerId = 
  | 'amazon'
  | 'flipkart'
  | 'croma'
  | 'reliance'
  | 'poorvika'
  | 'boat'
  | 'noise'
  | 'headphonezone'
  | 'portronics'
  | 'boultaudio'
  | 'fireboltt'
  | 'snitch'
  | 'campusshoes'
  | 'neemans'
  | 'myntra'
  | 'ajio'
  | 'tatacliq'
  | 'vijaysales'
  | 'jiomart'
  | 'meesho'
  | 'nykaa'
  | 'snapdeal'
  | 'decathlon'
  | 'pepperfry';

export type FreshnessStatus = 'LIVE' | 'RECENT' | 'OLDER' | 'STALE' | 'UNKNOWN';

export type DealQuality = 'EXCELLENT' | 'GOOD' | 'NORMAL' | 'ABOVE_AVG' | 'INSUFFICIENT_DATA';

export interface Retailer {
  id: RetailerId;
  name: string;
  logo: string; // URL or SVG identifier
  domain: string;
  status: 'healthy' | 'degraded' | 'offline';
  lastRefresh: string;
  productsTracked: number;
  affiliateEnabled: boolean;
  dataFetchMethod: 'Official API' | 'Merchant Feed' | 'Authorized Direct Sync' | 'Demo Adapter';
}

export interface BankOffer {
  id: string;
  bankName: string; // e.g. "SBI", "HDFC", "ICICI"
  cardType: 'Credit Card' | 'Debit Card' | 'EMI' | 'All Cards';
  discountAmount: number;
  discountPercentage?: number;
  maxDiscount?: number;
  minTransactionAmount: number;
  terms: string;
}

export interface RetailerProductOffer {
  retailerId: RetailerId;
  retailerProductId: string;
  displayedPrice: number;
  mrp: number;
  discountPercentage: number;
  currency: string;
  availability: 'IN_STOCK' | 'OUT_OF_STOCK' | 'PRE_ORDER' | 'LIMITED_STOCK';
  sellerName: string;
  sellerRating?: number;
  deliveryInfo: string;
  freeDelivery: boolean;
  productUrl: string;
  affiliateUrl: string;
  lastCheckedAt: string; // ISO string
  freshness: FreshnessStatus;
  dataScore: number;
  applicableOffers: BankOffer[];
  estimatedEffectivePrice: number;
  effectivePriceBreakdown: {
    basePrice: number;
    appliedBankDiscount: number;
    bankName?: string;
    couponDiscount: number;
    deliveryFee: number;
    finalEffectivePrice: number;
    notes: string[];
  };
}

export interface ProductSpecification {
  category: string;
  brand: string;
  model: string;
  color?: string;
  storage?: string; // e.g. "256GB"
  ram?: string; // e.g. "16GB"
  screenSize?: string; // e.g. '6.7"'
  processor?: string;
  battery?: string;
  camera?: string;
  gpu?: string;
  resolution?: string;
  panelType?: string;
  warranty?: string;
  weight?: string;
  rawAttributes: Record<string, string>;
}

export interface PriceHistoryRecord {
  timestamp: string;
  price: number;
  retailerId: RetailerId;
  retailerName: string;
}

export interface Product {
  id: string;
  gtin?: string;
  mpn?: string;
  sku?: string;
  title: string;
  normalizedTitle: string;
  brand: string;
  model: string;
  category: string;
  subcategory: string;
  primaryImage: string;
  additionalImages?: string[];
  specs: ProductSpecification;
  rating: number;
  reviewCount: number;
  
  // Aggregated pricing
  lowestPrice: number;
  lowestPriceRetailer: RetailerId;
  highestPrice: number;
  availableStoresCount: number;
  priceLastUpdated: string;
  overallFreshness: FreshnessStatus;

  // Retailer offers attached
  offers: RetailerProductOffer[];

  // Price analysis
  priceStats: {
    currentLowest: number;
    average90Days: number;
    lowest90Days: number;
    highest90Days: number;
    allTimeLow: number;
    hasEnoughHistory: boolean;
  };
  
  dealQuality: DealQuality;
  dealVerdictReason: string;
}

export interface ProductMatchCandidate {
  id: string;
  targetProductId: string;
  sourceRetailerId: RetailerId;
  sourceTitle: string;
  sourceUrl: string;
  confidenceScore: number; // 0 to 100
  matchHierarchy: 'GTIN' | 'MPN' | 'SKU' | 'BRAND_MODEL' | 'MODEL_STORAGE_RAM' | 'TITLE_SIMILARITY';
  status: 'MERGED' | 'UNCERTAIN' | 'REJECTED';
  matchedAt: string;
}

export interface PriceAlert {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  targetPrice: number;
  currentLowestPrice: number;
  retailerId: RetailerId;
  email: string;
  status: 'ACTIVE' | 'TRIGGERED';
  createdAt: string;
  lastCheckedAt: string;
}

export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  recommendedProducts?: Product[];
  suggestedFilters?: Record<string, string>;
}
