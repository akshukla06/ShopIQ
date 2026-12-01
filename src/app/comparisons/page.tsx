'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Scale, ArrowRight, Trash2, Bell, ExternalLink, RefreshCw } from 'lucide-react';
import { useToast } from '@/context/toast-context';
import Link from 'next/link';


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
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-600 selection:text-white">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading flex items-center gap-2.5">
              <Scale className="w-6 h-6 text-indigo-400" />
              <span>My Saved Product Comparisons</span>
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Review side-by-side matrices and live store price updates for saved product sets
            </p>
          </div>

          <Link
            href="/compare"
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-colors shrink-0"
          >
            <span>+ Create New Comparison</span>
          </Link>
        </div>

        {comparisons.length === 0 ? (
          <div className="text-center py-16 bg-zinc-900 rounded-3xl border border-zinc-800 p-8 space-y-4">
            <Scale className="w-10 h-10 text-zinc-500 mx-auto" />
            <h3 className="text-lg font-bold text-white font-heading">No Saved Comparisons Yet</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Select 2 to 4 products and click "Save Comparison" to track side-by-side price movements!
            </p>
            <Link href="/compare" className="inline-block px-5 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl">
              Go to Compare Matrix
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {comparisons.map((comp) => (
              <div
                key={comp.id}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-zinc-700 transition-all"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                      {comp.productsCount} Products Matrix
                    </span>
                    <span className="text-xs text-zinc-400">Last checked {comp.lastChecked}</span>
                  </div>
                  <h3 className="font-bold text-base text-white">{comp.title}</h3>
                  <div className="text-xs text-zinc-400 flex items-center gap-3 pt-1">
                    <span>Best Price: <strong className="text-emerald-400">{comp.bestPrice}</strong></span>
                    <span>•</span>
                    <span>Status: <strong className="text-indigo-400">{comp.priceChange}</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/compare?id=${comp.productIds[0]}`}
                    className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Matrix</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => handleRemove(comp.id)}
                    className="p-2 text-zinc-400 hover:text-red-400 rounded-xl hover:bg-zinc-800 transition-colors"
                    title="Remove Comparison"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
