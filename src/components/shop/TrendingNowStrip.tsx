'use client';

import React, { useEffect, useState } from 'react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { fetchProductsCached } from '@/lib/api/client-search-cache';
import { ProductCarousel } from './ProductCarousel';
import { ProductSkeletonGrid } from './ProductSkeletonGrid';

interface TrendingNowStripProps {
  query?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  badgeLabel?: string;
  actionHref?: string;
  initialProducts?: NormalizedProduct[];
}

export function TrendingNowStrip({
  query = 'iphone',
  eyebrow = 'DISCOVER MORE PRODUCTS',
  title = 'Trending Now Across Stores',
  subtitle = 'Live verified products compared across India’s top retailers.',
  badgeLabel = 'Trending',
  actionHref = '/search?q=iphone',
  initialProducts,
}: TrendingNowStripProps) {
  const [products, setProducts] = useState<NormalizedProduct[]>(initialProducts || []);
  const [loading, setLoading] = useState(!initialProducts);

  useEffect(() => {
    if (initialProducts && initialProducts.length > 0) return;
    let active = true;
    fetchProductsCached(query)
      .then((list) => {
        if (active) setProducts(list.slice(0, 10));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [query, initialProducts]);

  if (loading) {
    return (
      <section className="section-pad border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30">
        <div className="container-main space-y-6">
          <div className="h-8 w-64 rounded-xl bg-[var(--bg-elevated)] animate-pulse" />
          <ProductSkeletonGrid count={4} />
        </div>
      </section>
    );
  }

  if (!products.length) return null;

  return (
    <section className="section-pad border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30">
      <div className="container-main">
        <ProductCarousel
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          products={products}
          actionHref={actionHref}
          badgeLabel={badgeLabel}
          badgeTone="primary"
        />
      </div>
    </section>
  );
}
