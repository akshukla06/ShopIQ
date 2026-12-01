'use client';

import React from 'react';
import { Search, Layers, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Search',
    description: 'Find the exact product, model, or category you are looking for in seconds.',
    icon: <Search className="w-6 h-6 text-[#E9A27F]" />
  },
  {
    step: '02',
    title: 'Compare',
    description: 'See live, side-by-side prices, bank card offers, and delivery terms from supported stores.',
    icon: <Layers className="w-6 h-6 text-[#E9A27F]" />
  },
  {
    step: '03',
    title: 'Decide',
    description: 'Use 90-day price history graphs and intelligent deal verdicts to buy with absolute confidence.',
    icon: <CheckCircle2 className="w-6 h-6 text-[#E9A27F]" />
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-[#F8F3EA] border-t border-[#E5D9CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#A98467]">
            SIMPLE 3-STEP PROCESS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#4B382D] mt-1">
            How ShopIQ Works
          </h2>
          <p className="text-sm text-[#7C6354] mt-2">
            No endless tab switching or hidden price inflations. Compare prices intelligently in seconds.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="shopiq-card p-8 flex flex-col items-start relative group hover:-translate-y-1 transition-all duration-200"
            >
              {/* Number Badge */}
              <div className="text-4xl font-extrabold font-heading text-[#EFE4D3] group-hover:text-[#F3C1A6] transition-colors mb-4">
                {s.step}
              </div>

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-2xl bg-[#F8F3EA] flex items-center justify-center mb-5 border border-[#E5D9CC]">
                {s.icon}
              </div>

              {/* Step Title & Description */}
              <h3 className="font-heading text-xl font-bold text-[#4B382D] mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-[#7C6354] leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
