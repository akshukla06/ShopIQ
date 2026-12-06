import { NextResponse } from 'next/server';
import { getProductById, getPriceHistory } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  const historyPoints = await getPriceHistory(id, product);

  return NextResponse.json(
    {
      product,
      priceHistory: historyPoints,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    }
  );
}

