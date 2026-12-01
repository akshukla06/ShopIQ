'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { INITIAL_ALERTS } from '@/lib/db/mock-db';
import { PriceAlert } from '@/lib/types';
import { Bookmark, Trash2, ArrowRight, TrendingDown, Sparkles } from 'lucide-react';
import { useToast } from '@/context/toast-context';
import Link from 'next/link';

export default function WatchlistPage() {
  const [alerts, setAlerts] = useState<PriceAlert[]>(INITIAL_ALERTS);
  const { showToast } = useToast();

  const handleRemove = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    showToast({
      title: 'Alert Removed',
      description: 'The target price alert has been deleted from your watchlist.',
      type: 'info',
    });
  };

  const totalPotentialSavings = alerts.reduce(
    (acc, a) => acc + Math.max(0, a.currentLowestPrice - a.targetPrice),
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-600 selection:text-white">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 w-full">
        {/* Header & Total Savings Summary Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading flex items-center gap-2.5">
              <Bookmark className="w-6 h-6 text-indigo-400" />
              <span>Price Tracker & Watchlist Dashboard</span>
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Active WhatsApp & Email alerts monitoring price drops across 14+ Indian online stores
            </p>
          </div>

          <div className="lg:col-span-4 p-5 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-between shadow-xl">
            <div>
              <span className="text-xs text-zinc-400 font-medium">Total Potential Savings</span>
              <div className="text-2xl font-extrabold text-emerald-400 tabular-nums mt-0.5">
                ₹{totalPotentialSavings.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <TrendingDown className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Alerts Grid */}
        {alerts.length === 0 ? (
          <div className="text-center py-16 bg-zinc-900 rounded-3xl border border-zinc-800 p-8 space-y-4">
            <Bookmark className="w-10 h-10 text-zinc-500 mx-auto" />
            <h3 className="text-lg font-bold text-white font-heading">Your Watchlist is Empty</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Search for any product and click "Set Price Alert" to receive instant notifications when prices drop!
            </p>
            <Link href="/search" className="inline-block px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-colors">
              Browse Products to Track
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert) => {
              const isTriggered = alert.status === 'TRIGGERED';
              const progressPct = Math.min(
                100,
                Math.max(0, Math.round((alert.targetPrice / alert.currentLowestPrice) * 100))
              );

              return (
                <div
                  key={alert.id}
                  className={`bg-zinc-900 border rounded-3xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all ${
                    isTriggered ? 'border-emerald-500/60 bg-emerald-500/5' : 'border-zinc-800'
                  }`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <img src={alert.productImage} alt={alert.productTitle} className="w-16 h-16 object-cover rounded-2xl border border-zinc-800 shrink-0" />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                            isTriggered
                              ? 'bg-emerald-500 text-white'
                              : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                          }`}
                        >
                          {isTriggered ? '🔥 Target Met / Triggered' : 'Active Monitoring'}
                        </span>
                        <span className="text-xs text-zinc-400">Email: {alert.email}</span>
                      </div>
                      <h3 className="font-bold text-sm text-white line-clamp-1">{alert.productTitle}</h3>

                      {/* Progress Bar towards Target Price */}
                      <div className="w-full max-w-xs space-y-1 pt-1">
                        <div className="flex justify-between text-[10px] text-zinc-400">
                          <span>Target Progress</span>
                          <span className="font-bold text-emerald-400">{progressPct}% of Target</span>
                        </div>
                        <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${progressPct}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 md:justify-end shrink-0">
                    <div className="text-left md:text-right">
                      <span className="text-xs text-zinc-400 block">Current / Target</span>
                      <span className="text-base font-extrabold text-white tabular-nums">
                        ₹{alert.currentLowestPrice.toLocaleString('en-IN')}{' '}
                        <span className="text-xs text-emerald-400 font-semibold">/ ₹{alert.targetPrice.toLocaleString('en-IN')}</span>
                      </span>
                    </div>

                    <Link
                      href={`/product/${alert.productId}`}
                      className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/25 flex items-center gap-1.5 transition-colors"
                    >
                      <span>View Deal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => handleRemove(alert.id)}
                      className="p-2 text-zinc-400 hover:text-red-400 rounded-xl hover:bg-zinc-800 transition-colors"
                      title="Delete Alert"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
