'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  ArrowRight,
  Link2,
  CheckCircle2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';

interface HeroProps {
  featuredProduct?: NormalizedProduct | null;
}

const HERO_SLIDES = [
  {
    topLine: 'Elevate Your Savings',
    mainLine: 'Shop the latest trends with live price precision',
    subtext:
      'Compare verified offers in real time across Amazon, Flipkart, Myntra, Croma, Reliance Digital & 12+ Indian stores.',
    ctaLabel: 'Explore Live Deals',
    ctaHref: '/price-drops',
    secondaryLabel: 'Browse All Products',
    secondaryHref: '/search',
    badge: '17+ Stores Synced Live',
  },
  {
    topLine: 'Compare Every Store',
    mainLine: 'Phones, laptops & sneakers at lowest verified prices',
    subtext:
      'See MRP markdowns, live bank card offers, and stock status side-by-side before checking out.',
    ctaLabel: 'Shop Smartphones',
    ctaHref: '/category/mobiles',
    secondaryLabel: 'Open Compare Matrix',
    secondaryHref: '/compare',
    badge: 'Real-Time INR Sync',
  },
  {
    topLine: 'Global Link Radar',
    mainLine: 'Paste any store link & reveal every retailer price',
    subtext:
      'Drop any Amazon, Flipkart, Croma, Apple, or global product link to verify whether today is the best time to buy.',
    ctaLabel: 'Open URL Scanner',
    ctaHref: '/url-analyzer',
    secondaryLabel: 'Ask AI Shopper',
    secondaryHref: '/ai-assistant',
    badge: 'Instant Deal Verdict',
  },
];

const RETAILER_TEST_LINKS = [
  { name: 'Amazon', sample: 'https://www.amazon.in/Apple-iPhone-15-128-GB/dp/B0CHX1W1XY' },
  { name: 'Flipkart', sample: 'https://www.flipkart.com/apple-iphone-15-blue-128-gb/p/itm387c20f1f5347?pid=MOBHQV9YZGYG64U7' },
  { name: 'Croma', sample: 'https://www.croma.com/apple-iphone-15-128gb-black-/p/324461' },
  { name: 'Reliance Digital', sample: 'https://www.reliancedigital.in/product/apple-iphone-15-128gb-green-lmiqm7-7533788' },
  { name: 'Myntra', sample: 'https://www.myntra.com/sports-shoes/nike/nike-run-defy-womens-road-running-shoes/36619104/buy' },
];

