'use client';

import React from 'react';
import Link from 'next/link';
import { Flame } from 'lucide-react';
import { POPULAR_SEARCHES } from '@/data/homeData';

export function PopularSearches() {
  return (
    <section className="py-6">
      <div className="container-main">
        <div className="shopiq-card flex flex-col sm:flex-row sm:items-center gap-4 p-5">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
              <Flame className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Trending Searches
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {POPULAR_SEARCHES.map((item) => (
              <Link
                key={item.query}
                href={`/search?q=${encodeURIComponent(item.query)}`}
                className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <span>{item.query}</span>
                {item.badge && (
                  <span className="badge badge-accent text-[10px] py-0.5 px-2">{item.badge}</span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
