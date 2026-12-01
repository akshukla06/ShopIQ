'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ComparisonMatrix } from '@/components/comparison-matrix';
import { Product } from '@/lib/types';
import { Scale, Plus, Sparkles } from 'lucide-react';
import Link from 'next/link';

function ComparePageContent() {
  const searchParams = useSearchParams();
  const idParam = searchParams.get('id');

  const [comparedProducts, setComparedProducts] = useState<Product[]>([]);
  const [availableProducts, setAvailableProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLiveProducts = async () => {
      setLoading(true);
      try {
        const query = idParam ? idParam : 'phone';
        const res = await fetch(`/api/products/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        const normalized = data.products || [];

        const domainProducts: Product[] = normalized.map((np: any) => {
          const storeOffers =
            np.offers && np.offers.length > 0
              ? np.offers
              : [
                  {
                    retailerId: np.retailerId || 'croma',
                    retailer: np.retailer,
                    retailerProductId: np.retailerProductId,
                    price: np.price,
                    originalPrice: np.originalPrice,
                    discount: np.discount,
                    productUrl: np.productUrl,
                    availability: np.availability,
                    rating: np.rating,
                  },
                ];

          const bestOffer = storeOffers[0];
          const rawAttrs: Record<string, string> = {};
          (np.highlights || []).forEach((h: string, idx: number) => {
            const c = h.indexOf(':');
            if (c > 0 && c < 32) rawAttrs[h.slice(0, c).trim()] = h.slice(c + 1).trim();
            else rawAttrs[`Spec ${idx + 1}`] = h;
          });

          return {
            id: np.id,
            title: np.title,
            normalizedTitle: np.title.toLowerCase(),
            brand: np.brand,
            model: np.title.split(' ').slice(0, 3).join(' ') || 'Model',
            category: np.category || 'Electronics',
            subcategory: np.category || 'General',
            primaryImage: np.image,
            rating: np.rating,
            reviewCount: np.reviewCount,
            lowestPrice: bestOffer.price,
            lowestPriceRetailer: bestOffer.retailerId,
            highestPrice: np.originalPrice,
            availableStoresCount: storeOffers.length,
            priceLastUpdated: np.lastUpdated,
            overallFreshness: 'LIVE' as const,
            offers: storeOffers.map((o: any) => ({
              retailerId: o.retailerId,
              retailerProductId: o.retailerProductId,
              displayedPrice: o.price,
              mrp: o.originalPrice,
              discountPercentage: o.discount,
              currency: np.currency || 'INR',
              availability: o.availability,
              sellerName: `${o.retailer} Official Store`,
              sellerRating: o.rating || np.rating,
              deliveryInfo: 'Standard Store Delivery',
              freeDelivery: true,
              productUrl: o.productUrl,
              affiliateUrl: o.productUrl,
              lastCheckedAt: np.lastUpdated,
              freshness: 'LIVE' as const,
              dataScore: 99,
              applicableOffers: [],
              estimatedEffectivePrice: o.price,
              effectivePriceBreakdown: {
                basePrice: o.price,
                appliedBankDiscount: 0,
                couponDiscount: 0,
                deliveryFee: 0,
                finalEffectivePrice: o.price,
                notes: [],
              },
            })),
            specs: { category: np.category || 'Electronics', brand: np.brand, model: np.title, rawAttributes: rawAttrs },
            priceStats: { currentLowest: bestOffer.price, average90Days: np.originalPrice, lowest90Days: bestOffer.price, highest90Days: np.originalPrice, allTimeLow: bestOffer.price, hasEnoughHistory: false },
            dealQuality: bestOffer.discount > 20 ? 'EXCELLENT' : 'GOOD',
            dealVerdictReason: `Verified live price of ₹${bestOffer.price.toLocaleString('en-IN')} at ${bestOffer.retailer}`,
          };
        });

        setAvailableProducts(domainProducts);

        if (idParam && domainProducts.length > 0) {
          const match = domainProducts.find((p) => p.id === idParam) || domainProducts[0];
          const other = domainProducts.find((p) => p.id !== match.id) || domainProducts[1];
          setComparedProducts(other ? [match, other] : [match]);
        } else {
          setComparedProducts(domainProducts.slice(0, 2));
        }
      } catch {
        setComparedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadLiveProducts();
  }, [idParam]);

  const handleRemove = (id: string) => {
    setComparedProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddProduct = (product: Product) => {
    if (comparedProducts.length < 4 && !comparedProducts.some((p) => p.id === product.id)) {
      setComparedProducts((prev) => [...prev, product]);
    }
  };

  const unaddedProducts = availableProducts.filter((p) => !comparedProducts.some((cp) => cp.id === p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-zinc-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold">
            <Scale className="w-4 h-4" />
            <span>Side-by-Side Product Matrix</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Compare Real Products Side-by-Side</h1>
          <p className="text-xs sm:text-sm text-zinc-300">
            Compare specs, live store pricing, ratings, and deal quality across live products from Indian retailers.
          </p>
        </div>

        {comparedProducts.length < 4 && unaddedProducts.length > 0 && (
          <div className="relative group">
            <button className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg transition-all">
              <Plus className="w-4 h-4" />
              <span>Add Product to Compare ({comparedProducts.length}/4)</span>
            </button>

            {/* Dropdown to add */}
            <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl p-2 hidden group-hover:block z-20 space-y-1">
              {unaddedProducts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleAddProduct(p)}
                  className="w-full text-left p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl text-xs font-bold text-zinc-800 dark:text-zinc-200 truncate block"
                >
                  + {p.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="p-12 text-center text-zinc-400">Loading live product comparison matrix...</div>
      ) : (
        <ComparisonMatrix products={comparedProducts} onRemoveProduct={handleRemove} />
      )}
    </div>
  );
}

export default function ComparePage() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-zinc-400">Loading comparison matrix...</div>}>
        <ComparePageContent />
      </Suspense>
      <Footer />
    </div>
  );
}

