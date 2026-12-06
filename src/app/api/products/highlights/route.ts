import { NextResponse } from 'next/server';
import { fetchHomeHighlights } from '@/lib/api/ecommerce-client';

export async function GET() {
  try {
    const highlights = await fetchHomeHighlights();
    return NextResponse.json(highlights, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch (error: any) {
    console.error('API /api/products/highlights error:', error?.message || error);
    return NextResponse.json(
      { trending: [], priceDrops: [], featuredComparison: null },
      { status: 500 }
    );
  }
}
