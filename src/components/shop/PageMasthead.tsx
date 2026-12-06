'use client';

import React from 'react';

interface PageMastheadProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
}

export function PageMasthead({
  index,
  eyebrow,
  title,
  description,
  rightSlot,
}: PageMastheadProps) {
  return (
    <div className="border-b border-[var(--border-subtle)] pb-6 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="flex items-start gap-4 max-w-3xl">
        {index && (
          <span className="editorial-numeral text-4xl sm:text-5xl text-[var(--brand-plum)]/20 pt-0.5 select-none hidden sm:inline-block">
            {index}
          </span>
        )}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-primary)] block">
            {eyebrow}
          </span>
          <h1 className="type-h1 text-[var(--text-primary)]">{title}</h1>
          {description && (
            <p className="prose-copy text-sm sm:text-base text-[var(--text-secondary)]">
              {description}
            </p>
          )}
        </div>
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
