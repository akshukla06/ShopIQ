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
  let badgeColor = 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800';
  let title = 'Normal Price';
  let Icon = Info;

  if (dealQuality === 'EXCELLENT') {
    badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
    title = '🔥 Excellent Deal (Price Drop)';
    Icon = TrendingDown;
  } else if (dealQuality === 'GOOD') {
    badgeColor = 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800';
    title = '✨ Good Time to Buy';
    Icon = CheckCircle2;
  } else if (dealQuality === 'ABOVE_AVG') {
    badgeColor = 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
    title = '⚠️ Above 90-Day Average';
    Icon = AlertCircle;
  }

  const dropVsAvg = avg90d > 0 ? (((avg90d - currentPrice) / avg90d) * 100).toFixed(1) : '0';
  const isBelowAvg = currentPrice < avg90d;

  return (
    <div className={`p-5 rounded-2xl border ${badgeColor} transition-all relative overflow-hidden shadow-xs`}>
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-white/80 dark:bg-zinc-900/80 shadow-xs">
            <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm tracking-tight flex items-center gap-1.5">
              <span>AI Deal Analyzer Verdict</span>
            </h4>
            <span className="text-xs font-bold uppercase tracking-wider">{title}</span>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs font-semibold text-zinc-500 block">Vs 90-Day Avg</span>
          <span className={`text-sm font-extrabold ${isBelowAvg ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'}`}>
            {isBelowAvg ? `-${dropVsAvg}% lower` : `+${Math.abs(parseFloat(dropVsAvg))}% higher`}
          </span>
        </div>
      </div>

      <p className="text-xs sm:text-sm font-medium leading-relaxed opacity-90 mb-4">
        {reasoning}
      </p>

      {/* Mini 3-point stats line */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-black/10 dark:border-white/10 text-xs">
        <div>
          <span className="block text-[10px] text-zinc-500 font-semibold uppercase">Today&apos;s Price</span>
          <span className="font-bold">₹{currentPrice.toLocaleString('en-IN')}</span>
        </div>
        <div>
          <span className="block text-[10px] text-zinc-500 font-semibold uppercase">90-Day Avg</span>
          <span className="font-bold">₹{avg90d.toLocaleString('en-IN')}</span>
        </div>
        <div>
          <span className="block text-[10px] text-zinc-500 font-semibold uppercase">90-Day Low</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">₹{lowest90d.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
};
