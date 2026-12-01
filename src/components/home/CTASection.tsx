'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20 bg-[#F8F3EA] border-t border-[#E5D9CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#4B382D] text-white rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden shadow-xl">
          
          {/* Subtle Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#E9A27F]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFCF7]/10 border border-[#FFFCF7]/20 text-[#F3C1A6] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SHOP WITH CONFIDENCE</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FFFCF7] leading-tight">
              Your next purchase deserves a smarter comparison.
            </h2>

            <p className="text-base text-[#F3C1A6]/90 max-w-lg mx-auto font-normal">
              Search once. Compare prices across leading retailers. Buy with complete confidence.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/search"
                className="w-full sm:w-auto btn-primary text-base py-3.5 px-8 flex items-center justify-center gap-2"
              >
                <span>Start Comparing</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
