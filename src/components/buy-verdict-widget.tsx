'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { DealQuality } from '@/lib/types';

interface BuyVerdictWidgetProps {
  dealQuality: DealQuality;
  currentLowest: number;
  average90Days: number;
  lowest90Days: number;
  allTimeLow: number;
  verdictReason: string;
}

export function BuyVerdictWidget({
  dealQuality,
  currentLowest,
  average90Days,
  lowest90Days,
  allTimeLow,
  verdictReason,
}: BuyVerdictWidgetProps) {
  let badgeLabel = 'GOOD DEAL';
  let badgeClass = 'badge-success';
  let gaugePct = 85;

  if (dealQuality === 'EXCELLENT' || currentLowest <= lowest90Days) {
    badgeLabel = 'BUY NOW — ALL TIME LOW';
    badgeClass = 'badge-success';
    gaugePct = 95;
  } else if (dealQuality === 'GOOD') {
    badgeLabel = 'BUY NOW';
    badgeClass = 'badge-success';
    gaugePct = 80;
  } else if (dealQuality === 'ABOVE_AVG') {
    badgeLabel = 'WAIT FOR DROP';
    badgeClass = 'badge-warning';
    gaugePct = 45;
  } else if (dealQuality === 'NORMAL') {
    badgeLabel = 'FAIR PRICE';
    badgeClass = 'badge-accent';
    gaugePct = 65;
  }

  const pctDiffFromAvg = average90Days > 0 ? Math.round(((average90Days - currentLowest) / average90Days) * 100) : 0;

  return (
    <div className="shopiq-card p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[var(--color-primary)]" strokeWidth={1.75} />
          <h3 className="font-bold text-sm text-[var(--text-primary)] font-heading">
            ShopIQ Decision Engine: Should You Buy Now?
          </h3>
        </div>
        <span className={`badge ${badgeClass}`}>
          {badgeLabel}
        </span>
      </div>

      {/* Visual Recommendation Meter */}
      <div className="space-y-1.5 pt-1">
        <div className="flex justify-between text-xs text-[var(--text-muted)]">
          <span>Price Confidence Score</span>
          <span className="font-bold text-[var(--text-primary)] tabular-nums">{gaugePct}/100</span>
        </div>
        <div className="w-full h-2 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
          <div
            className="h-full transition-all duration-500 rounded-full"
            style={{
              width: `${gaugePct}%`,
              backgroundColor:
                gaugePct > 75
                  ? 'var(--color-success)'
                  : gaugePct > 50
                  ? 'var(--color-primary)'
                  : 'var(--color-warning)',
            }}
          />
        </div>
      </div>

      <p className="text-xs text-[var(--text-secondary)] leading-relaxed pt-1">
        {verdictReason || `Current price of ₹${currentLowest.toLocaleString('en-IN')} is ${Math.abs(pctDiffFromAvg)}% ${pctDiffFromAvg >= 0 ? 'below' : 'above'} the 90-day historical average of ₹${average90Days.toLocaleString('en-IN')}.`}
      </p>

      {/* Historical Position Summary */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border-subtle)] text-center">
        <div className="p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <span className="text-[11px] text-[var(--text-muted)] uppercase font-semibold block">90D Low</span>
          <span className="text-xs font-bold text-[var(--color-success)] tabular-nums">₹{lowest90Days.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <span className="text-[11px] text-[var(--text-muted)] uppercase font-semibold block">90D Avg</span>
          <span className="text-xs font-bold text-[var(--text-primary)] tabular-nums">₹{average90Days.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <span className="text-[11px] text-[var(--text-muted)] uppercase font-semibold block">All-Time Low</span>
          <span className="text-xs font-bold text-[var(--color-primary)] tabular-nums">₹{allTimeLow.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
}
