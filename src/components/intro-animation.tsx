'use client';

import React, { useState, useEffect } from 'react';

interface IntroAnimationProps {
  onAnimationComplete?: () => void;
}

export function IntroAnimation({ onAnimationComplete }: IntroAnimationProps) {
  // stages: 'cart-slide' | 'zoom-in' | 'reveal' | 'fade-out' | 'done'
  const [stage, setStage] = useState<'cart-slide' | 'zoom-in' | 'reveal' | 'fade-out' | 'done'>('cart-slide');

  useEffect(() => {
    // Stage 1 -> 2: Zoom in after cart slide
    const timer1 = setTimeout(() => {
      setStage('zoom-in');
    }, 1100);

    // Stage 2 -> 3: Reveal brand text
    const timer2 = setTimeout(() => {
      setStage('reveal');
    }, 2200);

    // Stage 3 -> 4: Smooth fade-out transition to open the site
    const timer3 = setTimeout(() => {
      setStage('fade-out');
    }, 3400);

    // Stage 4 -> 5: Unmount and complete animation
    const timer4 = setTimeout(() => {
      setStage('done');
      if (onAnimationComplete) {
        onAnimationComplete();
      }
    }, 4200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onAnimationComplete]);

  // Handle immediate skip
  const handleSkip = () => {
    setStage('fade-out');
    setTimeout(() => {
      setStage('done');
      if (onAnimationComplete) {
        onAnimationComplete();
      }
    }, 400);
  };

  if (stage === 'done') {
    return null;
  }

  return (
    <div
      aria-label="ShopIQ Welcome Intro"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-all duration-800 ease-out rebel-parchment ${
        stage === 'fade-out'
          ? 'opacity-0 scale-105 pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Ambient Glow Orbs */}
      <div className="absolute w-[32rem] h-[32rem] rounded-full bg-[#38BDF8]/20 blur-3xl -top-24 -left-24 animate-pulse" />
      <div className="absolute w-[28rem] h-[28rem] rounded-full bg-[#DF7149]/25 blur-3xl -bottom-20 -right-20 animate-pulse" />
      <div className="absolute w-[24rem] h-[24rem] rounded-full bg-[#F3C1A6]/30 blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Skip Button in Top Right */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 z-20 text-xs font-extrabold uppercase tracking-widest text-[#7C6354] hover:text-[#341C11] bg-white/60 hover:bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/80 shadow-md transition-all active:scale-95 cursor-pointer"
      >
        Skip Intro ✕
      </button>

      {/* Main Animation Container */}
      <div className="relative z-10 flex flex-col items-center justify-center p-6">
        
        {/* Animated Cart / Visual Badge Element */}
        <div
          className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) transform ${
            stage === 'cart-slide'
              ? '-translate-x-[120vw] opacity-0 rotate-[-18deg] scale-75'
              : stage === 'zoom-in'
              ? 'translate-x-0 opacity-100 scale-110 rotate-0 shadow-2xl'
              : 'scale-90 opacity-40 -translate-y-8'
          }`}
        >
          {/* Frosted Glass Outer Shell */}
          <div className="relative p-6 sm:p-7 bg-white/45 backdrop-blur-xl rounded-3xl border-2 border-white/80 shadow-[0_20px_50px_rgba(52,28,17,0.22)]">
            
            {/* Core Espresso & Neon Cyan Brand Tile */}
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl bg-[#341C11] flex items-center justify-center text-white shadow-2xl border-2 border-[#5CE1E6] shadow-[0_0_30px_rgba(92,225,230,0.55),inset_0_0_15px_rgba(92,225,230,0.2)] relative overflow-hidden group">
              
              {/* Inner ambient light streak */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#5CE1E6]/15 to-transparent opacity-60" />

              {/* The Rebel 'S' Monogram */}
              <span className="text-6xl sm:text-7xl font-black font-rebel bg-gradient-to-tr from-[#38BDF8] via-white to-[#FCE8D8] bg-clip-text text-transparent italic drop-shadow-[0_0_16px_rgba(56,189,248,0.7)] select-none">
                S
              </span>
            </div>

            {/* Micro Badge Label */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#341C11] text-[#38BDF8] text-[9px] font-black uppercase tracking-widest px-3 py-0.5 rounded-full border border-[#5CE1E6]/60 shadow-[0_0_10px_rgba(92,225,230,0.4)] whitespace-nowrap">
              PRICE INTELLIGENCE
            </div>
          </div>
        </div>

        {/* Brand Name Reveal Text */}
        <div
          className={`absolute transition-all duration-800 ease-out transform flex flex-col items-center ${
            stage === 'reveal'
              ? 'opacity-100 translate-y-20 sm:translate-y-24 scale-100'
              : 'opacity-0 translate-y-28 scale-95 pointer-events-none'
          }`}
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#341C11] font-heading flex items-center gap-1 drop-shadow-sm select-none">
            Shop<span className="text-[#38BDF8] drop-shadow-[0_0_14px_rgba(56,189,248,0.55)]">IQ</span>
          </h1>

          {/* Animated Neon Cyan + Terracotta Accent Bar */}
          <div className="h-1.5 w-24 bg-gradient-to-r from-[#DF7149] via-[#5CE1E6] to-[#38BDF8] rounded-full mt-3 shadow-[0_0_12px_rgba(92,225,230,0.8)] animate-pulse" />

          {/* Tagline */}
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.28em] text-[#7C6354] mt-3 select-none">
            COMPARE SMARTER // BUY BETTER
          </span>
        </div>

      </div>
    </div>
  );
}
export default IntroAnimation;
