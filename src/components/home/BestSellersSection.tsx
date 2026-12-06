'use client';

import React from 'react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { ProductCard } from '@/components/product-card';
import { SectionHeading } from '@/components/shop/SectionHeading';

interface BestSellersSectionProps {
  products?: NormalizedProduct[];
}

export function BestSellersSection({ products = [] }: BestSellersSectionProps) {
  const displayProducts = products.slice(0, 8);
  if (displayProducts.length === 0) return null;

  return (
    <section className="section-pad border-b border-[var(--border-subtle)]">
      <div className="container-main">
        <SectionHeading
          number="04"
          eyebrow="BUYER LEDGER"
          title="Best Sellers"
          subtitle="Ranked by verified store ratings and cross-retailer demand."
          actionHref="/search?q=laptop"
          actionLabel="View top ranked"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {displayProducts.map((prod, idx) => (
            <ProductCard
              key={prod.id}
              product={prod}
              viewMode="grid"
              rank={String(idx + 1).padStart(2, '0')}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
