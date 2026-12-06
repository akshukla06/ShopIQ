'use client';

import React from 'react';
import { Award, CheckCircle, BarChart3 } from 'lucide-react';

export function PriceIntelligence() {
  return (
    <section className="section-pad">
      <div className="container-main">
        <div className="shopiq-card p-6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="badge badge-accent">
                <BarChart3 className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span className="uppercase tracking-wider">
                  SMART PRICE INTELLIGENCE
                </span>
              </div>

              <h2 className="type-h2 text-[var(--text-primary)]">
                Don&apos;t just find a price. <br />
                <span className="text-[var(--color-primary)]">Understand the deal.</span>
              </h2>

              <p className="prose-copy text-base text-[var(--text-secondary)]">
                A list price alone never tells the whole story. ShopIQ compares live prices against MRP across Indian stores so you know immediately when a deal is genuine.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-success-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--color-success)] flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[var(--text-primary)]">Cross-Store Price Matching</h4>
                    <p className="text-sm text-[var(--text-muted)]">Automatically groups matching models from Croma, Reliance Digital, Poorvika &amp; specialty stores.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--color-accent)] flex-shrink-0 mt-0.5">
                    <Award className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[var(--text-primary)]">Automated Deal Scoring</h4>
                    <p className="text-sm text-[var(--text-muted)]">Instant discount percentages and MRP comparisons on every live product card.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Chart Visual */}
            <div className="lg:col-span-6 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)] mb-6">
                <div>
                  <span className="text-xs font-semibold text-[var(--color-accent)] uppercase tracking-wider">
                    LIVE PRICE RADAR
                  </span>
                  <h3 className="type-h3 text-[var(--text-primary)] mt-0.5">
                    Multi-Store Trend Snapshot
                  </h3>
                </div>
                <div className="badge badge-success shrink-0">Verified Savings</div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="p-3 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] text-center">
                  <span className="text-[11px] text-[var(--text-muted)] font-semibold block uppercase">STORES</span>
                  <span className="text-base font-bold text-[var(--text-primary)] tabular-nums">13 Live</span>
                </div>
                <div className="p-3 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] text-center">
                  <span className="text-[11px] text-[var(--text-muted)] font-semibold block uppercase">CURRENCY</span>
                  <span className="text-base font-bold text-[var(--color-accent)] tabular-nums">INR ₹</span>
                </div>
                <div className="p-3 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] text-center">
                  <span className="text-[11px] text-[var(--text-muted)] font-semibold block uppercase">STATUS</span>
                  <span className="text-base font-bold text-[var(--color-success)] tabular-nums">Real-Time</span>
                </div>
              </div>

              <div className="relative h-40 w-full bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] p-4 flex flex-col justify-end">
                <svg className="w-full h-28 overflow-visible" viewBox="0 0 400 100" fill="none">
                  <defs>
                    <linearGradient id="shopiqLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--color-primary)" />
                      <stop offset="50%" stopColor="var(--color-accent)" />
                      <stop offset="100%" stopColor="var(--color-success)" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="20" x2="400" y2="20" stroke="var(--border-subtle)" strokeDasharray="4 4" />
                  <line x1="0" y1="50" x2="400" y2="50" stroke="var(--border-subtle)" strokeDasharray="4 4" />
                  <line x1="0" y1="80" x2="400" y2="80" stroke="var(--border-subtle)" strokeDasharray="4 4" />
                  <path
                    d="M 0 30 Q 80 15, 150 45 T 280 25 T 400 65"
                    stroke="url(#shopiqLineGrad)"
                    strokeWidth="3.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <circle cx="400" cy="65" r="5" fill="var(--color-success)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
