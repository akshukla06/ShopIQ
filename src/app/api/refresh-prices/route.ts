import { NextResponse } from 'next/server';
import { fetchAndNormalizeProducts } from '@/lib/api/ecommerce-client';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { productId } = body;

    const liveProducts = await fetchAndNormalizeProducts(productId || 'phone');
    const topLive = liveProducts[0];

    const nowIso = new Date().toISOString();

    if (!topLive) {
      return NextResponse.json({ error: 'Live product not found' }, { status: 444 });
    }

    const refreshedProduct = {
      id: topLive.id,
      title: topLive.title,
      normalizedTitle: topLive.title.toLowerCase(),
      brand: topLive.brand,
      model: topLive.title.split(' ')[0],
      category: 'Electronics',
      subcategory: 'General',
      primaryImage: topLive.image,
      rating: topLive.rating,
      reviewCount: topLive.reviewCount,
      lowestPrice: topLive.price,
      lowestPriceRetailer: topLive.retailer.toLowerCase().includes('flipkart') ? 'flipkart' : 'amazon',
      highestPrice: topLive.originalPrice,
      priceLastUpdated: nowIso,
      overallFreshness: 'LIVE' as const,
      offers: [
        {
          retailerId: topLive.retailer.toLowerCase().includes('flipkart') ? 'flipkart' : 'amazon',
          retailerProductId: topLive.retailerProductId,
          displayedPrice: topLive.price,
          mrp: topLive.originalPrice,
          discountPercentage: topLive.discount,
          currency: topLive.currency,
          availability: topLive.availability,
          sellerName: `${topLive.retailer} Official Store`,
          sellerRating: topLive.rating,
          deliveryInfo: 'Free Delivery',
          freeDelivery: true,
          productUrl: topLive.productUrl,
          affiliateUrl: topLive.productUrl,
          lastCheckedAt: nowIso,
          freshness: 'LIVE' as const,
          dataScore: 99,
          applicableOffers: [],
          estimatedEffectivePrice: topLive.price,
          effectivePriceBreakdown: {
            basePrice: topLive.price,
            appliedBankDiscount: 0,
            couponDiscount: 0,
            deliveryFee: 0,
            finalEffectivePrice: topLive.price,
            notes: ['Synchronized via live API'],
          },
        },
      ],
    };

    return NextResponse.json({
      success: true,
      timestamp: nowIso,
      product: refreshedProduct,
      message: `Successfully synchronized live pricing for ${topLive.title}`,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to synchronize live prices' }, { status: 500 });
  }
}

