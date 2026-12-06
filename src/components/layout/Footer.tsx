'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowRight } from 'lucide-react';
import { ShopIQLogo } from '@/components/brand/ShopIQLogo';
import { useToast } from '@/context/toast-context';

export function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast({
      title: 'Alert Digest Subscribed',
      description: `Verified Indian store price drops will go to ${email.trim()}.`,
      type: 'success',
    });
    setEmail('');
  };

  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] transition-colors">
      {/* Studio Newsletter Ledger Strip */}
      <div className="band-stone border-b border-[var(--border-subtle)] py-10">
        <div className="container-main flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-primary)] block">
              PRICE DROP DISPATCH
            </span>
            <h3 className="type-h3 text-[var(--text-primary)]">
              Track genuine drops without opening 17 browser tabs
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Weekly digest of verified lowest prices across Amazon, Flipkart, Myntra, Croma &amp; Reliance Digital.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto lg:min-w-[420px]">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for deal newsletter"
                className="input-field pl-11"
              />
            </div>
            <button type="submit" className="btn-primary shrink-0">
              <span>Join Dispatch</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </form>
        </div>
      </div>

      {/* Organized 4-Column Studio Footer */}
      <div className="container-main py-12 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-[var(--border-subtle)]">
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <ShopIQLogo size="md" />
            </Link>

            <p className="text-sm text-[var(--text-muted)] prose-copy leading-relaxed">
              Live price intelligence across India&apos;s leading electronics, audio, appliance, and fashion retailers. Compare real checkout prices before buying.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
              Departments
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/category/mobiles" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Smartphones &amp; Mobiles
                </Link>
              </li>
              <li>
                <Link href="/category/laptops" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Laptops &amp; Computers
                </Link>
              </li>
              <li>
                <Link href="/category/audio" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Headphones &amp; Audio
                </Link>
              </li>
              <li>
                <Link href="/category/fashion" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Fashion &amp; Footwear
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
              Compare &amp; Tools
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/search" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Live Catalog Search
                </Link>
              </li>
              <li>
                <Link href="/price-drops" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Verified Price Drops
                </Link>
              </li>
              <li>
                <Link href="/url-analyzer" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Paste URL Price Check
                </Link>
              </li>
              <li>
                <Link href="/compare" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Spec Matrix
                </Link>
              </li>
              <li>
                <Link href="/ai-assistant" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  AI Buying Assistant
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
              Trust &amp; Account
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/watchlist" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  My Watchlist
                </Link>
              </li>
              <li>
                <Link href="/comparisons" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Saved Comparisons
                </Link>
              </li>
              <li>
                <Link href="/stores" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  17 Live Stores
                </Link>
              </li>
              <li>
                <Link href="/transparency" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  How Prices Work
                </Link>
              </li>
              <li>
                <Link href="/login" className="link-underline text-[var(--text-secondary)] hover:text-[var(--color-primary)]">
                  Sign In / Join
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--text-muted)] gap-4">
          <p>© {new Date().getFullYear()} ShopIQ — Built for deliberate shoppers in India.</p>
          <p>All listed prices pull directly from live retailer feeds.</p>
        </div>
      </div>
    </footer>
  );
}
