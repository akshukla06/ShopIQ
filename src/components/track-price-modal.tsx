'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, CheckCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && targetPrice > 0) {
      setSubmitted(true);

      // Trigger Confetti Burst
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#10b981', '#f59e0b', '#ec4899'],
      });

      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2500);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-zinc-950 border border-zinc-800 rounded-3xl max-w-md w-full p-6 shadow-2xl z-10"
        >
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-8 text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle className="w-8 h-8 animate-bounce" />
              </div>
              <h3 className="font-extrabold text-xl text-white font-heading">Price Alert Set!</h3>
              <p className="text-xs text-zinc-400 max-w-xs mx-auto leading-relaxed">
                We'll instantly ping <span className="font-semibold text-white">{email}</span> on WhatsApp & Email the moment price drops to{' '}
                <span className="font-bold text-emerald-400">₹{targetPrice.toLocaleString('en-IN')}</span>.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-zinc-800">
                <div className="p-2.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white font-heading">Set Price Drop Alert</h3>
                  <p className="text-xs text-zinc-400">Get notified the second price drops</p>
                </div>
              </div>

              {/* Product Card Summary */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
                <img src={productImage} alt={productTitle} className="w-12 h-12 object-cover rounded-xl border border-zinc-800" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-white truncate">{productTitle}</h4>
                  <p className="text-xs text-zinc-400">
                    Current Lowest:{' '}
                    <span className="font-bold text-emerald-400">₹{currentLowestPrice.toLocaleString('en-IN')}</span>
                  </p>
                </div>
              </div>

              {/* Target Price Input & Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-zinc-300">Target Price (₹)</label>
                  <span className="text-indigo-400 font-bold">
                    {Math.round(((currentLowestPrice - targetPrice) / currentLowestPrice) * 100)}% Drop
                  </span>
                </div>
                <input
                  type="number"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm font-bold text-white focus:border-indigo-500 focus:outline-none"
                  required
                />
                <input
                  type="range"
                  min={Math.round(currentLowestPrice * 0.6)}
                  max={currentLowestPrice}
                  step={500}
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Your Email or WhatsApp Number</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <Sparkles className="w-4 h-4" />
                <span>Activate Price Tracker Alert</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
