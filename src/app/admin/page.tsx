'use client';

import React, { useState } from 'react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { RETAILER_METADATA } from '@/lib/retailers/retailer-registry';
import { INITIAL_MATCH_CANDIDATES } from '@/lib/db/mock-db';
import { ProductMatchCandidate } from '@/lib/types';
import { SlidersHorizontal, Check, X } from 'lucide-react';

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
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-8">
          <Breadcrumbs items={[{ label: 'Admin & Data Control' }]} />

          <PageMasthead
            eyebrow="INTERNAL OPERATIONS"
            title="Platform Data & Adapter Control"
            description="Monitor store integration adapters, review uncertain product matches, and track outbound clicks."
            rightSlot={
              <div className="flex items-center overflow-x-auto no-scrollbar bg-[var(--bg-elevated)] p-1 rounded-[var(--radius-frame)] border border-[var(--border-subtle)] text-xs font-semibold gap-1">
                <button
                  onClick={() => setActiveTab('health')}
                  className={`min-h-[40px] px-4 py-2 rounded-[4px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === 'health'
                      ? 'bg-[var(--bg-surface)] text-[var(--color-primary)] border border-[var(--border-subtle)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Integration Health
                </button>
                <button
                  onClick={() => setActiveTab('matching')}
                  className={`min-h-[40px] px-4 py-2 rounded-[4px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === 'matching'
                      ? 'bg-[var(--bg-surface)] text-[var(--color-primary)] border border-[var(--border-subtle)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Match Queue ({matchCandidates.filter((m) => m.status === 'UNCERTAIN').length})
                </button>
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`min-h-[40px] px-4 py-2 rounded-[4px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === 'analytics'
                      ? 'bg-[var(--bg-surface)] text-[var(--color-primary)] border border-[var(--border-subtle)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Click Analytics
                </button>
              </div>
            }
          />

          {activeTab === 'health' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="shopiq-card p-5">
                  <span className="text-xs text-[var(--text-muted)] font-semibold block uppercase">Total Tracked Stores</span>
                  <span className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums mt-1 block">
                    {stores.length} Retailers
                  </span>
                </div>
                <div className="shopiq-card p-5">
                  <span className="text-xs text-[var(--text-muted)] font-semibold block uppercase">Healthy Adapters</span>
                  <span className="text-2xl font-extrabold text-[var(--color-success)] tabular-nums mt-1 block">
                    {stores.filter((s) => s.status === 'healthy').length} Active
                  </span>
                </div>
                <div className="shopiq-card p-5">
                  <span className="text-xs text-[var(--text-muted)] font-semibold block uppercase">Degraded / Stale Rate</span>
                  <span className="text-2xl font-extrabold text-[var(--color-warning)] tabular-nums mt-1 block">
                    {stores.filter((s) => s.status !== 'healthy').length} Stores
                  </span>
                </div>
              </div>

              <div className="shopiq-card overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[640px]">
                  <thead>
                    <tr className="bg-[var(--bg-elevated)]/60 border-b border-[var(--border-subtle)] font-semibold text-[var(--text-muted)] uppercase">
                      <th className="p-4">Retailer</th>
                      <th className="p-4">Fetch Method</th>
                      <th className="p-4">Products Tracked</th>
                      <th className="p-4">Last Sync</th>
                      <th className="p-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {stores.map((s) => (
                      <tr key={s.id} className="hover:bg-[var(--bg-elevated)]/40 transition-colors">
                        <td className="p-4 font-bold capitalize text-[var(--text-primary)]">{s.name}</td>
                        <td className="p-4 text-[var(--text-secondary)]">{s.dataFetchMethod}</td>
                        <td className="p-4 font-semibold tabular-nums">{s.productsTracked.toLocaleString('en-IN')}</td>
                        <td className="p-4 text-[var(--color-success)] font-medium">Verified recently</td>
                        <td className="p-4 text-right font-bold uppercase">
                          <span className={`badge ${s.status === 'healthy' ? 'badge-success' : 'badge-warning'}`}>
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

          {activeTab === 'matching' && (
            <div className="space-y-6">
              <div className="shopiq-card p-6 space-y-4">
                <div>
                  <h3 className="type-h3 text-[var(--text-primary)]">Product Matching Engine Review Queue</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Matches with confidence scores between 70% and 85% require human administrator review before merging.
                  </p>
                </div>

                <div className="space-y-3">
                  {matchCandidates.map((match) => (
                    <div
                      key={match.id}
                      className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="badge badge-accent uppercase">
                            {match.matchHierarchy} • Confidence: {match.confidenceScore}%
                          </span>
                          <span className="text-xs text-[var(--text-muted)]">Source: {match.sourceRetailerId.toUpperCase()}</span>
                        </div>
                        <h4 className="font-bold text-sm text-[var(--text-primary)]">{match.sourceTitle}</h4>
                        <p className="text-xs text-[var(--text-muted)]">Target Product ID: {match.targetProductId}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {match.status === 'UNCERTAIN' ? (
                          <>
                            <button
                              onClick={() => handleMatchDecision(match.id, 'MERGED')}
                              className="min-h-[40px] px-3.5 py-2 bg-[var(--color-success)] text-[var(--text-on-primary)] font-semibold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition-opacity"
                            >
                              <Check className="w-3.5 h-3.5" strokeWidth={1.75} /> Approve Merge
                            </button>
                            <button
                              onClick={() => handleMatchDecision(match.id, 'REJECTED')}
                              className="min-h-[40px] px-3.5 py-2 bg-[var(--color-error)] text-[var(--text-on-primary)] font-semibold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition-opacity"
                            >
                              <X className="w-3.5 h-3.5" strokeWidth={1.75} /> Reject Match
                            </button>
                          </>
                        ) : (
                          <span className={`badge ${match.status === 'MERGED' ? 'badge-success' : 'badge-error'}`}>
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

          {activeTab === 'analytics' && (
            <div className="shopiq-card p-6 space-y-4">
              <h3 className="type-h3 text-[var(--text-primary)]">Affiliate Redirect &amp; Search Query Insights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl">
                  <span className="text-[var(--text-muted)] block mb-1">Total Search Queries (Today)</span>
                  <span className="text-xl font-bold text-[var(--text-primary)] tabular-nums">14,290</span>
                </div>
                <div className="p-4 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl">
                  <span className="text-[var(--text-muted)] block mb-1">Outbound &quot;View Deal&quot; Clicks</span>
                  <span className="text-xl font-bold text-[var(--color-primary)] tabular-nums">3,840 Clicks</span>
                </div>
                <div className="p-4 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl">
                  <span className="text-[var(--text-muted)] block mb-1">Top Performing Store</span>
                  <span className="text-xl font-bold text-[var(--color-success)]">Amazon India (42%)</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
