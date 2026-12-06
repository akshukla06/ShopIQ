'use client';

import React, { useState, useEffect } from 'react';
import { ShopIQLogo } from '@/components/brand/ShopIQLogo';

interface IntroAnimationProps {
  onAnimationComplete?: () => void;
}

export function IntroAnimation({ onAnimationComplete }: IntroAnimationProps) {
  const [stage, setStage] = useState<'reveal' | 'fade-out' | 'done'>('done');

  useEffect(() => {
    const seen = typeof window !== 'undefined' && sessionStorage.getItem('shopiq-intro-seen');
    if (seen) {
      setStage('done');
      return;
    }

    setStage('reveal');
    sessionStorage.setItem('shopiq-intro-seen', '1');

    const t1 = setTimeout(() => setStage('fade-out'), 750);
    const t2 = setTimeout(() => {
      setStage('done');
      onAnimationComplete?.();
    }, 1050);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onAnimationComplete]);

  if (stage === 'done') return null;

  return (
    <div
      aria-label="ShopIQ Welcome"
      onClick={() => setStage('done')}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg-canvas)] hero-ambient transition-opacity duration-300 cursor-pointer ${
        stage === 'fade-out' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-3">
        <ShopIQLogo size="lg" />
      </div>
    </div>
  );
}

export default IntroAnimation;
