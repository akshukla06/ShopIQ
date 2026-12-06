'use client';

import React from 'react';
import { DealQuality } from '@/lib/types';
import { Sparkles, CheckCircle2, TrendingDown, AlertCircle, Info } from 'lucide-react';

interface DealAnalyzerCardProps {
  dealQuality: DealQuality;
  reasoning: string;
  currentPrice: number;
  avg90d: number;
  lowest90d: number;
  highest90d: number;
}

export const DealAnalyzerCard: React.FC<DealAnalyzerCardProps> = ({
  dealQuality,
  reasoning,
  currentPrice,
  avg90d,
  lowest90d,
}) => {
  let badgeClass = 'badge-accent';
  let title = 'Normal Price';
  let Icon = Info;

  if (dealQuality === 'EXCELLENT') {
    badgeClass = 'badge-success';
    title = 'Excellent Deal (Price Drop)';
    Icon = TrendingDown;
  } else if (dealQuality === 'GOOD') {
    badgeClass = 'badge-success';
    title = 'Good Time to Buy';
    Icon = CheckCircle2;
  } else if (dealQuality === 'ABOVE_AVG') {
    badgeClass = 'badge-warning';
    title = 'Above 90-Day Average';
    Icon = AlertCircle;
  }

  const dropVsAvg = avg90d > 0 ? (((avg90d - currentPrice) / avg90d) * 100).toFixed(1) : '0';
  const isBelowAvg = currentPrice < avg90d;

  return (
    <div className="shopiq-card p-5 transition-all relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--color-primary)]">
            <Sparkles className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-[var(--text-primary)] tracking-tight flex items-center gap-1.5">
              <span>AI Deal Analyzer Verdict</span>
            </h4>
            <span className={`badge ${badgeClass} mt-1 inline-flex items-center gap-1`}>
              <Icon className="w-3 h-3" strokeWidth={1.75} />
              <span>{title}</span>
            </span>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs font-semibold text-[var(--text-muted)] block">Vs 90-Day Avg</span>
          <span className={`text-sm font-bold tabular-nums ${isBelowAvg ? 'text-[var(--color-success)]' : 'text-[var(--color-warning)]'}`}>
            {isBelowAvg ? `-${dropVsAvg}% lower` : `+${Math.abs(parseFloat(dropVsAvg))}% higher`}
          </span>
        </div>
      </div>

      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
        {reasoning}
      </p>

      {/* Mini 3-point stats line */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border-subtle)] text-xs">
        <div>
          <span className="block text-[11px] text-[var(--text-muted)] font-semibold uppercase">Today&apos;s Price</span>
          <span className="font-bold text-[var(--text-primary)] tabular-nums">₹{currentPrice.toLocaleString('en-IN')}</span>
        </div>
        <div>
          <span className="block text-[11px] text-[var(--text-muted)] font-semibold uppercase">90-Day Avg</span>
          <span className="font-bold text-[var(--text-primary)] tabular-nums">₹{avg90d.toLocaleString('en-IN')}</span>
        </div>
        <div>
          <span className="block text-[11px] text-[var(--text-muted)] font-semibold uppercase">90-Day Low</span>
          <span className="font-bold text-[var(--color-success)] tabular-nums">₹{lowest90d.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
};
