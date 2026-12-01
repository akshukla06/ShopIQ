'use client';

import React from 'react';
import Link from 'next/link';
import {
  TrendingDown,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Tag,
  Clock,
  Sparkles,
  Zap
} from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';

interface SmartDealScannerProps {
  deals?: NormalizedProduct[];
}

const DISCOUNT_STEAL_TIERS = [
  {
    tier: '40%',
    label: 'Min. 40% OFF',
    sub: 'Verified Price Drops',
    class: 'bh-steal-card-40',
    btnBg: '#008357',
    href: '/price-drops?minDiscount=40',
  },
  {
    tier: '50%',
    label: 'Min. 50% OFF',
    sub: 'Half Price Deals',
    class: 'bh-steal-card-50',
    btnBg: '#0284C7',
    href: '/price-drops?minDiscount=50',
  },
  {
    tier: '60%',
    label: 'Min. 60% OFF',
    sub: 'Flash Sale Drops',
    class: 'bh-steal-card-60',
    btnBg: '#5855E5',
    href: '/price-drops?minDiscount=60',
  },
  {
    tier: '70%',
    label: 'Min. 70% OFF',
    sub: 'Clearance & Steals',
    class: 'bh-steal-card-70',
    btnBg: '#D97706',
    href: '/price-drops?minDiscount=70',
  },
];

export function SmartDealScanner({ deals = [] }: SmartDealScannerProps) {
  return (
    <section className="py-14 bg-gradient-to-b from-[#EFEFFF]/60 via-[#F8FAFC] to-[#FFFCF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Smart Deal Scanner Brand Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md shadow-indigo-950/4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#EFEFFF] flex items-center justify-center shrink-0 border border-[#D0CFFF]">
              <Zap className="w-8 h-8 text-[#5855E5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#5855E5] bg-[#EFEFFF] px-2.5 py-0.5 rounded-full">
                  AI SCANNER
                </span>
                <span className="text-xs text-slate-400 font-medium">Real-Time Radar</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Smart Deal Scanner
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Find genuinely discounted deals by budget, past price trends, and zero artificial markups.
              </p>
            </div>
          </div>

          <Link
            href="/price-drops"
            className="h-11 px-6 rounded-xl bg-[#5855E5] hover:bg-[#4744D4] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition-all shrink-0 active:scale-98"
          >
            <span>Scan All Deals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 2. BuyHatke-Style Trust Verification Features Strip */}
        <div className="hidden lg:flex items-center justify-between gap-2 py-4 px-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 mb-10 shadow-2xs">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008357]">
            <CheckCircle2 className="w-4 h-4 text-[#008357]" />
            Spot price hikes before sales
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008357]">
            <CheckCircle2 className="w-4 h-4 text-[#008357]" />
            Check if the price is inflated
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008357]">
            <CheckCircle2 className="w-4 h-4 text-[#008357]" />
            See the real effective price
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008357]">
            <CheckCircle2 className="w-4 h-4 text-[#008357]" />
            Instant Verdict: Buy vs Skip
          </span>
        </div>

        {/* 3. Radial Steal Discount Cards (Min. 40%, 50%, 60%, 70%) */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900">
              Best Discounts &amp; Verified Steals
            </h3>
            <span className="text-xs font-semibold text-slate-500">Curated hourly</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            {DISCOUNT_STEAL_TIERS.map((tier) => (
              <Link
                key={tier.tier}
                href={tier.href}
                className={`bh-card-float group relative block min-h-[110px] sm:min-h-[125px] overflow-hidden rounded-2xl p-4 sm:p-5 border border-slate-200/70 shadow-xs transition-all ${tier.class}`}
              >
                <p className="text-slate-500 text-xs font-semibold">Min.</p>
                <p className="text-slate-900 text-2xl sm:text-3xl font-black leading-tight mt-0.5">
                  {tier.tier} <span className="text-sm sm:text-base font-bold">off</span>
                </p>
                <p className="text-[11px] text-slate-600 mt-1 font-medium">{tier.sub}</p>

                {/* Circular Arrow Button */}
                <div
                  className="absolute right-3.5 sm:right-4 bottom-3.5 sm:bottom-4 w-8 h-8 sm:w-9 sm:h-9 rounded-full text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform"
                  style={{ backgroundColor: tier.btnBg }}
                >
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 4. Live Unmissable Deals Grid with Buy Verdicts */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                Unmissable Price Drops
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Products reaching 90-day lowest record prices right now across stores.
              </p>
            </div>
            <Link
              href="/price-drops"
              className="text-xs font-bold text-[#5855E5] hover:text-[#4744D4] flex items-center gap-1 transition-colors"
            >
              <span>View All Deals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {deals.slice(0, 4).map((product) => {
              const savedAmount = Math.max(0, product.originalPrice - product.price);
              return (
                <div
                  key={product.id}
                  className="bh-card-float group bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between shadow-xs hover:border-[#5855E5]/40 transition-all"
                >
                  <div>
                    <div className="relative h-44 w-full bg-slate-50 rounded-xl p-3 flex items-center justify-center overflow-hidden mb-3">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />

                      {savedAmount > 0 && (
                        <div className="absolute top-2.5 left-2.5 bg-[#DF7149] text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-2xs">
                          ↓ ₹{savedAmount.toLocaleString('en-IN')} OFF
                        </div>
                      )}

                      <div className="absolute top-2.5 right-2.5 bg-white/95 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-200 shadow-2xs">
                        {product.retailer}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium mb-1">
                      <span>{product.category || 'Electronics'}</span>
                      <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                        <Clock className="w-3 h-3" />
                        Live Price
                      </span>
                    </div>

                    <h4 className="font-heading text-sm font-bold text-slate-900 group-hover:text-[#5855E5] transition-colors line-clamp-2 leading-snug mb-2.5">
                      {product.title}
                    </h4>

                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-xl font-black text-slate-900 tabular-nums">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-slate-400 line-through tabular-nums">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    href={`/product/${encodeURIComponent(product.id)}`}
                    className="w-full h-9 rounded-xl bg-[#EFEFFF] hover:bg-[#5855E5] text-[#312F80] hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span>Inspect Live Deal</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
export default SmartDealScanner;
