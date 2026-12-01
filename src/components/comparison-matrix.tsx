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
      <div className="text-center py-16 bg-zinc-900 rounded-3xl border border-zinc-800 p-8 space-y-4">
        <p className="text-zinc-400 font-medium text-sm">No products selected for side-by-side comparison yet.</p>
        <Link
          href="/search"
          className="inline-block px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-colors"
        >
          Browse Products to Compare
        </Link>
      </div>
    );
  }

  // Determine category winner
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
      {/* Priority Selector Bar */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-base text-white font-heading">Explainable Category Winner</h3>
          <p className="text-xs text-zinc-400">Select what matters most to highlight the overall winning product</p>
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
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isSel
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Grid Table */}
      <div className="overflow-x-auto bg-zinc-900 border border-zinc-800 rounded-3xl shadow-xl">
        <table className="w-full text-left border-collapse min-w-[650px]">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="p-5 w-48 bg-zinc-950/60 text-xs font-bold uppercase tracking-wider text-zinc-400">
                Product Details
              </th>
              {products.map((prod) => {
                const isWinner = winner.id === prod.id;
                return (
                  <th key={prod.id} className={`p-5 text-center align-top relative ${isWinner ? 'bg-indigo-500/10' : ''}`}>
                    {onRemoveProduct && (
                      <button
                        onClick={() => onRemoveProduct(prod.id)}
                        className="absolute right-3 top-3 text-zinc-400 hover:text-red-400 p-1.5 rounded-lg hover:bg-zinc-800 transition-colors"
                        title="Remove Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}

                    {isWinner && (
                      <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-extrabold mb-3">
                        <Trophy className="w-3.5 h-3.5" />
                        <span>Winner</span>
                      </div>
                    )}

                    <img src={prod.primaryImage} alt={prod.title} className="w-24 h-24 object-contain mx-auto rounded-xl mb-3" />
                    <h4 className="font-bold text-xs text-white line-clamp-2 leading-tight">{prod.title}</h4>

                    <div className="mt-2 text-lg font-extrabold text-emerald-400 tabular-nums">
                      ₹{prod.lowestPrice.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[10px] text-zinc-400 mt-0.5">At {prod.lowestPriceRetailer.toUpperCase()}</div>

                    <Link
                      href={`/product/${prod.id}`}
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-indigo-400 hover:text-indigo-300"
                    >
                      <span>View Full Breakdown</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-800 text-xs text-zinc-300">
            <tr>
              <td className="p-4 font-bold bg-zinc-950/40 text-zinc-400">Brand & Model</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center font-semibold text-white">
                  {p.brand} {p.model}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-zinc-950/40 text-zinc-400">Rating & Reviews</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center">
                  <span className="font-bold text-amber-400">{p.rating} ★</span> ({p.reviewCount} reviews)
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-zinc-950/40 text-zinc-400">Processor / Chip</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center font-medium">
                  {p.specs.processor || 'N/A'}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-zinc-950/40 text-zinc-400">RAM & Storage</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center font-medium">
                  {p.specs.ram || ''} {p.specs.storage || ''}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-zinc-950/40 text-zinc-400">Battery & Charge</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center font-medium">
                  {p.specs.battery || 'N/A'}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold bg-zinc-950/40 text-zinc-400">Warranty</td>
              {products.map((p) => (
                <td key={p.id} className="p-4 text-center text-zinc-400">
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
