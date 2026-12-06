'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import { ComparisonMatrix } from '@/components/comparison-matrix';
import { Product } from '@/lib/types';
import { Scale, Plus } from 'lucide-react';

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
            priceStats: {
              currentLowest: bestOffer.price,
              average90Days: np.originalPrice,
              lowest90Days: bestOffer.price,
              highest90Days: np.originalPrice,
              allTimeLow: bestOffer.price,
              hasEnoughHistory: false,
            },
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
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Compare Matrix' }]} />

      <PageMasthead
        index="04"
        eyebrow="SPEC & PRICE LEDGER"
        title="Compare Products Side-by-Side"
        description="Line up specifications, real INR offers, and store deal scores across live Indian retail listings."
        rightSlot={
          comparedProducts.length < 4 && unaddedProducts.length > 0 ? (
            <div className="relative group shrink-0">
              <button className="btn-primary text-xs">
                <Plus className="w-4 h-4" strokeWidth={1.5} />
                <span>Add Product ({comparedProducts.length}/4)</span>
              </button>

              <div className="absolute right-0 top-full mt-2 w-72 shopiq-card p-2 hidden group-hover:block z-20 space-y-1">
                {unaddedProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleAddProduct(p)}
                    className="w-full min-h-[40px] text-left px-3 py-2 hover:bg-[var(--bg-elevated)] rounded-[var(--radius-frame)] text-xs font-semibold text-[var(--text-primary)] truncate block cursor-pointer"
                  >
                    + {p.title}
                  </button>
                ))}
              </div>
            </div>
          ) : null
        }
      />

      {loading ? (
        <div className="shopiq-card p-12 text-center text-[var(--text-muted)]">
          Loading live product comparison matrix...
        </div>
      ) : (
        <ComparisonMatrix products={comparedProducts} onRemoveProduct={handleRemove} />
      )}
    </div>
  );
}

export default function ComparePage() {
  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main">
          <Suspense fallback={<div className="p-12 text-center text-[var(--text-muted)]">Loading comparison matrix...</div>}>
            <ComparePageContent />
          </Suspense>
        </div>
      </section>
      <TrendingNowStrip
        query="smartwatch"
        eyebrow="ADD MORE PRODUCTS"
        title="Popular Items to Compare"
        actionHref="/search?q=smartwatch"
      />
    </SiteLayout>
  );
}
