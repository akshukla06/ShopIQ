'use client';

import React from 'react';
import { Clock, LineChart, ShieldCheck, RefreshCw } from 'lucide-react';

const TRUST_POINTS = [
  {
    icon: <Clock className="w-5 h-5 text-[#E9A27F]" />,
    title: 'Know when the price was checked',
    desc: 'Clear verification timestamps on every offer so you never rely on stale product data.'
  },
  {
    icon: <LineChart className="w-5 h-5 text-[#E9A27F]" />,
    title: 'See how the price changed',
    desc: 'Comprehensive price history charts showing recent highs, lows, and real discount trends.'
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-[#E9A27F]" />,
    title: 'Compare before you buy',
    desc: 'Unbiased side-by-side comparison across Amazon, Flipkart, Croma, Reliance Digital, and more.'
  },
  {
    icon: <RefreshCw className="w-5 h-5 text-[#E9A27F]" />,
    title: 'Bank & Coupon Calculations',
    desc: 'Instant calculation of net effective prices including applicable credit card instant discounts.'
  }
];

export function TrustSection() {
  return (
    <section className="py-16 bg-[#F8F3EA] border-t border-[#E5D9CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#A98467]">
            DATA TRANSPARENCY & TRUST
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#4B382D] mt-1">
            Built for Smart Shoppers
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_POINTS.map((item, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#FFFCF7] border border-[#E5D9CC] rounded-2xl flex flex-col items-start space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F8F3EA] flex items-center justify-center border border-[#E5D9CC]">
                {item.icon}
              </div>
              <h3 className="font-heading text-base font-bold text-[#4B382D]">
                {item.title}
              </h3>
              <p className="text-xs text-[#7C6354] leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
