'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { RETAILER_METADATA } from '@/lib/retailers/retailer-registry';
import { INITIAL_MATCH_CANDIDATES } from '@/lib/db/mock-db';
import { ProductMatchCandidate } from '@/lib/types';
import { SlidersHorizontal, Store, Check, X, RefreshCw, AlertCircle, TrendingUp, ShieldAlert } from 'lucide-react';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'health' | 'matching' | 'analytics'>('health');
  const [matchCandidates, setMatchCandidates] = useState<ProductMatchCandidate[]>(INITIAL_MATCH_CANDIDATES);

  const handleMatchDecision = (id: string, status: 'MERGED' | 'REJECTED') => {
    setMatchCandidates((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
  };

  const stores = Object.values(RETAILER_METADATA);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
              <SlidersHorizontal className="w-6 h-6 text-blue-600" />
              <span>ShopIQ Platform Admin &amp; Data Control</span>
            </h1>
            <p className="text-xs text-zinc-500 mt-1">Monitor 14 retailer integration adapters, approve product matches, &amp; track affiliate clicks</p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex bg-zinc-100 dark:bg-zinc-900 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-xs font-bold">
            <button
              onClick={() => setActiveTab('health')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'health' ? 'bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-xs' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              Retailer Integration Health
            </button>
            <button
              onClick={() => setActiveTab('matching')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'matching' ? 'bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-xs' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              Product Match Queue ({matchCandidates.filter((m) => m.status === 'UNCERTAIN').length})
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'analytics' ? 'bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-xs' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              Affiliate &amp; Click Analytics
            </button>
          </div>
        </div>

        {/* Tab 1: Integration Health */}
        {activeTab === 'health' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl">
                <span className="text-xs text-zinc-400 font-semibold block uppercase">Total Tracked Stores</span>
                <span className="text-2xl font-black text-zinc-900 dark:text-white">14 Retailers</span>
              </div>
              <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl">
                <span className="text-xs text-zinc-400 font-semibold block uppercase">Healthy Adapters</span>
                <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">12 Active</span>
              </div>
              <div className="p-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl">
                <span className="text-xs text-zinc-400 font-semibold block uppercase">Degraded / Stale Rate</span>
                <span className="text-2xl font-black text-amber-500">2 Stores</span>
              </div>
            </div>

            {/* Health Table */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-950/60 border-b border-zinc-200 dark:border-zinc-800 font-semibold text-zinc-500 uppercase">
                    <th className="p-4">Retailer</th>
                    <th className="p-4">Fetch Method</th>
                    <th className="p-4">Products Tracked</th>
                    <th className="p-4">Last Sync</th>
                    <th className="p-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {stores.map((s) => (
                    <tr key={s.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                      <td className="p-4 font-bold capitalize">{s.name}</td>
                      <td className="p-4 text-zinc-600 dark:text-zinc-400">{s.dataFetchMethod}</td>
                      <td className="p-4 font-semibold">{s.productsTracked.toLocaleString('en-IN')}</td>
                      <td className="p-4 text-emerald-600 dark:text-emerald-400 font-medium">Verified recently</td>
                      <td className="p-4 text-right font-extrabold uppercase">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] ${
                          s.status === 'healthy' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300' : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                        }`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Product Matching Queue */}
        {activeTab === 'matching' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-4">
              <div>
                <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">Product Matching Engine Review Queue</h3>
                <p className="text-xs text-zinc-500">
                  Matches with confidence scores between 70% and 85% require human administrator review before merging.
                </p>
              </div>

              <div className="space-y-3">
                {matchCandidates.map((match) => (
                  <div key={match.id} className="p-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                          {match.matchHierarchy} • Confidence: {match.confidenceScore}%
                        </span>
                        <span className="text-xs text-zinc-400">Source: {match.sourceRetailerId.toUpperCase()}</span>
                      </div>
                      <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{match.sourceTitle}</h4>
                      <p className="text-xs text-zinc-500">Target Product ID: {match.targetProductId}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {match.status === 'UNCERTAIN' ? (
                        <>
                          <button
                            onClick={() => handleMatchDecision(match.id, 'MERGED')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve Merge
                          </button>
                          <button
                            onClick={() => handleMatchDecision(match.id, 'REJECTED')}
                            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl flex items-center gap-1"
                          >
                            <X className="w-3.5 h-3.5" /> Reject Match
                          </button>
                        </>
                      ) : (
                        <span className={`px-3 py-1 rounded-xl text-xs font-bold ${
                          match.status === 'MERGED' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                        }`}>
                          {match.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Analytics */}
        {activeTab === 'analytics' && (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">Affiliate Redirect &amp; Search Query Insights</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl">
                <span className="text-zinc-400 block mb-1">Total Search Queries (Today)</span>
                <span className="text-xl font-bold text-zinc-900 dark:text-white">14,290</span>
              </div>
              <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl">
                <span className="text-zinc-400 block mb-1">Outbound &quot;View Deal&quot; Clicks</span>
                <span className="text-xl font-bold text-blue-600 dark:text-blue-400">3,840 Clicks</span>
              </div>
              <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl">
                <span className="text-zinc-400 block mb-1">Top Performing Store</span>
                <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">Amazon India (42%)</span>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
