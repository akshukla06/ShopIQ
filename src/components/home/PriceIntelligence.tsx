'use client';

import React from 'react';
import { TrendingDown, Award, CheckCircle, BarChart3, HelpCircle } from 'lucide-react';

export function PriceIntelligence() {
  return (
    <section className="py-20 bg-[#F8F3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFCF7] border border-[#E5D9CC] rounded-3xl p-8 lg:p-12 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EFE4D3] border border-[#E5D9CC]">
                <BarChart3 className="w-4 h-4 text-[#E9A27F]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#4B382D]">
                  SMART PRICE INTELLIGENCE
                </span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#4B382D] leading-tight">
                Don&apos;t just find a price. <br />
                <span className="text-[#E9A27F]">Understand the price.</span>
              </h2>

              <p className="text-base text-[#7C6354] leading-relaxed">
                A list price doesn&apos;t tell you if today is the right time to buy. ShopIQ tracks historic pricing data across 90+ days to calculate average trendlines, instant bank discounts, and all-time low indicators.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#F8F3EA] flex items-center justify-center text-[#E9A27F] flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#4B382D]">Historical Benchmark</h4>
                    <p className="text-xs text-[#7C6354]">Know if the price was inflated right before a &quot;sale&quot; event.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#F8F3EA] flex items-center justify-center text-[#E9A27F] flex-shrink-0 mt-0.5">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#4B382D]">Automated Deal Scoring</h4>
                    <p className="text-xs text-[#7C6354]">Receive clear verdicts (Good Price, Wait, All-Time Low) backed by data.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Chart Mock Visual */}
            <div className="lg:col-span-6 bg-[#F8F3EA] border border-[#E5D9CC] rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5D9CC] mb-6">
                <div>
                  <span className="text-xs font-bold text-[#A98467] uppercase tracking-wider">
                    90-DAY PRICE HISTORY (DEMO)
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#4B382D]">
                    iPhone 15 128GB Trend
                  </h3>
                </div>
                <div className="px-3 py-1 bg-[#E6F4EA] text-[#137333] text-xs font-bold rounded-full">
                  You&apos;re getting a good price
                </div>
              </div>

              {/* Price Metrics Cards */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="p-3 bg-white rounded-xl border border-[#E5D9CC] text-center">
                  <span className="text-[10px] text-[#A98467] font-bold block uppercase">CURRENT</span>
                  <span className="text-base font-extrabold text-[#4B382D] tabular-nums">₹68,499</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#E5D9CC] text-center">
                  <span className="text-[10px] text-[#A98467] font-bold block uppercase">90D AVG</span>
                  <span className="text-base font-extrabold text-[#7C6354] tabular-nums">₹71,200</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#E5D9CC] text-center">
                  <span className="text-[10px] text-[#A98467] font-bold block uppercase">90D LOWEST</span>
                  <span className="text-base font-extrabold text-[#137333] tabular-nums">₹66,999</span>
                </div>
              </div>

              {/* Minimalist SVG Graph Visual */}
              <div className="relative h-40 w-full bg-white rounded-xl border border-[#E5D9CC] p-4 flex flex-col justify-end">
                <svg className="w-full h-28 overflow-visible" viewBox="0 0 400 100" fill="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="400" y2="20" stroke="#E5D9CC" strokeDasharray="4 4" />
                  <line x1="0" y1="50" x2="400" y2="50" stroke="#E5D9CC" strokeDasharray="4 4" />
                  <line x1="0" y1="80" x2="400" y2="80" stroke="#E5D9CC" strokeDasharray="4 4" />

                  {/* Smooth Trend Curve */}
                  <path
                    d="M 0 30 Q 80 15, 150 45 T 280 25 T 400 65"
                    stroke="#E9A27F"
                    strokeWidth="3"
                    fill="none"
                  />
                  
                  {/* Current Point */}
                  <circle cx="400" cy="65" r="5" fill="#E9A27F" stroke="#FFFFFF" strokeWidth="2" />
                </svg>
                <div className="flex justify-between text-[10px] text-[#A98467] pt-2 font-medium">
                  <span>90 Days Ago</span>
                  <span>60 Days Ago</span>
                  <span>30 Days Ago</span>
                  <span className="font-bold text-[#4B382D]">Today</span>
                </div>
              </div>

              {/* Bottom Recommendation */}
              <div className="mt-4 p-3 bg-[#EFE4D3] rounded-xl text-xs text-[#4B382D] font-medium flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#E9A27F] flex-shrink-0" />
                <span>Price is <strong>₹2,701 lower</strong> than the 90-day average. Recommended time to purchase.</span>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
