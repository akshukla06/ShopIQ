'use client';

import React from 'react';

interface SpeedometerGaugeProps {
  score?: number;
  verdict?: string;
  subtext?: string;
}

export const SpeedometerGauge: React.FC<SpeedometerGaugeProps> = ({
  score = 85,
  verdict = 'Go Ahead & Buy now',
  subtext = 'Optimal price point',
}) => {
  const clamped = Math.max(0, Math.min(100, score));
  const angle = (clamped / 100) * 180 - 90;

  return (
    <div className="flex flex-col items-center justify-center px-4 py-3 space-y-3">
      <div className="w-56 flex flex-col items-center">
        <div className="w-52 h-[112px] flex items-center justify-center">
          <svg viewBox="0 0 200 112" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--color-error)" />
                <stop offset="40%" stopColor="var(--color-warning)" />
                <stop offset="100%" stopColor="var(--color-success)" />
              </linearGradient>
            </defs>

            <path
              d="M 20 96 A 80 80 0 0 1 180 96"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="14"
              strokeLinecap="round"
            />

            <path
              d="M 20 96 A 80 80 0 0 1 180 96"
              fill="none"
              stroke="url(#gaugeGradient)"
              strokeWidth="14"
              strokeLinecap="round"
            />

            <circle cx="100" cy="96" r="8" fill="var(--color-accent)" stroke="var(--color-primary)" strokeWidth="2.5" />

            <g transform={`rotate(${angle} 100 96)`} className="transition-transform duration-500 ease-out">
              <line x1="100" y1="96" x2="35" y2="96" stroke="var(--color-accent)" strokeWidth="4" strokeLinecap="round" />
              <circle cx="35" cy="96" r="3.5" fill="var(--color-primary)" />
            </g>
          </svg>
        </div>

        <div className="mt-1.5 w-full flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)] px-1">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-error)] inline-block shrink-0" />
            <span>Wait</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-success)] inline-block shrink-0" />
            <span>Buy Now</span>
          </span>
        </div>
      </div>

      <div className="text-center space-y-1 pt-1">
        <h4 className="text-base font-bold text-[var(--color-success)]">{verdict}</h4>
        <p className="text-xs text-[var(--text-secondary)] font-medium prose-copy">{subtext}</p>
      </div>
    </div>
  );
};
