'use client';

import React from 'react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import { Lock, CheckCircle2, RefreshCw, Tag } from 'lucide-react';

export default function TransparencyPage() {
  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-10">
          <Breadcrumbs items={[{ label: 'Data Transparency' }]} />

          <PageMasthead
            index="08"
            eyebrow="TRUST LEDGER"
            title="How Prices Work on ShopIQ"
            description="Every figure on ShopIQ pulls straight from merchant feeds and store APIs — no fabricated discounts, no pay-to-rank listings."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border-subtle)]">
            <div className="border-r border-b border-[var(--border-subtle)] p-6 sm:p-8 space-y-3 bg-[var(--bg-surface)]">
              <div className="flex items-center justify-between">
                <span className="editorial-numeral text-2xl text-[var(--brand-plum)]/30">01</span>
                <CheckCircle2 className="w-5 h-5 text-[var(--color-primary)]" strokeWidth={1.5} />
              </div>
              <h2 className="type-h3 text-[var(--text-primary)]">Never Fabricate a Price</h2>
              <p className="prose-copy text-sm text-[var(--text-secondary)]">
                Every displayed price comes from a live store endpoint or official merchant feed, stamped with exact retailer identity and sync timestamp.
              </p>
            </div>

            <div className="border-r border-b border-[var(--border-subtle)] p-6 sm:p-8 space-y-3 bg-[var(--bg-surface)]">
              <div className="flex items-center justify-between">
                <span className="editorial-numeral text-2xl text-[var(--brand-plum)]/30">02</span>
                <RefreshCw className="w-5 h-5 text-[var(--color-accent)]" strokeWidth={1.5} />
              </div>
              <h2 className="type-h3 text-[var(--text-primary)]">Visible Freshness Badges</h2>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                <li>
                  <strong className="text-[var(--color-success)]">LIVE / VERY RECENT:</strong> Updated &lt;5 minutes ago
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">RECENT:</strong> Updated &lt;30 minutes ago
                </li>
                <li>
                  <strong className="text-[var(--color-warning)]">OLDER:</strong> Updated &lt;6 hours ago
                </li>
                <li>
                  <strong className="text-[var(--color-error)]">STALE:</strong> Updated &gt;6 hours ago
                </li>
              </ul>
            </div>

            <div
              id="effective-price"
              className="border-r border-b border-[var(--border-subtle)] p-6 sm:p-8 space-y-3 bg-[var(--bg-surface)]"
            >
              <div className="flex items-center justify-between">
                <span className="editorial-numeral text-2xl text-[var(--brand-plum)]/30">03</span>
                <Tag className="w-5 h-5 text-[var(--color-success)]" strokeWidth={1.5} />
              </div>
              <h2 className="type-h3 text-[var(--text-primary)]">Displayed vs Effective Price</h2>
              <p className="prose-copy text-sm text-[var(--text-secondary)]">
                We separate the listed <strong>Displayed Price</strong> from <strong>Estimated Effective Price</strong> (after card offers and shipping). Conditional bank discounts are never hidden inside base pricing.
              </p>
            </div>

            <div
              id="affiliate-disclosure"
              className="border-r border-b border-[var(--border-subtle)] p-6 sm:p-8 space-y-3 bg-[var(--bg-surface)]"
            >
              <div className="flex items-center justify-between">
                <span className="editorial-numeral text-2xl text-[var(--brand-plum)]/30">04</span>
                <Lock className="w-5 h-5 text-[var(--color-warning)]" strokeWidth={1.5} />
              </div>
              <h2 className="type-h3 text-[var(--text-primary)]">Zero Ranking Manipulation</h2>
              <p className="prose-copy text-sm text-[var(--text-secondary)]">
                Clicking a merchant offer may earn a standard affiliate commission, <strong>but price sorting never changes based on payouts</strong>. Lowest verified offer always ranks first.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TrendingNowStrip
        query="iphone"
        eyebrow="VERIFIED STORE PRICING"
        title="Shop Transparent Deals"
        actionHref="/search"
      />
    </SiteLayout>
  );
}
