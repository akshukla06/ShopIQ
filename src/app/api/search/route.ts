import { NextResponse } from 'next/server';
import { getProducts, getStores } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q')?.toLowerCase().trim() || '';
  const category = searchParams.get('category');
  const brand = searchParams.get('brand');
  const minPrice = parseFloat(searchParams.get('minPrice') || '0');
  const maxPrice = parseFloat(searchParams.get('maxPrice') || '9999999');
  const sortBy = searchParams.get('sortBy') || 'recommended';

  const allProducts = await getProducts(q || 'iphone');
  const stores = await getStores();

  let results = allProducts.filter((prod) => {
    if (q) {
      const matchTitle = prod.normalizedTitle.includes(q) || prod.title.toLowerCase().includes(q);
      const matchBrand = prod.brand.toLowerCase().includes(q);
      const matchModel = prod.model.toLowerCase().includes(q);
      const matchCategory = prod.category.toLowerCase().includes(q);
      if (!matchTitle && !matchBrand && !matchModel && !matchCategory) return false;
    }

    if (category && prod.category.toLowerCase() !== category.toLowerCase()) return false;
    if (brand && prod.brand.toLowerCase() !== brand.toLowerCase()) return false;
    if (prod.lowestPrice < minPrice || prod.lowestPrice > maxPrice) return false;

    return true;
  });

  // Sorting logic
  if (sortBy === 'lowestPrice') {
    results.sort((a, b) => a.lowestPrice - b.lowestPrice);
  } else if (sortBy === 'highestPrice') {
    results.sort((a, b) => b.lowestPrice - a.lowestPrice);
  } else if (sortBy === 'rating') {
    results.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'discount') {
    results.sort((a, b) => {
      const maxDiscA = Math.max(...a.offers.map((o) => o.discountPercentage));
      const maxDiscB = Math.max(...b.offers.map((o) => o.discountPercentage));
      return maxDiscB - maxDiscA;
    });
  }

  return NextResponse.json({
    query: q,
    totalResults: results.length,
    products: results,
    retailerStatuses: stores.map((r) => ({
      id: r.id,
      name: r.name,
      status: r.status,
      lastRefresh: r.lastRefresh,
    })),
  });
}

