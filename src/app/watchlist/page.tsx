'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { ProductCard } from '@/components/product-card';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import { SectionHeading } from '@/components/shop/SectionHeading';
import { INITIAL_ALERTS } from '@/lib/db/mock-db';
import { PriceAlert } from '@/lib/types';
import { Bookmark, Trash2, ArrowRight, TrendingDown, Heart } from 'lucide-react';
import { useToast } from '@/context/toast-context';
import { useShop } from '@/context/shop-context';

export default function WatchlistPage() {
  const [alerts, setAlerts] = useState<PriceAlert[]>(INITIAL_ALERTS);
  const { showToast } = useToast();
  const { wishlistProducts } = useShop();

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
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-10">
          <Breadcrumbs items={[{ label: 'Watchlist & Saved Items' }]} />

          <PageMasthead
            index="09"
            eyebrow="WATCHLIST & ALERTS"
            title="Price Tracker & Saved Items"
            description="Target price monitors and saved wishlist picks synced across Indian stores."
            rightSlot={
              <div className="border border-[var(--border-subtle)] rounded-[var(--radius-frame)] bg-[var(--bg-elevated)] px-5 py-3 flex items-center gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-bold block">
                    Potential Savings
                  </span>
                  <div className="text-xl font-extrabold text-[var(--color-success)] tabular-nums">
                    ₹{totalPotentialSavings.toLocaleString('en-IN')}
                  </div>
                </div>
                <TrendingDown className="w-5 h-5 text-[var(--color-success)]" strokeWidth={1.5} />
              </div>
            }
          />

          {/* Saved Wishlist Products Grid */}
          {wishlistProducts.length > 0 && (
            <div>
              <SectionHeading
                eyebrow="SAVED ITEMS"
                title={`Your Wishlisted Products (${wishlistProducts.length})`}
                subtitle="Quick access to live store prices and add-to-cart actions."
              />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                {wishlistProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} viewMode="grid" />
                ))}
              </div>
            </div>
          )}

          {/* Price Drop Alerts */}
          <div className="space-y-4">
            <SectionHeading
              eyebrow="AUTOMATED DROP MONITORS"
              title="Active Price Drop Alerts"
              actionHref="/search"
              actionLabel="Track Another Product"
            />

            {alerts.length === 0 ? (
              <div className="shopiq-card text-center py-16 p-8 space-y-4">
                <Heart className="w-10 h-10 text-[var(--text-muted)] mx-auto" strokeWidth={1.75} />
                <h3 className="type-h3 text-[var(--text-primary)]">Your Watchlist is Empty</h3>
                <p className="prose-copy text-sm text-[var(--text-muted)] mx-auto">
                  Search for any product and click &quot;Track Price&quot; to receive instant notifications when prices drop!
                </p>
                <Link href="/search" className="btn-primary inline-flex">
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
                      className={`shopiq-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                        isTriggered ? 'border-[var(--color-success)]/50 bg-[var(--color-success-soft)]/30' : ''
                      }`}
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <img
                          src={alert.productImage}
                          alt={alert.productTitle}
                          className="w-16 h-16 object-contain rounded-xl bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] p-1 shrink-0"
                        />
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`badge uppercase ${isTriggered ? 'badge-success' : 'badge-accent'}`}>
                              {isTriggered ? 'Target Met / Triggered' : 'Active Monitoring'}
                            </span>
                            <span className="text-xs text-[var(--text-muted)]">Email: {alert.email}</span>
                          </div>
                          <h3 className="font-bold text-base text-[var(--text-primary)] line-clamp-1">{alert.productTitle}</h3>

                          <div className="w-full max-w-xs space-y-1 pt-0.5">
                            <div className="flex justify-between text-xs text-[var(--text-muted)]">
                              <span>Target Progress</span>
                              <span className="font-semibold text-[var(--color-success)] tabular-nums">{progressPct}% of Target</span>
                            </div>
                            <div className="w-full h-1.5 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[var(--color-success)] transition-all duration-500 rounded-full"
                                style={{ width: `${progressPct}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 md:justify-end shrink-0">
                        <div className="text-left md:text-right">
                          <span className="text-xs text-[var(--text-muted)] block">Current / Target</span>
                          <span className="text-base font-extrabold text-[var(--text-primary)] tabular-nums">
                            ₹{alert.currentLowestPrice.toLocaleString('en-IN')}{' '}
                            <span className="text-xs text-[var(--color-success)] font-semibold">
                              / ₹{alert.targetPrice.toLocaleString('en-IN')}
                            </span>
                          </span>
                        </div>

                        <Link href={`/product/${alert.productId}`} className="btn-primary text-xs">
                          <span>View Deal</span>
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </Link>

                        <button
                          onClick={() => handleRemove(alert.id)}
                          className="w-11 h-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--color-error)] hover:border-[var(--color-error)]/40 flex items-center justify-center transition-colors cursor-pointer"
                          title="Delete Alert"
                          aria-label="Delete Alert"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <TrendingNowStrip
        query="iphone"
        eyebrow="WATCHLIST SUGGESTIONS"
        title="Popular Deals to Track"
        actionHref="/price-drops"
      />
    </SiteLayout>
  );
}
