import { NextResponse } from 'next/server';
import { getPriceAlerts, createPriceAlert } from '@/lib/db';

export async function GET() {
  const alerts = await getPriceAlerts();
  return NextResponse.json({
    total: alerts.length,
    alerts,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { productId, productTitle, productImage, targetPrice, currentLowestPrice, retailerId, email } = body;

    if (!productId || !targetPrice || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const alert = await createPriceAlert({
      productId,
      productTitle: productTitle || 'Tracked Product',
      productImage: productImage || '',
      targetPrice: parseFloat(targetPrice),
      currentLowestPrice: parseFloat(currentLowestPrice || targetPrice),
      retailerId: retailerId || 'amazon',
      email,
    });

    return NextResponse.json({ success: true, alert });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create alert' }, { status: 500 });
  }
}
