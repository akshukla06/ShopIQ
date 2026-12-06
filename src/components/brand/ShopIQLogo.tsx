'use client';

import React from 'react';

interface ShopIQLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export function ShopIQLogo({
  size = 'md',
  showWordmark = true,
  className = '',
}: ShopIQLogoProps) {
  const uid = React.useId().replace(/:/g, '');
  const iconDim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-14 h-14' : 'w-10 h-10';
  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-[22px]';

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        viewBox="0 0 110 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`cartGrad-${uid}`} x1="8" y1="12" x2="100" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-plum, #3A1063)" />
            <stop offset="55%" stopColor="var(--brand-violet, #6E1D86)" />
            <stop offset="100%" stopColor="var(--brand-magenta, #C41C79)" />
          </linearGradient>
        </defs>

        {/* Speed lines on left of cart */}
        <path d="M4 34H25L20 40H9L4 34Z" fill={`url(#cartGrad-${uid})`} />
        <path d="M10 47H28L25 53H14L10 47Z" fill={`url(#cartGrad-${uid})`} />
        <path d="M17 60H32L30 65H20L17 60Z" fill={`url(#cartGrad-${uid})`} />

        {/* Cart handle & outer frame */}
        <path
          d="M12 16H27L37 64H88L98 28H79"
          stroke={`url(#cartGrad-${uid})`}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 72H88"
          stroke={`url(#cartGrad-${uid})`}
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Cart wheels */}
        <circle cx="43" cy="83" r="6" stroke={`url(#cartGrad-${uid})`} strokeWidth="4.5" fill="none" />
        <circle cx="80" cy="83" r="6" stroke={`url(#cartGrad-${uid})`} strokeWidth="4.5" fill="none" />

        {/* Lightbulb rays */}
        <path d="M62 6V14" stroke={`url(#cartGrad-${uid})`} strokeWidth="4" strokeLinecap="round" />
        <path d="M45 12L50 18" stroke={`url(#cartGrad-${uid})`} strokeWidth="4" strokeLinecap="round" />
        <path d="M79 12L74 18" stroke={`url(#cartGrad-${uid})`} strokeWidth="4" strokeLinecap="round" />
        <path d="M36 29H43" stroke={`url(#cartGrad-${uid})`} strokeWidth="4" strokeLinecap="round" />
        <path d="M81 29H88" stroke={`url(#cartGrad-${uid})`} strokeWidth="4" strokeLinecap="round" />
        <path d="M42 46L48 41" stroke={`url(#cartGrad-${uid})`} strokeWidth="4" strokeLinecap="round" />
        <path d="M82 46L76 41" stroke={`url(#cartGrad-${uid})`} strokeWidth="4" strokeLinecap="round" />

        {/* Lightbulb outline */}
        <path
          d="M62 19C52.6 19 46 25.6 46 33.8C46 39.4 49.4 43.9 52.8 47.2C54.3 48.7 55.2 50.5 55.4 52.5H68.6C68.8 50.5 69.7 48.7 71.2 47.2C74.6 43.9 78 39.4 78 33.8C78 25.6 71.4 19 62 19Z"
          stroke={`url(#cartGrad-${uid})`}
          strokeWidth="4.5"
          strokeLinejoin="round"
          fill="var(--bg-surface, #FFFFFF)"
        />
        <path d="M56 58H68" stroke={`url(#cartGrad-${uid})`} strokeWidth="4" strokeLinecap="round" />
        <path d="M58.5 63.5H65.5" stroke={`url(#cartGrad-${uid})`} strokeWidth="3.8" strokeLinecap="round" />

        {/* Lightning bolt inside bulb */}
        <path
          d="M64.5 24L55.5 36.5H61.5L59.5 46L69 33H62.8L64.5 24Z"
          fill={`url(#cartGrad-${uid})`}
        />
      </svg>

      {showWordmark && (
        <span className={`font-heading font-extrabold tracking-tight leading-none ${textSize}`}>
          <span className="text-[var(--brand-plum)]">Shop</span>
          <span className="text-[var(--brand-magenta)]">IQ</span>
        </span>
      )}
    </span>
  );
}
