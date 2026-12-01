'use client';

import React from 'react';

interface SpeedometerGaugeProps {
  score?: number; // 0 to 100
  verdict?: string;
  subtext?: string;
}

export const SpeedometerGauge: React.FC<SpeedometerGaugeProps> = ({
  score = 85,
  verdict = 'Go Ahead & Buy now',
  subtext = 'Optimal price point',
}) => {
  // Angle for semi-circle: 0 = -90deg, 100 = +90deg
  const angle = (score / 100) * 180 - 90;

  return (
    <div className="flex flex-col items-center justify-center p-4 space-y-3">
      {/* Semi-Circle SVG Gauge */}
      <div className="relative w-48 h-28 flex items-center justify-center">
        <svg viewBox="0 0 200 110" className="w-full h-full overflow-visible">
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="35%" stopColor="#F59E0B" />
              <stop offset="70%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>

          {/* Background Arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#1E293B"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Colored Gradient Arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Pivot Circle */}
          <circle cx="100" cy="100" r="8" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />

          {/* Needle Pointer */}
          <g transform={`rotate(${angle} 100 100)`} className="transition-transform duration-1000 ease-out">
            <line x1="100" y1="100" x2="35" y2="100" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
            <circle cx="35" cy="100" r="3" fill="#38BDF8" />
          </g>
        </svg>

        {/* Labels under arc */}
        <div className="absolute bottom-0 w-full flex justify-between text-[10px] font-bold text-slate-400 px-1">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span> Bad Time</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Good Time</span>
        </div>
      </div>

      {/* Verdict Message */}
      <div className="text-center space-y-0.5 pt-1">
        <h4 className="text-base font-black text-emerald-400">{verdict}</h4>
        <p className="text-xs text-slate-400 font-medium">{subtext}</p>
      </div>
    </div>
  );
};
