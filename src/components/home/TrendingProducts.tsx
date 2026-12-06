'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { ProductCard } from '@/components/product-card';
import { SectionHeading } from '@/components/shop/SectionHeading';

interface TrendingProductsProps {
  products?: NormalizedProduct[];
}

export function TrendingProducts({ products = [] }: TrendingProductsProps) {
  const lead = products[0];
  const gridProducts = products.slice(1, 9);

  return (
    <section className="section-pad border-b border-[var(--border-subtle)]">
      <div className="container-main space-y-8">
        <SectionHeading
          number="02"
          eyebrow="LIVE INDEX"
          title="Featured Products"
          subtitle="Standout devices and gear compared live against retail MRP."
          actionHref="/search?q=iphone"
          actionLabel="Explore all picks"
        />

        {products.length === 0 ? (
          <div className="border border-[var(--border-subtle)] rounded-[var(--radius-frame)] p-8 text-center text-sm text-[var(--text-muted)]">
            Live store catalog is syncing. Try searching above for any product.
          </div>
        ) : (
          <div className="space-y-8">
            {/* Asymmetric Editorial Lead Spotlight */}
            {lead && (
              <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border-subtle)] rounded-[var(--radius-frame)] bg-[var(--bg-elevated)] overflow-hidden">
                <div className="lg:col-span-5 bg-[var(--bg-image-frame)] border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] p-6 sm:p-8 flex items-center justify-center">
                  <Link
                    href={`/product/${encodeURIComponent(lead.id)}`}
                    className="relative w-full aspect-[4/3] max-w-[300px] block group"
                  >
                    <Image
                      src={lead.image}
                      alt={lead.title}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 90vw, 320px"
                      className="object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="badge badge-accent uppercase tracking-wider">Editor&apos;s Pick</span>
                      <span className="text-[var(--text-muted)] font-semibold uppercase tracking-wider">
                        {lead.brand} · {lead.category || 'Electronics'}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[var(--text-primary)]">
                        <Star className="w-3.5 h-3.5 fill-[var(--color-warning)] text-[var(--color-warning)]" strokeWidth={1.5} />
                        {lead.rating} ({lead.reviewCount.toLocaleString()})
                      </span>
                    </div>

                    <h3 className="type-h2 text-[var(--text-primary)]">
                      <Link
                        href={`/product/${encodeURIComponent(lead.id)}`}
                        className="hover:text-[var(--color-primary)] transition-colors"
                      >
                        {lead.title}
                      </Link>
                    </h3>

                    <p className="prose-copy text-sm text-[var(--text-secondary)]">
                      {lead.highlights && lead.highlights.length > 0
                        ? lead.highlights.slice(0, 3).join(' · ')
                        : `Verified live lowest price across Indian stores with direct retailer checkout at ${lead.retailer}.`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[var(--border-subtle)]">
                    <div className="flex items-baseline gap-3 tabular-nums">
                      <span className="text-3xl font-extrabold text-[var(--color-success)]">
                        ₹{lead.price.toLocaleString('en-IN')}
                      </span>
                      {lead.originalPrice > lead.price && (
                        <span className="text-sm text-[var(--text-muted)] line-through">
                          MRP ₹{lead.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      {lead.discount > 0 && (
                        <span className="badge badge-success">{lead.discount}% OFF</span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/product/${encodeURIComponent(lead.id)}`}
                        className="btn-primary text-xs"
                      >
                        <span>Compare {lead.offers?.length || 1} {(lead.offers?.length || 1) > 1 ? 'Stores' : 'Store'}</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                      </Link>
                      <a
                        href={lead.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline text-xs"
                      >
                        <span>Buy on {lead.retailer}</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Studio Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {gridProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} viewMode="grid" />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
