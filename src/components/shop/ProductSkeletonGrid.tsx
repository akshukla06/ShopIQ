'use client';

import React from 'react';

export function ProductSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[var(--radius-frame)] p-3 sm:p-4 space-y-3 animate-pulse"
        >
          <div className="aspect-[4/5] w-full rounded-[var(--radius-frame)] bg-[var(--bg-elevated)]" />
          <div className="space-y-2 pt-1">
            <div className="h-3 w-1/3 rounded bg-[var(--bg-elevated)]" />
            <div className="h-4 w-full rounded bg-[var(--bg-elevated)]" />
            <div className="h-4 w-3/4 rounded bg-[var(--bg-elevated)]" />
          </div>
          <div className="pt-2 flex items-center justify-between">
            <div className="h-5 w-20 rounded bg-[var(--bg-elevated)]" />
            <div className="h-4 w-12 rounded bg-[var(--bg-elevated)]" />
          </div>
          <div className="h-10 w-full rounded-full bg-[var(--bg-elevated)]" />
        </div>
      ))}
    </div>
  );
}
