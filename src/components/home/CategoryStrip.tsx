'use client';

import React from 'react';
import Link from 'next/link';
import {
  Smartphone,
  Laptop,
  Tv,
  Headphones,
  Gamepad2,
  Camera,
  Sparkles,
  Shirt,
  ChevronRight
} from 'lucide-react';
import { CATEGORIES } from '@/data/homeData';

const ICON_MAP: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-5 h-5 text-[#E9A27F]" />,
  Laptop: <Laptop className="w-5 h-5 text-[#E9A27F]" />,
  Tv: <Tv className="w-5 h-5 text-[#E9A27F]" />,
  Headphones: <Headphones className="w-5 h-5 text-[#E9A27F]" />,
  Gamepad2: <Gamepad2 className="w-5 h-5 text-[#E9A27F]" />,
  Camera: <Camera className="w-5 h-5 text-[#E9A27F]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#E9A27F]" />,
  Shirt: <Shirt className="w-5 h-5 text-[#E9A27F]" />,
};

export function CategoryStrip() {
  return (
    <section className="py-12 bg-[#F8F3EA] border-y border-[#E5D9CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#A98467]">
              EXPLORE BY CATEGORY
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#4B382D] mt-0.5">
              Popular Product Categories
            </h2>
          </div>
          <Link
            href="/search"
            className="text-xs font-bold text-[#4B382D] hover:text-[#E9A27F] flex items-center gap-1 transition-colors"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/search?category=${encodeURIComponent(cat.name)}`}
              className="group p-4 bg-[#FFFCF7] border border-[#E5D9CC] rounded-2xl flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#E9A27F] hover:bg-[#F3C1A6]/15 hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F8F3EA] flex items-center justify-center mb-3 group-hover:bg-[#FFFCF7] transition-colors">
                {ICON_MAP[cat.iconName] || <Smartphone className="w-5 h-5 text-[#E9A27F]" />}
              </div>
              <span className="text-sm font-bold text-[#4B382D] group-hover:text-[#4B382D]">
                {cat.name}
              </span>
              <span className="text-[11px] text-[#A98467] mt-0.5 font-medium">
                {cat.itemCount}
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
