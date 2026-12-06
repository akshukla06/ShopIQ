'use client';

import React from 'react';
import Link from 'next/link';
import { TrendingDown, ArrowRight, Clock, Tag } from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';

interface PriceDropSectionProps {
  deals?: NormalizedProduct[];
}

export function PriceDropSection({ deals = [] }: PriceDropSectionProps) {
  const displayDeals = deals.slice(0, 4);

  return (
    <section className="section-pad">
      <div className="container-main">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="badge badge-accent mb-2">
              <TrendingDown className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Real-Time Deals</span>
            </span>
            <h2 className="type-h2 text-[var(--text-primary)]">Prices Just Dropped</h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1 prose-copy">
              Live discounted products fetched directly across 17 Indian e-commerce stores.
            </p>
          </div>

          <Link href="/price-drops" className="btn-secondary self-start sm:self-auto">
            <span>Explore All Deals</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayDeals.map((product) => {
            const savedAmount = Math.max(0, product.originalPrice - product.price);
            return (
              <div
                key={product.id}
                className="shopiq-card shopiq-card-hover group overflow-hidden flex flex-col justify-between p-4"
              >
                <div>
                  <div className="relative aspect-square w-full bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] rounded-xl p-4 flex items-center justify-center overflow-hidden mb-4">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-200"
                    />
                    {savedAmount > 0 && (
                      <span className="badge-success absolute top-2.5 left-2.5">
                        ↓ ₹{savedAmount.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span className="badge bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] absolute top-2.5 right-2.5 text-[11px]">
                      {product.retailer}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-medium mb-1">
                    <span>{product.category || 'Electronics'}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--color-success)] font-semibold">
                      <Clock className="w-3 h-3" strokeWidth={1.75} />
                      Live Price
                    </span>
                  </div>

                  <h3 className="font-heading text-sm font-bold text-[var(--text-primary)] line-clamp-2 leading-snug group-hover:text-[var(--color-primary)] transition-colors mb-3">
                    {product.title}
                  </h3>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-xl font-bold text-[var(--text-primary)] tabular-nums">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-xs text-[var(--text-muted)] line-through tabular-nums">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>

                <Link href={`/product/${encodeURIComponent(product.id)}`} className="btn-secondary w-full text-xs">
                  <Tag className="w-3.5 h-3.5 text-[var(--color-primary)]" strokeWidth={1.75} />
                  <span>View Deal</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
