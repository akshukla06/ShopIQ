'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { ProductCard } from '@/components/product-card';
import { SectionHeading } from './SectionHeading';

interface ProductCarouselProps {
  number?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  products: NormalizedProduct[];
  actionHref?: string;
  actionLabel?: string;
  badgeLabel?: string;
  badgeTone?: 'primary' | 'accent' | 'success' | 'warning';
}

export function ProductCarousel({
  number,
  eyebrow,
  title,
  subtitle,
  products,
  actionHref,
  actionLabel = 'Browse all',
  badgeLabel,
  badgeTone = 'accent',
}: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!products || products.length === 0) return null;

  const scrollByAmount = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -width : width,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      <SectionHeading
        number={number}
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        actionHref={actionHref}
        actionLabel={actionLabel}
        rightSlot={
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label={`Scroll ${title} left`}
              className="w-10 h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label={`Scroll ${title} right`}
              className="w-10 h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        }
      />

      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[47%] sm:w-[31%] lg:w-[23.5%] shrink-0 snap-start"
          >
            <ProductCard
              product={product}
              viewMode="grid"
              badgeLabel={badgeLabel}
              badgeTone={badgeTone}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
