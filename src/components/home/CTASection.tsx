'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTASection() {
  return (
    <section className="section-pad border-t border-[var(--border-subtle)]">
      <div className="container-main">
        <div className="shopiq-card hero-ambient p-8 sm:p-14 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="badge badge-accent mx-auto">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span className="uppercase tracking-wider">SHOP WITH CONFIDENCE</span>
            </div>

            <h2 className="type-h2 text-[var(--text-primary)]">
              Your next purchase deserves a smarter comparison.
            </h2>

            <p className="prose-copy text-base text-[var(--text-secondary)] mx-auto">
              Search once. Compare live prices across 13 Indian retailers. Buy at the true lowest price.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/search"
                className="w-full sm:w-auto btn-primary text-base px-8"
              >
                <span>Start Comparing Live</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
