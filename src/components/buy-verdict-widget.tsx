'use client';

import React from 'react';
import { TrendingDown, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';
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
  let badgeBg = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
  let gaugePct = 85;

  if (dealQuality === 'EXCELLENT' || currentLowest <= lowest90Days) {
    badgeLabel = 'BUY NOW — ALL TIME LOW';
    badgeBg = 'bg-emerald-500 text-white';
    gaugePct = 95;
  } else if (dealQuality === 'GOOD') {
    badgeLabel = 'BUY NOW';
    badgeBg = 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400';
    gaugePct = 80;
  } else if (dealQuality === 'ABOVE_AVG') {
    badgeLabel = 'WAIT FOR DROP';
    badgeBg = 'bg-amber-500/20 border-amber-500/30 text-amber-400';
    gaugePct = 45;
  } else if (dealQuality === 'NORMAL') {
    badgeLabel = 'FAIR PRICE';
    badgeBg = 'bg-indigo-500/20 border-indigo-500/30 text-indigo-400';
    gaugePct = 65;
  }

  const pctDiffFromAvg = Math.round(((average90Days - currentLowest) / average90Days) * 100);

  return (
    <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          <h3 className="font-extrabold text-sm text-white font-heading">ShopIQ Decision Engine: Should You Buy Now?</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${badgeBg}`}>
          {badgeLabel}
        </span>
      </div>

      {/* Visual Recommendation Meter */}
      <div className="space-y-1.5 pt-1">
        <div className="flex justify-between text-xs text-zinc-400">
          <span>Price Confidence Score</span>
          <span className="font-bold text-white tabular-nums">{gaugePct}/100</span>
        </div>
        <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              gaugePct > 75 ? 'bg-emerald-500' : gaugePct > 50 ? 'bg-indigo-500' : 'bg-amber-500'
            }`}
            style={{ width: `${gaugePct}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-zinc-300 leading-relaxed pt-1">
        {verdictReason || `Current price of ₹${currentLowest.toLocaleString('en-IN')} is ${Math.abs(pctDiffFromAvg)}% ${pctDiffFromAvg >= 0 ? 'below' : 'above'} the 90-day historical average of ₹${average90Days.toLocaleString('en-IN')}.`}
      </p>

      {/* Historical Position Summary */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-800/80 text-center">
        <div className="p-2 rounded-xl bg-zinc-950/60">
          <span className="text-[10px] text-zinc-500 uppercase font-semibold block">90D Low</span>
          <span className="text-xs font-bold text-emerald-400 tabular-nums">₹{lowest90Days.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-2 rounded-xl bg-zinc-950/60">
          <span className="text-[10px] text-zinc-500 uppercase font-semibold block">90D Avg</span>
          <span className="text-xs font-bold text-zinc-300 tabular-nums">₹{average90Days.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-2 rounded-xl bg-zinc-950/60">
          <span className="text-[10px] text-zinc-500 uppercase font-semibold block">All-Time Low</span>
          <span className="text-xs font-bold text-indigo-400 tabular-nums">₹{allTimeLow.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
}