export function Hero({ featuredProduct }: HeroProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);
  const [detectedRetailer, setDetectedRetailer] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleQueryChange = (text: string) => {
    setQuery(text);
    const lower = text.toLowerCase();
    if (lower.includes('poorvika.')) setDetectedRetailer('Poorvika');
    else if (lower.includes('croma.')) setDetectedRetailer('Croma');
    else if (lower.includes('reliancedigital.')) setDetectedRetailer('Reliance Digital');
    else if (lower.includes('ajio.')) setDetectedRetailer('AJIO');
    else if (lower.includes('headphonezone.')) setDetectedRetailer('Headphone Zone');
    else if (lower.includes('amazon.')) setDetectedRetailer('Amazon');
    else if (lower.includes('flipkart.')) setDetectedRetailer('Flipkart');
    else if (lower.includes('myntra.')) setDetectedRetailer('Myntra');
    else if (lower.includes('http://') || lower.includes('https://')) setDetectedRetailer('Direct URL');
    else setDetectedRetailer(null);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (query.startsWith('http://') || query.startsWith('https://')) {
      router.push(`/url-analyzer?url=${encodeURIComponent(query.trim())}`);
    } else {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const activeSlide = HERO_SLIDES[slideIndex];

  return (
    <section className="pt-6 pb-10 sm:pt-8 sm:pb-12 border-b border-[var(--border-subtle)] hero-ambient">
      <div className="container-main space-y-6">
        {/* Introductory Banner Inspired by Reference Image 2 */}
        <div className="hero-banner-surface rounded-3xl p-6 sm:p-10 lg:p-12 shadow-lg border border-white/40 dark:border-white/10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Bold Typographic Focal Point */}
            <div className="lg:col-span-7 space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/65 dark:bg-white/15 border border-white/70 dark:border-white/15 backdrop-blur-xs text-[#250842] dark:text-white text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>{activeSlide.badge}</span>
              </div>

              <h1 className="font-heading tracking-tight leading-[1.08]">
                <span className="block text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[var(--hero-title-highlight)]">
                  {activeSlide.topLine}
                </span>
                <span className="block text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[var(--hero-title-ink)] mt-1.5">
                  {activeSlide.mainLine}
                </span>
              </h1>

              <p className="prose-copy text-sm sm:text-base text-[#250842]/90 dark:text-white/90 font-medium leading-relaxed">
                {activeSlide.subtext}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href={activeSlide.ctaHref} className="btn-primary px-7 text-sm">
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
                <Link
                  href={activeSlide.secondaryHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full text-sm font-bold bg-white/65 hover:bg-white text-[#3A1063] dark:bg-white/15 dark:hover:bg-white/25 dark:text-white border border-white/60 dark:border-white/20 transition-colors"
                >
                  <span>{activeSlide.secondaryLabel}</span>
                </Link>
              </div>
            </div>

            {/* Right Framed Product & Smartphone Composition + Live Multi-Store Spotlight */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl bg-white/55 dark:bg-black/30 border border-white/70 dark:border-white/15 backdrop-blur-md p-4 sm:p-5 shadow-md space-y-4">
                {featuredProduct ? (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3A1063] text-white text-[11px] font-bold">
                        <Smartphone className="w-3 h-3" strokeWidth={1.75} />
                        <span>Live Price Radar</span>
                      </span>
                      <span className="text-xs font-extrabold text-[var(--color-success)] bg-white/95 dark:bg-[#130E1E] border border-[var(--color-success)]/25 px-2.5 py-1 rounded-full tabular-nums">
                        Lowest ₹{featuredProduct.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <Link
                        href={`/product/${encodeURIComponent(featuredProduct.id)}`}
                        className="w-24 h-28 rounded-2xl bg-white border border-[#3A1063]/15 p-2 shrink-0 flex items-center justify-center shadow-sm"
                      >
                        <img
                          src={featuredProduct.image}
                          alt={featuredProduct.title}
                          className="w-full h-full object-contain"
                        />
                      </Link>
                      <div className="min-w-0 space-y-1">
                        <span className="text-[11px] font-bold text-[#B81D78] dark:text-[#F472B6] uppercase tracking-wider block">
                          {featuredProduct.brand}
                        </span>
                        <h3 className="font-heading text-sm sm:text-base font-extrabold text-[#160D28] dark:text-white line-clamp-2 leading-snug">
                          <Link
                            href={`/product/${encodeURIComponent(featuredProduct.id)}`}
                            className="hover:underline"
                          >
                            {featuredProduct.title}
                          </Link>
                        </h3>
                        {featuredProduct.originalPrice > featuredProduct.price && (
                          <div className="text-xs text-[#514866] dark:text-white/70 line-through tabular-nums">
                            MRP ₹{featuredProduct.originalPrice.toLocaleString('en-IN')}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      {(featuredProduct.offers && featuredProduct.offers.length > 0
                        ? featuredProduct.offers
                        : [
                            {
                              retailerId: featuredProduct.retailerId || 'croma',
                              retailer: featuredProduct.retailer,
                              price: featuredProduct.price,
                              productUrl: featuredProduct.productUrl,
                            },
                          ]
                      )
                        .slice(0, 2)
                        .map((offer, idx) => (
                          <a
                            key={offer.retailerId + idx}
                            href={offer.productUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-2.5 rounded-xl border transition-colors block ${
                              idx === 0
                                ? 'bg-white border-[#047857]/40 dark:bg-black/40'
                                : 'bg-white/75 border-white/70 hover:bg-white dark:bg-black/25 dark:border-white/15'
                            }`}
                          >
                            <div className="text-[11px] font-bold text-[#514866] dark:text-white/75 truncate">
                              {offer.retailer}
                            </div>
                            <div className="text-sm font-extrabold text-[#160D28] dark:text-white tabular-nums flex items-center justify-between">
                              <span>₹{offer.price.toLocaleString('en-IN')}</span>
                              <ExternalLink className="w-3 h-3 opacity-65" strokeWidth={1.75} />
                            </div>
                          </a>
                        ))}
                    </div>
                  </>
                ) : (
                  <div className="py-10 text-center space-y-2 text-[#3A1063] dark:text-white">
                    <Smartphone className="w-10 h-10 mx-auto opacity-80" strokeWidth={1.5} />
                    <p className="font-heading font-bold text-base">Live Multi-Store Radar Ready</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Banner Slide Controls */}
          <div className="flex items-center justify-between gap-4 pt-5 mt-6 border-t border-white/35 dark:border-white/10">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.topLine}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex
                      ? 'w-7 bg-[#3A1063] dark:bg-white'
                      : 'w-2.5 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-full bg-white/70 hover:bg-white text-[#3A1063] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="w-9 h-9 rounded-full bg-white/70 hover:bg-white text-[#3A1063] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {/* Live Search & Global URL Paste Strip Below Hero Banner */}
        <div className="max-w-4xl mx-auto space-y-3 pt-1">
          <form onSubmit={handleSearch}>
            <div className="bh-search-box flex items-center p-1.5 gap-2">
              <div className="pl-3.5 flex items-center shrink-0">
                {detectedRetailer ? (
                  <Link2 className="w-5 h-5 text-[var(--color-primary)]" strokeWidth={1.75} />
                ) : (
                  <Search className="w-5 h-5 text-[var(--brand-plum)]" strokeWidth={1.75} />
                )}
              </div>

              <input
                type="text"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search products (e.g. iPhone 16, laptop, sneakers) or paste a store URL..."
                className="w-full min-h-[44px] px-2 text-sm sm:text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] bg-transparent focus:outline-none"
              />

              {detectedRetailer && (
                <span className="hidden sm:inline-flex badge badge-success shrink-0">
                  {detectedRetailer}
                </span>
              )}

              <button type="submit" className="btn-primary shrink-0 px-5 sm:px-6">
                <span>{detectedRetailer ? 'Scan Link' : 'Compare'}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="font-semibold text-[var(--text-muted)]">Test live URL:</span>
            {RETAILER_TEST_LINKS.map((ret) => (
              <button
                key={ret.name}
                type="button"
                onClick={() => {
                  setQuery(ret.sample);
                  setDetectedRetailer(ret.name);
                }}
                className="min-h-[34px] inline-flex items-center gap-1.5 px-3 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--color-primary)] text-[var(--text-secondary)] hover:text-[var(--color-primary)] transition-colors font-medium cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
                <span>{ret.name}</span>
                <ExternalLink className="w-3 h-3 opacity-60" strokeWidth={1.75} />
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[var(--color-success)]" strokeWidth={1.75} />
              <span><strong className="text-[var(--text-primary)]">17</strong> Live Stores</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)]" strokeWidth={1.75} />
              <span><strong className="text-[var(--text-primary)]">Real-Time</strong> INR Sync</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[var(--brand-plum)]" strokeWidth={1.75} />
              <span><strong className="text-[var(--text-primary)]">Direct</strong> Store Checkout</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
