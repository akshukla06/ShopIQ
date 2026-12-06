'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium mb-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1 hover:text-[var(--color-primary)] transition-colors py-1"
      >
        <Home className="w-3.5 h-3.5" strokeWidth={1.75} />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={`${item.label}-${idx}`}>
          <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" strokeWidth={1.75} />
          {item.href ? (
            <Link href={item.href} className="hover:text-[var(--color-primary)] transition-colors truncate max-w-[180px] py-1">
              {item.label}
            </Link>
          ) : (
            <span className="text-[var(--text-primary)] font-semibold truncate max-w-[240px]">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
