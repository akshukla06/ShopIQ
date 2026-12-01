import { NextResponse } from 'next/server';
import { processShopSmartAIQuery } from '@/lib/ai/shop-smart-ai';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message content is required' }, { status: 400 });
    }

    const { reply, recommendedProducts } = await processShopSmartAIQuery(message);

    return NextResponse.json({
      message: reply,
      recommendedProducts,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: 'AI Assistant failed to process request' }, { status: 500 });
  }
}
