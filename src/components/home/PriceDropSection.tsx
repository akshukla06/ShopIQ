'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TrendingDown, ArrowRight, Clock, Tag } from 'lucide-react';
import { PRICE_DROPS } from '@/data/homeData';

export function PriceDropSection() {
  return (
    <section className="py-16 bg-[#F8F3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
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
              Handpicked products reaching recent lowest price points across top retailers.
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

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICE_DROPS.map((product) => (
            <div
              key={product.id}
              className="shopiq-card group overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Image Header with Badge */}
                <div className="relative h-48 w-full bg-[#F8F3EA] p-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#E9A27F] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                    <span>↓ ₹{product.savedAmount.toLocaleString('en-IN')} OFF</span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#4B382D] text-[10px] font-bold px-2 py-0.5 rounded-md border border-[#E5D9CC]">
                    {product.retailer}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] text-[#A98467] font-semibold mb-1.5">
                    <span>{product.category}</span>
                    <span className="flex items-center gap-1 text-[#137333]">
                      <Clock className="w-3 h-3" />
                      {product.updatedTime}
                    </span>
                  </div>

                  <h3 className="font-heading text-sm font-bold text-[#4B382D] line-clamp-2 leading-snug group-hover:text-[#E9A27F] transition-colors mb-3">
                    {product.name}
                  </h3>

                  {/* Price Row */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-extrabold text-[#4B382D] tabular-nums">
                      ₹{product.currentPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[#A98467] line-through tabular-nums">
                      ₹{product.previousPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-5 pt-0">
                <Link
                  href={`/product/${product.id}`}
                  className="w-full btn-secondary text-xs py-2.5 text-center flex items-center justify-center gap-1.5 group-hover:bg-[#E9A27F] group-hover:text-white group-hover:border-[#E9A27F] transition-all"
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>View Deal</span>
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
