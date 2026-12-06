'use client';

import React from 'react';
import { Search, Layers, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Search or Paste URL',
    description: 'Type any product name or paste a direct URL from supported Indian e-commerce stores.',
    icon: <Search className="w-5 h-5" strokeWidth={1.75} />,
    tint: 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]',
  },
  {
    step: '02',
    title: 'Compare Live Stores',
    description: 'See real-time prices, MRP discounts, specs, and availability side by side across stores.',
    icon: <Layers className="w-5 h-5" strokeWidth={1.75} />,
    tint: 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]',
  },
  {
    step: '03',
    title: 'Checkout Directly',
    description: 'Click through to the lowest-priced official retailer page with zero middleman markup.',
    icon: <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />,
    tint: 'bg-[var(--color-success-soft)] text-[var(--color-success)]',
  },
];

export function HowItWorks() {
  return (
    <section className="section-pad border-t border-[var(--border-subtle)]">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            SIMPLE 3-STEP WORKFLOW
          </span>
          <h2 className="type-h2 text-[var(--text-primary)] mt-1">
            How ShopIQ Works
          </h2>
          <p className="prose-copy text-base text-[var(--text-secondary)] mx-auto mt-3">
            No endless tab switching or fake price tags. Compare real store listings in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="shopiq-card shopiq-card-hover p-8 flex flex-col items-start relative group"
            >
              <div className="text-3xl font-extrabold font-heading text-[var(--color-primary)] opacity-35 group-hover:opacity-80 transition-opacity mb-4 tabular-nums">
                {s.step}
              </div>

              <div
                className={`w-12 h-12 rounded-xl border border-[var(--border-subtle)] flex items-center justify-center mb-5 ${s.tint}`}
              >
                {s.icon}
              </div>

              <h3 className="type-h3 text-[var(--text-primary)] mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
