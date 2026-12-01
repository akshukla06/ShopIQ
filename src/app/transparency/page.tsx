'use client';

import React from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ShieldCheck, Lock, CheckCircle2, Info, RefreshCw, Tag } from 'lucide-react';

export default function TransparencyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Trust &amp; Transparency Manifesto</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">How Prices Work on ShopIQ</h1>
          <p className="text-sm text-zinc-500 max-w-xl mx-auto">
            We build for shopper trust above everything. Here is exactly how our price intelligence engine operates.
          </p>
        </div>

        <div className="space-y-6">
          {/* Policy 1 */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h2 className="font-extrabold text-lg text-zinc-900 dark:text-white">1. Never Fabricate a Price</h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              ShopIQ never invents a price or stock status. Every displayed price has been obtained from an authorized merchant feed or official API. Every single item shows the exact retailer, data source method, and timestamp when it was verified.
            </p>
          </div>

          {/* Policy 2 */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <RefreshCw className="w-5 h-5" />
              </div>
              <h2 className="font-extrabold text-lg text-zinc-900 dark:text-white">2. Transparent Freshness Labels</h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              We visibly communicate data freshness using strict color-coded badges:
            </p>
            <ul className="list-disc list-inside text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 pl-2">
              <li><strong className="text-emerald-600">LIVE / VERY RECENT:</strong> Updated &lt;5 minutes ago</li>
              <li><strong className="text-blue-600">RECENT:</strong> Updated &lt;30 minutes ago</li>
              <li><strong className="text-amber-600">OLDER:</strong> Updated &lt;6 hours ago</li>
              <li><strong className="text-rose-600">STALE:</strong> Updated &gt;6 hours ago</li>
            </ul>
          </div>

          {/* Policy 3 */}
          <div id="effective-price" className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400">
                <Tag className="w-5 h-5" />
              </div>
              <h2 className="font-extrabold text-lg text-zinc-900 dark:text-white">3. Displayed Price vs Effective Price</h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              We clearly distinguish between the <strong>Displayed Price</strong> (listed store price) and the <strong>Estimated Effective Price</strong> (which includes itemized bank card instant discounts, coupons, and delivery charges). Conditional discounts are never assumed unless the user qualifies.
            </p>
          </div>

          {/* Policy 4 */}
          <div id="affiliate-disclosure" className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="font-extrabold text-lg text-zinc-900 dark:text-white">4. Affiliate Disclosure &amp; Zero Ranking Manipulation</h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              When you click &quot;View Deal&quot; on a retailer, we may earn an affiliate tracking commission from approved programs. <strong>However, we never alter product ranking or price sorting based on commission rates.</strong> The lowest price always occupies the top spot.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
