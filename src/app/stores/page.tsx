'use client';

import React from 'react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import { RETAILER_METADATA } from '@/lib/retailers/retailer-registry';
import { Store, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function StoresPage() {
  const stores = Object.values(RETAILER_METADATA);

  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-8">
          <Breadcrumbs items={[{ label: 'Supported Stores' }]} />

          <PageMasthead
            index="05"
            eyebrow="RETAILER INDEX"
            title={`${stores.length} Connected Indian Stores`}
            description="Live sync status, integration method, and catalog coverage across every retailer tracked by ShopIQ."
            rightSlot={
              <div className="badge badge-success px-4 py-2 text-xs">
                <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
                <span>{stores.filter((s) => s.status === 'healthy').length}/{stores.length} Healthy</span>
              </div>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => {
              const isHealthy = store.status === 'healthy';
              const minsAgo = Math.max(1, Math.floor((Date.now() - new Date(store.lastRefresh).getTime()) / 60000));

              return (
                <div key={store.id} className="shopiq-card shopiq-card-hover p-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-soft)] border border-[var(--border-subtle)] flex items-center justify-center font-bold text-xs uppercase text-[var(--color-primary)]">
                        {store.id.substring(0, 3)}
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-[var(--text-primary)]">{store.name}</h3>
                        <p className="text-xs text-[var(--text-muted)]">{store.domain}</p>
                      </div>
                    </div>

                    <span className={`badge uppercase ${isHealthy ? 'badge-success' : 'badge-warning'}`}>
                      {isHealthy ? <CheckCircle2 className="w-3 h-3" strokeWidth={1.75} /> : <AlertTriangle className="w-3 h-3" strokeWidth={1.75} />}
                      {store.status}
                    </span>
                  </div>

                  <div className="p-3.5 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-subtle)] text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[var(--text-muted)]">Integration Method</span>
                      <span className="font-semibold text-[var(--text-primary)]">{store.dataFetchMethod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--text-muted)]">Tracked Products</span>
                      <span className="font-semibold text-[var(--text-primary)] tabular-nums">{store.productsTracked.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--text-muted)]">Last Sync</span>
                      <span className="font-semibold text-[var(--color-success)]">{minsAgo} mins ago</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TrendingNowStrip
        query="headphones"
        eyebrow="LIVE FROM CONNECTED STORES"
        title="Trending Now Across Retailers"
        actionHref="/search"
      />
    </SiteLayout>
  );
}
