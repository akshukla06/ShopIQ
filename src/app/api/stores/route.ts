import { NextResponse } from 'next/server';
import { getStores } from '@/lib/db';

export async function GET() {
  const stores = await getStores();
  return NextResponse.json(
    {
      totalStores: stores.length,
      healthyStores: stores.filter((s) => s.status === 'healthy').length,
      degradedStores: stores.filter((s) => s.status === 'degraded').length,
      offlineStores: stores.filter((s) => s.status === 'offline').length,
      stores,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    }
  );
}

