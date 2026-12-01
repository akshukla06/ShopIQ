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
    <section className="py-16 bg-[#F8F3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E9A27F]/15 border border-[#E9A27F]/30 text-[#4B382D] text-xs font-bold uppercase tracking-wider mb-2">
              <TrendingDown className="w-3.5 h-3.5 text-[#E9A27F]" />
              <span>REAL-TIME DEALS</span>
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-[#4B382D]">
              Prices Just Dropped
            </h2>
            <p className="text-sm text-[#7C6354] mt-1">
              Live discounted products fetched directly from Croma, Reliance Digital, boAt, Noise &amp; Headphone Zone.
            </p>
          </div>

          <Link
            href="/price-drops"
            className="btn-secondary text-xs px-5 py-2.5 inline-flex items-center gap-2 self-start sm:self-auto"
          >
            <span>Explore All Deals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayDeals.map((product) => {
            const savedAmount = Math.max(0, product.originalPrice - product.price);
            return (
              <div
                key={product.id}
                className="shopiq-card group overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full bg-[#F8F3EA] p-4 flex items-center justify-center overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    {savedAmount > 0 && (
                      <div className="absolute top-3 left-3 bg-[#E9A27F] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                        <span>↓ ₹{savedAmount.toLocaleString('en-IN')} OFF</span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#4B382D] text-[10px] font-bold px-2 py-0.5 rounded-md border border-[#E5D9CC]">
                      {product.retailer}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] text-[#A98467] font-semibold mb-1.5">
                      <span>{product.category || 'Electronics'}</span>
                      <span className="flex items-center gap-1 text-[#137333]">
                        <Clock className="w-3 h-3" />
                        Live Price
                      </span>
                    </div>

                    <h3 className="font-heading text-sm font-bold text-[#4B382D] line-clamp-2 leading-snug group-hover:text-[#E9A27F] transition-colors mb-3">
                      {product.title}
                    </h3>

                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-[#4B382D] tabular-nums">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-[#A98467] line-through tabular-nums">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    href={`/product/${encodeURIComponent(product.id)}`}
                    className="w-full btn-secondary text-xs py-2.5 text-center flex items-center justify-center gap-1.5 group-hover:bg-[#E9A27F] group-hover:text-white group-hover:border-[#E9A27F] transition-all"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span>View Deal</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
