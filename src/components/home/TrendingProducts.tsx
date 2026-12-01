'use client';

import React from 'react';
import Link from 'next/link';
import { Star, Store, Layers, ChevronRight } from 'lucide-react';
import { TRENDING_PRODUCTS } from '@/data/homeData';

export function TrendingProducts() {
  return (
    <section className="py-16 bg-[#F8F3EA] border-t border-[#E5D9CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#A98467]">
              MOST COMPARABLE PRODUCTS
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-[#4B382D] mt-0.5">
              Trending Products
            </h2>
          </div>
          <Link
            href="/search"
            className="text-xs font-bold text-[#4B382D] hover:text-[#E9A27F] flex items-center gap-1 transition-colors"
          >
            <span>Explore All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Trending Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRENDING_PRODUCTS.map((prod) => (
            <Link
              key={prod.id}
              href={`/product/${prod.id}`}
              className="shopiq-card group p-5 flex flex-col justify-between hover:-translate-y-1 transition-all duration-200"
            >
              <div>
                {/* Image Container */}
                <div className="h-44 w-full bg-[#F8F3EA] rounded-xl p-3 flex items-center justify-center relative overflow-hidden mb-4">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-[#4B382D] border border-[#E5D9CC] flex items-center gap-1">
                    <Store className="w-3 h-3 text-[#E9A27F]" />
                    <span>{prod.storeCount} stores</span>
                  </div>
                  {prod.dealVerdict === 'EXCELLENT_DEAL' && (
                    <div className="absolute top-2.5 right-2.5 bg-[#E6F4EA] text-[#137333] text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Good Price
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex items-center gap-1 text-xs text-[#A98467] font-medium mb-1">
                  <div className="flex items-center text-[#E9A27F]">
                    <Star className="w-3.5 h-3.5 fill-[#E9A27F]" />
                  </div>
                  <span className="font-bold text-[#4B382D]">{prod.rating}</span>
                  <span>({prod.reviewCount.toLocaleString()})</span>
                </div>

                <h3 className="font-heading text-sm font-bold text-[#4B382D] line-clamp-2 leading-snug group-hover:text-[#E9A27F] transition-colors mb-4">
                  {prod.name}
                </h3>
              </div>

              {/* Price Row */}
              <div className="pt-3 border-t border-[#EFE4D3] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#A98467] font-bold block uppercase tracking-wider">
                    Lowest Offer
                  </span>
                  <span className="text-lg font-extrabold text-[#4B382D] tabular-nums">
                    From ₹{prod.lowestPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#F8F3EA] group-hover:bg-[#E9A27F] group-hover:text-white flex items-center justify-center text-[#4B382D] transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
