'use client';

import React, { useState } from 'react';
import { Product } from '@/lib/types';
import { Award, Tag, Zap, Battery, Trash2, Trophy, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface ComparisonMatrixProps {
  products: Product[];
  onRemoveProduct?: (id: string) => void;
}

export type PriorityMode = 'lowestPrice' | 'bestPerformance' | 'bestBattery' | 'bestValue';

export const ComparisonMatrix: React.FC<ComparisonMatrixProps> = ({ products, onRemoveProduct }) => {
  const [priority, setPriority] = useState<PriorityMode>('bestValue');

  if (products.length === 0) {
    return (
      <div className="shopiq-card text-center py-16 p-8 space-y-4">
        <p className="text-[var(--text-muted)] font-medium text-sm">
          No products selected for side-by-side comparison yet.
        </p>
        <Link href="/search" className="btn-primary inline-flex text-sm">
          Browse Products to Compare
        </Link>
      </div>
    );
  }

  const getWinner = () => {
    if (priority === 'lowestPrice') {
      return [...products].sort((a, b) => a.lowestPrice - b.lowestPrice)[0];
    } else if (priority === 'bestBattery') {
      return (
        products.find(
          (p) => p.specs.battery?.toLowerCase().includes('mah') || p.specs.battery?.toLowerCase().includes('hours')
        ) || products[0]
      );
    } else if (priority === 'bestPerformance') {
      return (
        products.find(
          (p) =>
            p.specs.processor?.toLowerCase().includes('ultra') ||
            p.specs.processor?.toLowerCase().includes('a19') ||
            p.specs.processor?.toLowerCase().includes('m3')
        ) || products[0]
      );
    }
    return [...products].sort((a, b) => b.rating / b.lowestPrice - a.rating / a.lowestPrice)[0];
  };

  const winner = getWinner();

  return (
    <div className="space-y-6">
      {/* Priority Selector */}
      <div className="shopiq-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-base text-[var(--text-primary)] font-heading">
            Explainable Category Winner
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            Select what matters most to highlight the winning product
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'bestValue', label: 'Best Value', icon: Award },
            { id: 'lowestPrice', label: 'Lowest Price', icon: Tag },
            { id: 'bestPerformance', label: 'Best Performance', icon: Zap },
            { id: 'bestBattery', label: 'Best Battery', icon: Battery },
          ].map((item) => {
            const Icon = item.icon;
            const isSel = priority === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setPriority(item.id as PriorityMode)}
                className={isSel ? 'btn-primary text-xs px-4' : 'btn-secondary text-xs px-4'}
              >
                <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="shopiq-card overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[650px]">
          <thead>
            <tr className="border-b border-[var(--border-subtle)]">
              <th className="p-5 w-48 bg-[var(--bg-elevated)] text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Product Details
              </th>
              {products.map((prod) => {
                const isWinner = winner.id === prod.id;
                return (
                  <th
                    key={prod.id}
                    className={`p-5 text-center align-top relative ${
                      isWinner ? 'bg-[var(--color-primary-soft)]' : ''
                    }`}
                  >
                    {onRemoveProduct && (
                      <button
                        onClick={() => onRemoveProduct(prod.id)}
                        className="absolute right-3 top-3 w-9 h-9 text-[var(--text-muted)] hover:text-[var(--color-error)] rounded-lg hover:bg-[var(--color-error-soft)] flex items-center justify-center transition-colors cursor-pointer"
                        title="Remove Product"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                      </button>
                    )}

                    {isWinner && (
                      <div className="badge badge-success mb-3">
                        <Trophy className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Winner</span>
                      </div>
                    )}

                    <div className="w-24 h-24 mx-auto rounded-xl bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] p-2 mb-3 flex items-center justify-center">
                      <img src={prod.primaryImage} alt={prod.title} className="w-full h-full object-contain" />
                    </div>
                    <h4 className="font-bold text-xs text-[var(--text-primary)] line-clamp-2 leading-snug">
                      {prod.title}
                    </h4>

                    <div className="mt-2 text-lg font-extrabold text-[var(--color-success)] tabular-nums">
                      ₹{prod.lowestPrice.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-0.5 uppercase">
                      At {prod.lowestPriceRetailer}
                    </div>

                    <Link
                      href={`/product/${encodeURIComponent(prod.id)}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline"
                    >
                      <span>View Full Breakdown</span>
                      <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                    </Link>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
            <tr>
              <td className="p-4 font-bold bg-[var(--bg-elevated)] text-[var(--text-muted)]">Brand &amp; Model</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center font-semibold text-[var(--text-primary)]">
                  {p.brand} {p.model}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-[var(--bg-elevated)] text-[var(--text-muted)]">Rating &amp; Reviews</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center">
                  <span className="font-bold text-[var(--color-warning)]">{p.rating} ★</span> ({p.reviewCount} reviews)
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-[var(--bg-elevated)] text-[var(--text-muted)]">Processor / Specs</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center font-medium">
                  {p.specs.processor || Object.values(p.specs.rawAttributes || {})[0] || 'Standard Spec'}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-[var(--bg-elevated)] text-[var(--text-muted)]">RAM &amp; Storage</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center font-medium">
                  {`${p.specs.ram || ''} ${p.specs.storage || ''}`.trim() || 'See Store'}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-[var(--bg-elevated)] text-[var(--text-muted)]">Battery &amp; Charge</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center font-medium">
                  {p.specs.battery || 'Standard'}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-[var(--bg-elevated)] text-[var(--text-muted)]">Warranty</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center text-[var(--text-muted)]">
                  {p.specs.warranty || '1 Year Brand Warranty'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
