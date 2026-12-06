'use client';

import React from 'react';
import Link from 'next/link';
import { Smartphone, Laptop, Headphones, Watch, Shirt, ArrowRight } from 'lucide-react';

const VERTICALS = [
  {
    id: 'mobiles',
    title: 'Smartphones',
    subtitle: 'Amazon, Flipkart, Croma & Reliance',
    href: '/category/mobiles',
    badge: 'Live Sync',
    icon: Smartphone,
  },
  {
    id: 'laptops',
    title: 'Laptops & PCs',
    subtitle: 'MacBooks, Ultrabooks & Gaming',
    href: '/category/laptops',
    badge: 'Compare Specs',
    icon: Laptop,
  },
  {
    id: 'audio',
    title: 'Audio & TWS',
    subtitle: 'Headphone Zone, boAt & Boult',
    href: '/category/audio',
    badge: 'Audiophile',
    icon: Headphones,
  },
  {
    id: 'wearables',
    title: 'Smartwatches',
    subtitle: 'Noise, Fire-Boltt & Poorvika',
    href: '/category/wearables',
    badge: 'Top Deals',
    icon: Watch,
  },
  {
    id: 'fashion',
    title: 'Fashion & Sneakers',
    subtitle: 'Myntra, AJIO, Snitch & Campus',
    href: '/category/fashion',
    badge: 'Up to 70% Off',
    icon: Shirt,
  },
];

export function CompareHub() {
  return (
    <section className="section-pad bg-[var(--bg-surface)]/40 border-b border-[var(--border-subtle)]">
      <div className="container-main">
        <div className="shopiq-card flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 px-6 py-4 bg-[var(--bg-surface)]">
          <p className="text-sm font-medium text-[var(--text-secondary)] prose-copy">
            Explore live product verticals synced directly from 17 Indian e-commerce stores.
          </p>
          <Link
            href="/compare"
            className="text-sm font-semibold text-[var(--color-primary)] hover:underline whitespace-nowrap inline-flex items-center gap-1.5 min-h-[44px]"
          >
            <span>Compare Matrix</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {VERTICALS.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="shopiq-card shopiq-card-hover group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                      <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="badge bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)] text-[11px]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-semibold text-[var(--color-primary)]">
                  <span>Browse Live</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" strokeWidth={1.75} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
