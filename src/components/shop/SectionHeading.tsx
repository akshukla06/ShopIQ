'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  number?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionHref?: string;
  actionLabel?: string;
  rightSlot?: React.ReactNode;
  inverted?: boolean;
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  subtitle,
  actionHref,
  actionLabel = 'Browse all',
  rightSlot,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-4 pb-5 mb-7 border-b ${
        inverted ? 'border-white/20' : 'border-[var(--border-subtle)]'
      }`}
    >
      <div className="flex items-start gap-4">
        {number && (
          <span
            className={`editorial-numeral text-3xl sm:text-4xl pt-0.5 select-none ${
              inverted ? 'text-[#F4C8EE]/45' : 'text-[var(--brand-plum)]/25'
            }`}
          >
            {number}
          </span>
        )}
        <div className="space-y-1">
          {eyebrow && (
            <span
              className={`text-[11px] font-bold uppercase tracking-[0.14em] block ${
                inverted ? 'text-[#F4C8EE]' : 'text-[var(--color-primary)]'
              }`}
            >
              {eyebrow}
            </span>
          )}
          <h2
            className={`type-h2 ${
              inverted ? 'text-white' : 'text-[var(--text-primary)]'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`prose-copy text-sm ${
                inverted ? 'text-white/80' : 'text-[var(--text-muted)]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {(actionHref || rightSlot) && (
        <div className="flex items-center gap-4 shrink-0">
          {rightSlot}
          {actionHref && (
            <Link
              href={actionHref}
              className={`link-underline text-sm font-semibold py-2 ${
                inverted
                  ? 'text-white hover:text-[#F4C8EE]'
                  : 'text-[var(--brand-plum)] hover:text-[var(--color-primary)]'
              }`}
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
