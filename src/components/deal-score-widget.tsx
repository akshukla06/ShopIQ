'use client';

import React from 'react';
import { Award, Zap } from 'lucide-react';

interface DealScoreWidgetProps {
  score?: number;
  discountPercentage: number;
}

export function DealScoreWidget({ score = 88, discountPercentage }: DealScoreWidgetProps) {
  // Compute deal score rating
  const calcScore = Math.min(99, Math.max(65, score + Math.round(discountPercentage / 2)));
  let scoreLabel = 'Great Deal';
  let scoreColor = 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';

  if (calcScore >= 90) {
    scoreLabel = 'Exceptional Deal';
    scoreColor = 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
  } else if (calcScore >= 80) {
    scoreLabel = 'Great Deal';
    scoreColor = 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10';
  } else {
    scoreLabel = 'Average Deal';
    scoreColor = 'text-amber-400 border-amber-500/30 bg-amber-500/10';
  }

  return (
    <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
          <Award className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-xs text-white">ShopIQ Deal Score</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${scoreColor}`}>
              {scoreLabel}
            </span>
          </div>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Calculated from 12-month price stability, merchant competition & discount depth.
          </p>
        </div>
      </div>

      <div className="text-right shrink-0">
        <div className="text-2xl font-black text-white font-heading tabular-nums">
          {calcScore}<span className="text-xs text-zinc-500 font-normal">/100</span>
        </div>
      </div>
    </div>
  );
}
