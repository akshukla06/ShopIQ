'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { ProductCard } from '@/components/product-card';
import { SectionHeading } from '@/components/shop/SectionHeading';

interface SmartDealScannerProps {
  deals?: NormalizedProduct[];
}

const DISCOUNT_STEAL_TIERS = [
  { tier: '10%+', label: 'Verified Drops', sub: 'Phones & Gadgets', href: '/price-drops' },
  { tier: '25%+', label: 'Smart Cuts', sub: 'Audio & Wearables', href: '/price-drops' },
  { tier: '40%+', label: 'Flash markdowns', sub: 'Accessories & Gear', href: '/price-drops' },
  { tier: '50%+', label: 'Clearance', sub: 'Fashion & Apparel', href: '/price-drops' },
];

export function SmartDealScanner({ deals = [] }: SmartDealScannerProps) {
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 22 * 60 + 18);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 4 * 3600 + 22 * 60 + 18));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const displayDeals = deals.slice(0, 8);

  return (
    <section className="section-pad band-plum border-b border-white/15">
      <div className="container-main space-y-8">
        <SectionHeading
          number="05"
          eyebrow="LIVE PRICE DROPS"
          title="Today's Verified Deals"
          subtitle="Real MRP markdowns verified directly against retailer feeds."
          actionHref="/price-drops"
          actionLabel="Shop all drops"
          inverted
          rightSlot={
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 text-[#F4C8EE] text-xs font-bold tabular-nums">
              <Clock className="w-4 h-4" strokeWidth={1.5} />
              <span>Ends in {hours}:{mins}:{secs}</span>
            </div>
          }
        />

        {/* Hairline-Divided Discount Tier Strip on Contrast Surface */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-white/20">
          {DISCOUNT_STEAL_TIERS.map((tier) => (
            <Link
              key={tier.tier}
              href={tier.href}
              className="group border-r border-b border-white/20 p-5 hover:bg-white/8 transition-colors flex flex-col justify-between gap-2"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#F4C8EE]">
                {tier.label}
              </span>
              <div className="editorial-numeral text-3xl sm:text-4xl text-white">
                {tier.tier} <span className="text-sm font-semibold text-white/70">off</span>
              </div>
              <div className="flex items-center justify-between text-xs text-white/75 pt-1">
                <span className="truncate">{tier.sub}</span>
                <ArrowRight
                  className="w-4 h-4 text-[#F4C8EE] group-hover:translate-x-1 transition-transform shrink-0"
                  strokeWidth={1.5}
                />
              </div>
            </Link>
          ))}
        </div>

        {/* High-Contrast Deal Grid */}
        {displayDeals.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {displayDeals.map((deal) => (
              <ProductCard
                key={deal.id}
                product={deal}
                viewMode="grid"
                badgeLabel={deal.discount > 0 ? `-${deal.discount}%` : 'Live Drop'}
                badgeTone="success"
                inverted
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
