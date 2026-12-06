'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import { Scale, ArrowRight, Trash2 } from 'lucide-react';
import { useToast } from '@/context/toast-context';

export default function MyComparisonsPage() {
  const { showToast } = useToast();
  const [comparisons, setComparisons] = useState([
    {
      id: 'comp-1',
      title: 'iPhone 17 vs Samsung S25 Ultra',
      productsCount: 2,
      lastChecked: '10 mins ago',
      bestPrice: '₹75,900 (Flipkart)',
      priceChange: '-₹4,000 drop',
      productIds: ['prod-iphone17-256gb-black', 'prod-samsung-s25-ultra'],
    },
    {
      id: 'comp-2',
      title: 'MacBook Air M3 vs ASUS ROG G16',
      productsCount: 2,
      lastChecked: '1 hour ago',
      bestPrice: '₹1,19,900 (Amazon)',
      priceChange: 'Stable',
      productIds: ['prod-macbook-air-m3-16gb', 'prod-asus-rog-g16'],
    },
  ]);

  const handleRemove = (id: string) => {
    setComparisons((prev) => prev.filter((c) => c.id !== id));
    showToast({
      title: 'Comparison Removed',
      description: 'The comparison set has been deleted.',
      type: 'info',
    });
  };

  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-8">
          <Breadcrumbs items={[{ label: 'Saved Comparisons' }]} />

          <PageMasthead
            index="10"
            eyebrow="COMPARISON SETS"
            title="Saved Product Matrices"
            description="Jump back into side-by-side specification tables and live retailer offers."
            rightSlot={
              <Link href="/compare" className="btn-primary text-xs">
                <span>+ New Comparison</span>
              </Link>
            }
          />

          {comparisons.length === 0 ? (
            <div className="shopiq-card text-center py-16 p-8 space-y-4">
              <Scale className="w-10 h-10 text-[var(--text-muted)] mx-auto" strokeWidth={1.75} />
              <h3 className="type-h3 text-[var(--text-primary)]">No Saved Comparisons Yet</h3>
              <p className="prose-copy text-sm text-[var(--text-muted)] mx-auto">
                Select 2 to 4 products and click &quot;Save Comparison&quot; to track side-by-side price movements!
              </p>
              <Link href="/compare" className="btn-primary inline-flex">
                Go to Compare Matrix
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {comparisons.map((comp) => (
                <div
                  key={comp.id}
                  className="shopiq-card shopiq-card-hover p-5 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="badge badge-accent">{comp.productsCount} Products Matrix</span>
                      <span className="text-xs text-[var(--text-muted)]">Last checked {comp.lastChecked}</span>
                    </div>
                    <h3 className="font-bold text-base text-[var(--text-primary)]">{comp.title}</h3>
                    <div className="text-xs text-[var(--text-secondary)] flex flex-wrap items-center gap-3 pt-0.5">
                      <span>
                        Best Price: <strong className="text-[var(--color-success)]">{comp.bestPrice}</strong>
                      </span>
                      <span aria-hidden="true">•</span>
                      <span>
                        Status: <strong className="text-[var(--color-primary)]">{comp.priceChange}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Link href={`/compare?id=${comp.productIds[0]}`} className="btn-primary text-xs">
                      <span>View Matrix</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </Link>

                    <button
                      onClick={() => handleRemove(comp.id)}
                      className="w-11 h-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--color-error)] hover:border-[var(--color-error)]/40 flex items-center justify-center transition-colors cursor-pointer"
                      title="Remove Comparison"
                      aria-label="Remove Comparison"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <TrendingNowStrip
        query="laptop"
        eyebrow="RECOMMENDED PRODUCTS"
        title="You May Also Like"
        actionHref="/search?q=laptop"
      />
    </SiteLayout>
  );
}
