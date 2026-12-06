'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { SectionHeading } from '@/components/shop/SectionHeading';

const TESTIMONIALS = [
  {
    name: 'Rohan Kulkarni',
    location: 'Bengaluru',
    saved: 'Saved ₹6,500 on iPhone 15',
    quote:
      'Croma had an instant card cut beating both Amazon and Flipkart before I checked out. Paid for my AirPods case right there.',
    rating: 5,
  },
  {
    name: 'Ananya Sharma',
    location: 'Mumbai',
    saved: 'Saved ₹4,200 on Sony XM5',
    quote:
      'Dropped the store URL into the scanner and saw Headphone Zone and Reliance Digital prices lined up in two seconds.',
    rating: 5,
  },
  {
    name: 'Vikram Nair',
    location: 'Delhi NCR',
    saved: 'Saved ₹11,000 on MacBook Air',
    quote:
      'No inflated fake MRPs. Every store link opened the exact checkout number I saw on ShopIQ.',
    rating: 5,
  },
];

export function ReviewsSection() {
  return (
    <section className="section-pad bg-[var(--bg-canvas)]">
      <div className="container-main">
        <SectionHeading
          number="06"
          eyebrow="VERIFIED RECEIPTS"
          title="Real Shopper Savings"
          subtitle="What Indian buyers actually saved by checking all stores before checkout."
          actionHref="/transparency"
          actionLabel="How prices work"
        />

        {/* Rule-Divided Editorial Quote Strip (Zero identical boxed cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[var(--border-subtle)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.name}
              className="py-6 md:py-8 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge badge-success">{item.saved}</span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[var(--color-warning)] text-[var(--color-warning)]"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                </div>

                <p className="font-heading text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-snug">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="flex items-center justify-between text-xs text-[var(--text-muted)] pt-3 border-t border-[var(--border-subtle)]/60">
                <span className="font-bold text-[var(--text-primary)]">{item.name}</span>
                <span>{item.location}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
