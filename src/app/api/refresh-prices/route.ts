import { NextResponse } from 'next/server';
import { fetchAndNormalizeProducts, fetchLiveProductById } from '@/lib/api/ecommerce-client';
import { convertNormalizedToDomain } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { productId } = body;

    let topLive = productId ? await fetchLiveProductById(productId) : null;
    if (!topLive) {
      const liveProducts = await fetchAndNormalizeProducts(productId || 'iphone');
      topLive = liveProducts[0] || null;
    }

    const nowIso = new Date().toISOString();
    if (!topLive) {
      return NextResponse.json({ error: 'Live product not found' }, { status: 404 });
    }

    const refreshedProduct = convertNormalizedToDomain(topLive);

    return NextResponse.json({
      success: true,
      timestamp: nowIso,
      product: refreshedProduct,
      message: `Successfully synchronized live pricing for ${refreshedProduct.title}`,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to synchronize live prices' }, { status: 500 });
  }
}
