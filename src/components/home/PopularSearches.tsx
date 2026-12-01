'use client';

import React from 'react';
import Link from 'next/link';
import { Flame, TrendingUp } from 'lucide-react';
import { POPULAR_SEARCHES } from '@/data/homeData';

export function PopularSearches() {
  return (
    <section className="py-8 bg-[#F8F3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-2xl bg-[#FFFCF7] border border-[#E5D9CC] shadow-sm">
          
          {/* Label */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-[#F3C1A6]/30 flex items-center justify-center text-[#E9A27F]">
              <Flame className="w-4 h-4 fill-[#E9A27F]" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4B382D]">
              POPULAR RIGHT NOW
            </span>
          </div>

          {/* Search Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {POPULAR_SEARCHES.map((item) => (
              <Link
                key={item.query}
                href={`/search?q=${encodeURIComponent(item.query)}`}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F3EA] border border-[#E5D9CC] text-xs font-semibold text-[#4B382D] hover:bg-[#F3C1A6]/30 hover:border-[#E9A27F] transition-all"
              >
                <span>{item.query}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.2 text-[9px] font-bold rounded-full bg-[#E9A27F] text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
