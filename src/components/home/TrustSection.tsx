'use client';

import React from 'react';
import { Truck, ShieldCheck, RotateCcw, Headphones } from 'lucide-react';

const TRUST_POINTS = [
  {
    num: '01',
    icon: <Truck className="w-5 h-5 text-[var(--color-primary)]" strokeWidth={1.5} />,
    title: 'Free Shipping Check',
    desc: 'Every store offer shows exact delivery eligibility before you click through.',
  },
  {
    num: '02',
    icon: <ShieldCheck className="w-5 h-5 text-[var(--color-success)]" strokeWidth={1.5} />,
    title: 'Official Store Checkout',
    desc: 'Pay directly on Amazon, Flipkart, Croma, or brand sites — zero third-party middleman.',
  },
  {
    num: '03',
    icon: <RotateCcw className="w-5 h-5 text-[var(--brand-plum)]" strokeWidth={1.5} />,
    title: 'Standard Brand Warranty',
    desc: 'Genuine GST invoices and standard 7–30 day store return windows intact.',
  },
  {
    num: '04',
    icon: <Headphones className="w-5 h-5 text-[var(--color-primary)]" strokeWidth={1.5} />,
    title: 'Unbiased Price Guidance',
    desc: 'Sorting always puts the lowest verified price first — never paid placement.',
  },
];

export function TrustSection() {
  return (
    <section className="band-stone border-b border-[var(--border-subtle)]">
      <div className="container-main">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
          {TRUST_POINTS.map((item) => (
            <div key={item.num} className="p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="editorial-numeral text-2xl text-[var(--brand-plum)]/30">
                  {item.num}
                </span>
                {item.icon}
              </div>
              <div className="space-y-1.5">
                <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
