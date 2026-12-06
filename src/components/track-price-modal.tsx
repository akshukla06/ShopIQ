'use client';

import React, { useState } from 'react';
import { X, Bell, CheckCircle, Sparkles } from 'lucide-react';

interface TrackPriceModalProps {
  isOpen: boolean;
  onClose: () => void;
  productTitle: string;
  currentLowestPrice: number;
  productImage: string;
}

export const TrackPriceModal: React.FC<TrackPriceModalProps> = ({
  isOpen,
  onClose,
  productTitle,
  currentLowestPrice,
  productImage,
}) => {
  const [targetPrice, setTargetPrice] = useState<number>(Math.round(currentLowestPrice * 0.92));
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email && targetPrice > 0) {
      setSubmitted(true);

      try {
        const confetti = (await import('canvas-confetti')).default;
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore confetti error
      }

      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 animate-fade-in">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[var(--neutral-900)]/65 backdrop-blur-md"
      />

      <div className="shopiq-card relative max-w-md w-full p-6 z-10">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 w-11 h-11 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-xl hover:bg-[var(--bg-elevated)] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.75} />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4 animate-fade-in">
            <div className="w-14 h-14 rounded-full bg-[var(--color-success-soft)] text-[var(--color-success)] mx-auto flex items-center justify-center">
              <CheckCircle className="w-8 h-8" strokeWidth={1.75} />
            </div>
            <h3 className="font-bold text-xl text-[var(--text-primary)] font-heading">
              Price Alert Set
            </h3>
            <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto leading-relaxed">
              We&apos;ll notify <span className="font-semibold text-[var(--text-primary)]">{email}</span> the moment the price drops to{' '}
              <span className="font-bold text-[var(--color-success)]">
                ₹{targetPrice.toLocaleString('en-IN')}
              </span>
              .
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-subtle)] pr-10">
              <div className="p-2.5 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <Bell className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="font-bold text-base text-[var(--text-primary)] font-heading">
                  Set Price Drop Alert
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Get notified the moment the price drops
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div className="w-12 h-12 rounded-xl bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] p-1 shrink-0 flex items-center justify-center">
                <img src={productImage} alt={productTitle} className="w-full h-full object-contain" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-[var(--text-primary)] truncate">{productTitle}</h4>
                <p className="text-xs text-[var(--text-muted)]">
                  Current Lowest:{' '}
                  <span className="font-bold text-[var(--color-success)]">
                    ₹{currentLowestPrice.toLocaleString('en-IN')}
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-semibold text-[var(--text-secondary)]">Target Price (₹)</label>
                <span className="text-[var(--color-primary)] font-bold">
                  {currentLowestPrice > 0
                    ? Math.round(((currentLowestPrice - targetPrice) / currentLowestPrice) * 100)
                    : 0}
                  % Drop
                </span>
              </div>
              <input
                type="number"
                value={targetPrice}
                onChange={(e) => setTargetPrice(Number(e.target.value))}
                className="input-field font-bold"
                required
              />
              <input
                type="range"
                min={Math.round(currentLowestPrice * 0.6)}
                max={currentLowestPrice}
                step={500}
                value={targetPrice}
                onChange={(e) => setTargetPrice(Number(e.target.value))}
                className="w-full accent-[var(--color-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Your Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                required
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              <Sparkles className="w-4 h-4" strokeWidth={1.75} />
              <span>Activate Price Alert</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
