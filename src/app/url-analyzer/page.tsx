'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import { SpeedometerGauge } from '@/components/speedometer-gauge';
import { Product } from '@/lib/types';
import { RETAILER_METADATA } from '@/lib/retailers/retailer-registry';
import {
  Link2,
  Copy,
  ExternalLink,
  Star,
  Bell,
  Sparkles,
  Store,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';

interface OtherStoreListing {
  id: string;
  title: string;
  retailer: string;
  retailerId: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  productUrl: string;
}

function URLAnalyzerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialUrl =
    searchParams.get('url') ||
    'https://www.croma.com/apple-iphone-15-128gb-black-/p/324461';

  const [url, setUrl] = useState(initialUrl);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'scanner' | 'drop'>('scanner');
  const [copiedLink, setCopiedLink] = useState(false);

  const [result, setResult] = useState<{
    analyzedUrl: string;
    detectedRetailer: string;
    storeId: string;
    searchQuery?: string;
    product: Product;
    otherStoreListings?: OtherStoreListing[];
    speedometerScore: number;
    buyRecommendation: string;
    recommendationReason: string;
    priceStats: {
      highestPrice: number;
      averagePrice: number;
      lowestPrice: number;
    };
  } | null>(null);

  const performAnalysis = async (targetUrl: string) => {
    if (!targetUrl.trim()) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/url-analyzer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: targetUrl.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.product) {
        setResult(data);
      } else {
        setResult(null);
        setErrorMsg(data.error || 'Could not analyze that product URL.');
      }
    } catch {
      setResult(null);
      setErrorMsg('Network error while scanning the product link.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    performAnalysis(url);
  }, []);

  const handleAnalyzeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performAnalysis(url);
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const sampleLinks = [
    { label: 'Amazon iPhone 15', url: 'https://www.amazon.in/Apple-iPhone-15-128-GB/dp/B0CHX1W1XY' },
    { label: 'Flipkart iPhone 15', url: 'https://www.flipkart.com/apple-iphone-15-blue-128-gb/p/itm387c20f1f5347?pid=MOBHQV9YZGYG64U7' },
    { label: 'Croma iPhone 15', url: 'https://www.croma.com/apple-iphone-15-128gb-black-/p/324461' },
    { label: 'Apple Store iPhone 16', url: 'https://www.apple.com/in/shop/buy-iphone/iphone-16' },
  ];

  const bestOffer = result?.product?.offers?.[0];
  const bestStoreName = bestOffer
    ? bestOffer.sellerName?.replace(/ Official Store$/, '') ||
      RETAILER_METADATA[bestOffer.retailerId]?.name ||
      bestOffer.retailerId
    : result?.detectedRetailer;

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'URL Deal Scanner' }]} />

      <PageMasthead
        index="06"
        eyebrow="GLOBAL LINK SCANNER"
        title="Paste Any Store URL Worldwide"
        description="Drop a product URL from Amazon, Flipkart, Apple, Best Buy, Walmart, Croma, or Reliance Digital to reveal matching Indian stores and verified checkout prices."
      />

      {/* Clean Search Bar */}
      <form onSubmit={handleAnalyzeSubmit} className="max-w-3xl">
        <div className="bh-search-box relative flex items-center p-1.5 gap-2">
          <Link2 className="w-5 h-5 text-[var(--color-primary)] ml-3 flex-shrink-0" strokeWidth={1.5} />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste any global product link (Amazon, Apple, Flipkart, Croma, Best Buy, Shopify...)"
            className="w-full min-h-[44px] bg-transparent border-none text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none px-2"
          />
          <button
            type="submit"
            disabled={loading}
            className="btn-primary px-6 text-xs flex-shrink-0"
          >
            {loading ? 'Scanning...' : 'Compare Stores'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-4 text-xs text-[var(--text-muted)]">
          <span className="font-semibold">Try link:</span>
          {sampleLinks.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setUrl(s.url);
                performAnalysis(s.url);
              }}
              className="min-h-[36px] px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer font-semibold"
            >
              {s.label}
            </button>
          ))}
        </div>
      </form>

      {loading && (
        <div className="shopiq-card p-14 text-center space-y-3 max-w-2xl mx-auto">
          <RefreshCw className="w-8 h-8 text-[var(--color-primary)] animate-spin mx-auto" strokeWidth={1.75} />
          <p className="text-sm font-bold text-[var(--text-primary)]">
            Scanning URL &amp; comparing live prices across stores...
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Checking Amazon, Flipkart, Croma, Reliance Digital, Poorvika, AJIO, boAt, Noise &amp; more
          </p>
        </div>
      )}

      {!loading && errorMsg && (
        <div className="shopiq-card p-8 max-w-2xl mx-auto text-center space-y-3 border-[var(--color-error)]/40">
          <AlertCircle className="w-8 h-8 text-[var(--color-error)] mx-auto" strokeWidth={1.75} />
          <h3 className="type-h3 text-[var(--text-primary)]">Could Not Scan Link</h3>
          <p className="text-sm text-[var(--text-secondary)]">{errorMsg}</p>
        </div>
      )}

      {!loading && result && result.product && (
        <div className="space-y-8 animate-fade-in">
          <div className="shopiq-card p-5 bg-[var(--color-success-soft)] border-[var(--color-success)]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-success)] text-[var(--text-on-primary)] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-success)]">
                    ShopIQ Recommendation
                  </span>
                  {result.searchQuery && (
                    <span className="text-xs text-[var(--text-muted)]">
                      • Matched query: &quot;{result.searchQuery}&quot;
                    </span>
                  )}
                </div>
                <h2 className="font-heading text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {result.buyRecommendation}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">{result.recommendationReason}</p>
              </div>
            </div>

            {bestOffer && (
              <a
                href={bestOffer.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs shrink-0"
              >
                <span>Buy on {bestStoreName} (₹{bestOffer.displayedPrice.toLocaleString('en-IN')})</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="shopiq-card p-6 space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="badge badge-accent">
                    <Store className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Source: {result.detectedRetailer}</span>
                  </div>
                  <span className="badge badge-success">Verified Live Match</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 aspect-square bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] rounded-xl p-5 flex items-center justify-center">
                    <img
                      src={result.product.primaryImage}
                      alt={result.product.title}
                      className="max-h-full object-contain"
                    />
                  </div>

                  <div className="sm:col-span-7 space-y-3">
                    <h2 className="type-h3 text-[var(--text-primary)]">
                      {result.product.title}
                    </h2>

                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-warning)]">
                      <Star className="w-4 h-4 fill-[var(--color-warning)] text-[var(--color-warning)]" strokeWidth={1.75} />
                      <span>{result.product.rating}</span>
                      <span className="text-[var(--text-muted)] font-normal">
                        ({result.product.reviewCount.toLocaleString('en-IN')} reviews)
                      </span>
                    </div>

                    <div className="flex items-baseline gap-3 flex-wrap">
                      <span className="text-3xl font-extrabold text-[var(--color-success)] tabular-nums">
                        {result.product.lowestPrice > 0
                          ? `₹${result.product.lowestPrice.toLocaleString('en-IN')}`
                          : 'See Store'}
                      </span>
                      {result.product.highestPrice > result.product.lowestPrice && (
                        <span className="text-sm text-[var(--text-muted)] line-through tabular-nums">
                          ₹{result.product.highestPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      {(result.product.offers[0]?.discountPercentage || 0) > 0 && (
                        <span className="badge badge-success">
                          {result.product.offers[0].discountPercentage}% OFF
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button onClick={handleCopyLink} className="btn-secondary text-xs">
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>{copiedLink ? 'Copied!' : 'Copy Share Link'}</span>
                      </button>
                      <Link
                        href={`/product/${encodeURIComponent(result.product.id)}`}
                        className="btn-secondary text-xs"
                      >
                        Full Specs &amp; Chart
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-5 border-t border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-[var(--text-primary)]">
                      Stores Carrying This Exact Product
                    </h3>
                    <span className="text-xs font-semibold text-[var(--color-primary)]">
                      {result.product.offers.length} Store{result.product.offers.length > 1 ? 's' : ''} Found
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {result.product.offers.map((offer, idx) => {
                      const storeName =
                        offer.sellerName?.replace(/ Official Store$/, '') ||
                        RETAILER_METADATA[offer.retailerId]?.name ||
                        offer.retailerId;
                      const diff = offer.displayedPrice - result.product.lowestPrice;
                      return (
                        <a
                          key={`${offer.retailerId}-${offer.retailerProductId}-${idx}`}
                          href={offer.productUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                            idx === 0
                              ? 'bg-[var(--color-success-soft)]/50 border-[var(--color-success)]/40 hover:border-[var(--color-success)]'
                              : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-[var(--color-primary-soft)] border border-[var(--border-subtle)] font-bold text-xs text-[var(--color-primary)] uppercase flex items-center justify-center shrink-0">
                              {storeName.substring(0, 2)}
                            </div>
                            <div>
                              <div className="font-bold text-xs sm:text-sm text-[var(--text-primary)] flex items-center gap-2">
                                <span>{storeName}</span>
                                {idx === 0 && <span className="badge badge-success">Recommended</span>}
                              </div>
                              <div className="text-xs text-[var(--text-muted)]">
                                {offer.effectivePriceBreakdown?.notes?.[0] || offer.deliveryInfo}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 text-right shrink-0">
                            <div>
                              <div className="font-bold text-sm sm:text-base text-[var(--text-primary)] tabular-nums">
                                ₹{offer.displayedPrice.toLocaleString('en-IN')}
                              </div>
                              <div className="text-xs font-semibold text-[var(--color-success)]">
                                {idx === 0 ? 'Lowest Price' : `+₹${diff.toLocaleString('en-IN')} higher`}
                              </div>
                            </div>
                            <ExternalLink className="w-4 h-4 text-[var(--text-muted)]" strokeWidth={1.75} />
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="shopiq-card p-6 space-y-6">
                <div className="flex items-center bg-[var(--bg-elevated)] p-1 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold">
                  <button
                    onClick={() => setActiveTab('scanner')}
                    className={`flex-1 min-h-[40px] rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'scanner'
                        ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    Deal Scanner
                  </button>
                  <button
                    onClick={() => setActiveTab('drop')}
                    className={`flex-1 min-h-[40px] rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'drop'
                        ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    Price Verdict
                  </button>
                </div>

                <div className="space-y-3 text-center border-b border-[var(--border-subtle)] pb-6">
                  <h3 className="font-bold text-base text-[var(--text-primary)]">
                    {activeTab === 'scanner' ? 'Should you buy now?' : 'Price Rating'}
                  </h3>

                  <SpeedometerGauge
                    score={result.speedometerScore || 85}
                    verdict={result.buyRecommendation}
                    subtext={result.recommendationReason}
                  />
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase text-[var(--text-muted)] tracking-wider">
                    Price Breakdown
                  </h4>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-subtle)] space-y-0.5">
                      <span className="block text-[11px] text-[var(--text-muted)] uppercase font-semibold">Highest / MRP</span>
                      <span className="font-bold text-sm text-[var(--text-primary)] tabular-nums">
                        ₹{(result.priceStats?.highestPrice || result.product.highestPrice).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="p-3.5 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-subtle)] space-y-0.5">
                      <span className="block text-[11px] text-[var(--text-muted)] uppercase font-semibold">Average Price</span>
                      <span className="font-bold text-sm text-[var(--text-secondary)] tabular-nums">
                        ₹{(result.priceStats?.averagePrice || result.product.lowestPrice).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="p-3.5 bg-[var(--color-success-soft)] rounded-xl border border-[var(--color-success)]/30 space-y-0.5">
                      <span className="block text-[11px] text-[var(--color-success)] uppercase font-semibold">Lowest Live Price</span>
                      <span className="font-bold text-sm text-[var(--color-success)] tabular-nums">
                        ₹{(result.priceStats?.lowestPrice || result.product.lowestPrice).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="p-3.5 bg-[var(--color-primary-soft)] border border-[var(--color-primary)]/30 rounded-xl space-y-0.5">
                      <span className="block text-[11px] text-[var(--color-primary)] uppercase font-semibold">Stores Matched</span>
                      <span className="font-bold text-sm text-[var(--color-primary)] tabular-nums">
                        {result.product.offers.length + (result.otherStoreListings?.length || 0)} Options
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => router.push('/watchlist')}
                  className="btn-secondary w-full text-xs"
                >
                  <Bell className="w-4 h-4 text-[var(--color-primary)]" strokeWidth={1.75} />
                  <span>Track Price Drop in Watchlist</span>
                </button>
              </div>
            </div>
          </div>

          {result.otherStoreListings && result.otherStoreListings.length > 0 && (
            <div className="shopiq-card p-6 space-y-4">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[var(--color-primary)]" strokeWidth={1.75} />
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    More Stores &amp; Variants Matching &quot;{result.searchQuery}&quot;
                  </h3>
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  Compare other colors, storage variants, and store listings for this product across supported retailers.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {result.otherStoreListings.map((item) => (
                  <a
                    key={item.id}
                    href={item.productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] rounded-xl p-1.5 shrink-0 flex items-center justify-center">
                        <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold text-[var(--color-primary)] uppercase">{item.retailer}</span>
                        <h4 className="text-xs font-bold text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--color-primary)] transition-colors">
                          {item.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
                      <span className="text-sm font-bold text-[var(--color-success)] tabular-nums">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-semibold text-[var(--color-primary)] flex items-center gap-1">
                        <span>Visit</span>
                        <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function URLAnalyzerPage() {
  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main">
          <Suspense fallback={<div className="p-12 text-center text-[var(--text-muted)]">Loading Deal Scanner...</div>}>
            <URLAnalyzerContent />
          </Suspense>
        </div>
      </section>
      <TrendingNowStrip
        query="iphone"
        eyebrow="FEATURED COMPARISONS"
        title="Trending Now Across Stores"
        actionHref="/search"
      />
    </SiteLayout>
  );
}
