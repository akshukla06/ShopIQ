'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { RETAILER_METADATA } from '@/lib/retailers/retailer-registry';
import { Store, CheckCircle2, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

export default function StoresPage() {
  const stores = Object.values(RETAILER_METADATA);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-zinc-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold mb-2">
              <Store className="w-4 h-4" />
              <span>Retailer Coverage &amp; Adapter Architecture</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">14 Tracked Indian Retailers</h1>
            <p className="text-xs sm:text-sm text-zinc-300">
              Live data sync status, data fetch method, affiliate status, and timestamp freshness for each store adapter.
            </p>
          </div>

          <div className="px-4 py-2 bg-emerald-500/20 border border-emerald-400/30 rounded-2xl text-emerald-300 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>12/14 Healthy Syncs</span>
          </div>
        </div>

        {/* Stores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => {
            const isHealthy = store.status === 'healthy';
            const minsAgo = Math.floor((Date.now() - new Date(store.lastRefresh).getTime()) / 60000);

            return (
              <div key={store.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center font-bold text-xs uppercase text-zinc-800 dark:text-zinc-200">
                      {store.id.substring(0, 3)}
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-zinc-900 dark:text-white">{store.name}</h3>
                      <p className="text-xs text-zinc-400">{store.domain}</p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase flex items-center gap-1 ${
                    isHealthy ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300' : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                  }`}>
                    {isHealthy ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                    {store.status}
                  </span>
                </div>

                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-700/50 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Integration Method</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">{store.dataFetchMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Tracked Products</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">{store.productsTracked.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Last Successful Sync</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">{minsAgo} mins ago</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
