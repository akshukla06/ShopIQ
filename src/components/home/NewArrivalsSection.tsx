'use client';

import React from 'react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { ProductCarousel } from '@/components/shop/ProductCarousel';

interface NewArrivalsSectionProps {
  products?: NormalizedProduct[];
}

export function NewArrivalsSection({ products = [] }: NewArrivalsSectionProps) {
  const displayProducts = products.slice(0, 10);
  if (displayProducts.length === 0) return null;

  return (
    <section className="section-pad border-b border-[var(--border-subtle)] band-stone">
      <div className="container-main">
        <ProductCarousel
          number="03"
          eyebrow="JUST SYNCED"
          title="New Arrivals"
          subtitle="Fresh listings & popular variants indexed across official store feeds today."
          products={displayProducts}
          actionHref="/search?q=smartwatch"
          actionLabel="See new listings"
          badgeLabel="New"
          badgeTone="accent"
        />
      </div>
    </section>
  );
}
