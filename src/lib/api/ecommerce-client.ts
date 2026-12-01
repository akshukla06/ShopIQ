export interface NormalizedProduct {
  id: string;
  title: string;
  brand: string;
  category?: string;
  image: string;
  price: number;
  originalPrice: number;
  mrp?: number;
  discount: number;
  currency: string;
  retailer: string;
  retailerProductId: string;
  productUrl: string;
  availability: 'IN_STOCK' | 'OUT_OF_STOCK';
  rating: number;
  reviewCount: number;
  lastUpdated: string;
  marketplace?: string;
  url?: string;
  inStock?: boolean;
}


export async function fetchAndNormalizeProducts(query: string): Promise<NormalizedProduct[]> {
  const apiKey = process.env.ECOMMERCE_API_KEY || process.env.RAPIDAPI_KEY || '';
  const apiUrl = process.env.ECOMMERCE_API_URL || 'https://dummyjson.com/products/search';

  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  try {
    const url = new URL(apiUrl);
    url.searchParams.set('q', cleanQuery);

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (apiKey) {
      headers['X-Api-Key'] = apiKey;
      headers['X-RapidAPI-Key'] = apiKey;
      headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const response = await fetch(url.toString(), {
      headers,
      next: { revalidate: 60 }, // Cache for 60s on server
    });

    if (!response.ok) {
      throw new Error(`E-commerce API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const rawItems: any[] = data.products || data.items || data.results || (Array.isArray(data) ? data : []);

    return rawItems.map((item: any, index: number) => {
      const rawPrice = Number(item.price || item.currentPrice || item.salePrice || 1000);
      const inrPrice = rawPrice < 2000 ? Math.round(rawPrice * 83) : Math.round(rawPrice);
      const discountPct = Number(item.discountPercentage || item.discount || 10);
      const rawOriginal = Number(item.originalPrice || item.mrp || Math.round(inrPrice * (1 + discountPct / 100)));

      return {
        id: String(item.id || item.asin || `prod-${index}-${Date.now()}`),
        title: String(item.title || item.name || item.productTitle || 'Unknown Product'),
        brand: String(item.brand || item.manufacturer || 'Brand'),
        image: String(
          item.image || item.thumbnail || item.primaryImage || (item.images && item.images[0]) || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'
        ),
        price: inrPrice,
        originalPrice: rawOriginal > inrPrice ? rawOriginal : Math.round(inrPrice * 1.15),
        discount: Math.round(discountPct),
        currency: 'INR',
        retailer: String(item.retailer || item.store || 'Amazon India'),
        retailerProductId: String(item.retailerProductId || item.asin || item.id || `sku-${index}`),
        productUrl: String(
          item.productUrl || item.url || item.link || `https://www.amazon.in/dp/${item.asin || item.id || ''}`
        ),
        availability: (item.stock === 0 || item.availability === 'OUT_OF_STOCK') ? 'OUT_OF_STOCK' : 'IN_STOCK',
        rating: Number(item.rating || item.stars || 4.5),
        reviewCount: Number(item.reviewCount || item.reviewsCount || item.stock || 120),
        lastUpdated: new Date().toISOString(),
      };
    });
  } catch (error) {
    console.error('Error fetching real products from e-commerce API:', error);
    throw error;
  }
}
