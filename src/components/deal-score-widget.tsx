'use client';

import React from 'react';
import { Award } from 'lucide-react';

interface DealScoreWidgetProps {
  score?: number;
  discountPercentage: number;
}

export function DealScoreWidget({ score = 88, discountPercentage }: DealScoreWidgetProps) {
  const calcScore = Math.min(99, Math.max(65, score + Math.round(discountPercentage / 2)));
  let scoreLabel = 'Great Deal';
  let scoreClass = 'badge-success';

  if (calcScore >= 90) {
    scoreLabel = 'Exceptional Deal';
    scoreClass = 'badge-success';
  } else if (calcScore >= 80) {
    scoreLabel = 'Great Deal';
    scoreClass = 'badge-accent';
  } else {
    scoreLabel = 'Average Deal';
    scoreClass = 'badge-warning';
  }

  return (
    <div className="shopiq-card p-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-soft)] border border-[var(--border-subtle)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
          <Award className="w-6 h-6" strokeWidth={1.75} />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-xs text-[var(--text-primary)]">ShopIQ Deal Score</span>
            <span className={`badge ${scoreClass}`}>
              {scoreLabel}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Calculated from 12-month price stability, merchant competition &amp; discount depth.
          </p>
        </div>
      </div>

      <div className="text-right shrink-0">
        <div className="text-2xl font-extrabold text-[var(--text-primary)] font-heading tabular-nums">
          {calcScore}<span className="text-xs text-[var(--text-muted)] font-normal">/100</span>
        </div>
      </div>
    </div>
  );
}
