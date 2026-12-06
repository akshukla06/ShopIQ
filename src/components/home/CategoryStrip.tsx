'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '@/data/homeData';
import { SectionHeading } from '@/components/shop/SectionHeading';

const CATEGORY_IMAGES: Record<string, string> = {
  mobiles: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=80',
  laptops: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=80',
  tvs: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&auto=format&fit=crop&q=80',
  audio: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&auto=format&fit=crop&q=80',
  gaming: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&auto=format&fit=crop&q=80',
  cameras: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&auto=format&fit=crop&q=80',
  appliances: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&auto=format&fit=crop&q=80',
  fashion: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=80',
};

export function CategoryStrip() {
  return (
    <section className="section-pad border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="container-main">
        <SectionHeading
          number="01"
          eyebrow="DEPARTMENTS"
          title="Shop by Category"
          subtitle="Jump straight into live multi-store prices across India's most shopped departments."
          actionHref="/search"
          actionLabel="View full catalog"
        />

        {/* Flush Architectural Hairline Studio Grid (Zero SaaS shadow cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border-t border-l border-[var(--border-subtle)]">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="group border-r border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] p-3.5 flex flex-col justify-between transition-colors duration-150"
            >
              <div className="relative w-full aspect-square rounded-[var(--radius-frame)] overflow-hidden bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] mb-3">
                <Image
                  src={CATEGORY_IMAGES[cat.id] || CATEGORY_IMAGES.mobiles}
                  alt={cat.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 140px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-end justify-between gap-1">
                <div className="min-w-0">
                  <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--color-primary)] transition-colors block truncate">
                    {cat.name}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)] block truncate">
                    {cat.itemCount}
                  </span>
                </div>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--color-primary)] shrink-0 transition-colors"
                  strokeWidth={1.5}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
