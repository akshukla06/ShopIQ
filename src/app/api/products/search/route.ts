import { NextResponse } from 'next/server';
import { fetchAndNormalizeProducts } from '@/lib/api/ecommerce-client';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q')?.trim() || '';

    if (!query) {
      return NextResponse.json({ query: '', products: [] });
    }

    const normalizedProducts = await fetchAndNormalizeProducts(query);

    return NextResponse.json(
      {
        query,
        count: normalizedProducts.length,
        products: normalizedProducts,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      }
    );
  } catch (error: any) {
    console.error('API /api/products/search route error:', error?.message || error);
    return NextResponse.json(
      { error: 'Failed to fetch real-time e-commerce product data. Please try again later.' },
      { status: 500 }
    );
  }
}
