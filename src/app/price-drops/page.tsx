'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { ProductCard } from '@/components/product-card';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { ProductSkeletonGrid } from '@/components/shop/ProductSkeletonGrid';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import { TrendingDown, Copy, ChevronDown } from 'lucide-react';
import { useToast } from '@/context/toast-context';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { fetchProductsCached } from '@/lib/api/client-search-cache';

export default function PriceDropsPage() {
  const [activeTab, setActiveTab] = useState<'hot' | 'drops' | 'under50k' | 'coupons'>('hot');
  const [sortBy, setSortBy] = useState<'discount' | 'price-asc' | 'price-desc'>('discount');
  const [visibleCount, setVisibleCount] = useState(12);
  const { showToast } = useToast();

  const [products, setProducts] = useState<NormalizedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (activeTab === 'coupons') return;
    let active = true;
    setLoading(true);
    setVisibleCount(12);
    const query = activeTab === 'under50k' ? 'headphones' : activeTab === 'drops' ? 'laptop' : 'iphone';
    fetchProductsCached(query)
      .then((list) => {
        if (active) setProducts(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeTab]);

  const filteredDeals = useMemo(() => {
    const base =
      activeTab === 'under50k' ? products.filter((p) => p.price <= 50000) : products;
    return [...base].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return (b.discount || 0) - (a.discount || 0);
    });
  }, [activeTab, products, sortBy]);

  const paginatedDeals = filteredDeals.slice(0, visibleCount);
  const hasMore = visibleCount < filteredDeals.length;

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast({
      title: `Coupon '${code}' Copied!`,
      description: 'Paste during checkout for instant savings.',
      type: 'success',
    });
  };

  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-8">
          <Breadcrumbs items={[{ label: 'Deals & Price Drops' }]} />

          <PageMasthead
            index="03"
            eyebrow="VERIFIED MARKDOWNS"
            title="Price Drop Ledger"
            description="Genuine store price drops and instant card discounts synced directly from Amazon, Flipkart, Croma, Reliance Digital & more."
          />

          {/* Horizontal Scrollable Tabs + Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {[
                { id: 'hot', label: 'Hot Deals' },
                { id: 'drops', label: 'Laptops & Tech Drops' },
                { id: 'under50k', label: 'Deals Under ₹50,000' },
                { id: 'coupons', label: 'Bank Offers' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'hot' | 'drops' | 'under50k' | 'coupons')}
                  className={`${
                    activeTab === tab.id ? 'btn-primary' : 'btn-secondary'
                  } rounded-full text-xs whitespace-nowrap shrink-0`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab !== 'coupons' && (
              <div className="relative self-end sm:self-auto">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'discount' | 'price-asc' | 'price-desc')}
                  className="input-field appearance-none pr-9 text-xs font-semibold cursor-pointer"
                >
                  <option value="discount">Sort: Biggest % Off</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <ChevronDown
                  className="w-4 h-4 text-[var(--text-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.75}
                />
              </div>
            )}
          </div>

          {activeTab === 'coupons' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { code: 'HDFC1500', title: 'HDFC Bank Credit Cards', desc: 'Flat ₹1,500 Instant Discount on orders above ₹15,000', store: 'Croma / Reliance Digital' },
                { code: 'ICICIFEST', title: 'ICICI Bank Credit Cards', desc: '10% Instant Discount up to ₹2,000 on Electronics', store: 'Croma / Poorvika' },
                { code: 'SBISAVE', title: 'SBI Credit Card EMI', desc: 'Flat ₹2,500 Instant Cashback on Laptops & TVs', store: 'Reliance Digital' },
              ].map((c) => (
                <div key={c.code} className="shopiq-card p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[11px] font-bold text-[var(--color-primary)] uppercase tracking-wider">{c.store}</span>
                    <h3 className="type-h3 text-[var(--text-primary)] mt-1">{c.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-2">{c.desc}</p>
                  </div>
                  <button onClick={() => handleCopyCoupon(c.code)} className="btn-secondary text-xs w-full">
                    <Copy className="w-3.5 h-3.5 text-[var(--color-primary)]" strokeWidth={1.75} />
                    <span>
                      Copy Code: <strong>{c.code}</strong>
                    </span>
                  </button>
                </div>
              ))}
            </div>
          ) : loading ? (
            <ProductSkeletonGrid count={8} />
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                {paginatedDeals.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    viewMode="grid"
                    badgeLabel={prod.discount > 0 ? `-${prod.discount}% Sale` : 'Hot Deal'}
                    badgeTone="success"
                  />
                ))}
              </div>

              {hasMore && (
                <div className="text-center pt-4">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    className="btn-secondary px-8"
                  >
                    Load More Deals ({filteredDeals.length - paginatedDeals.length} more)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <TrendingNowStrip
        query="sneakers"
        eyebrow="FASHION & LIFESTYLE STEALS"
        title="Trending Now Across Retailers"
        actionHref="/category/fashion"
      />
    </SiteLayout>
  );
}
