'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  ArrowRight,
  Link2,
  CheckCircle2,
  TrendingDown,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Store,
  Layers,
  Clock,
  Flame,
  Award
} from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';

interface HeroProps {
  featuredProduct?: NormalizedProduct | null;
}

const TYPING_PHRASES = [
  'iPhone 15 128GB',
  'MacBook Air M3',
  'Sony WH-1000XM5',
  'Samsung S24 Ultra',
  'boAt Airdopes',
  'Noise Smartwatch'
];

const TRUST_CLAIMS = [
  { text: 'Verified Shopping Assistant', bg: '#E8F8F0', color: '#008357', icon: 'shield' },
  { text: 'Live Indian E-Commerce Sync', bg: '#EFEFFF', color: '#312F80', icon: 'award' },
  { text: 'Real-Time Price Comparison Engine', bg: '#FFF8E7', color: '#B45309', icon: 'star' }
];

const RETAILER_TEST_LINKS = [
  { name: 'Croma', sample: 'https://www.croma.com/apple-iphone-17-pro-256gb-cosmic-orange-/p/317417', color: '#00B5B8' },
  { name: 'Reliance Digital', sample: 'https://www.reliancedigital.in/product/apple-iphone-15-128gb-green-lmiqm7-7533788', color: '#0078AD' },
  { name: 'Headphone Zone', sample: 'https://www.headphonezone.in/products/sony-ier-m500', color: '#5855E5' },
  { name: 'boAt', sample: 'https://www.boat-lifestyle.com/search/suggest.json?q=airdopes', color: '#E31E24' },
  { name: 'Amazon', sample: 'https://www.amazon.in/Apple-iPhone-15-128-GB/dp/B0CHX1W1XY', color: '#FF9900' },
];

export function Hero({ featuredProduct }: HeroProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [claimIndex, setClaimIndex] = useState(0);
  const [detectedRetailer, setDetectedRetailer] = useState<string | null>(null);

  // Typewriter effect for headline
  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];
    const typingSpeed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        setCharIndex((prev) => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  // Rotate trust claim pills
  useEffect(() => {
    const timer = setInterval(() => {
      setClaimIndex((prev) => (prev + 1) % TRUST_CLAIMS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Detect pasted URLs
  const handleQueryChange = (text: string) => {
    setQuery(text);
    const lower = text.toLowerCase();
    if (lower.includes('amazon.')) setDetectedRetailer('Amazon');
    else if (lower.includes('flipkart.')) setDetectedRetailer('Flipkart');
    else if (lower.includes('croma.')) setDetectedRetailer('Croma');
    else if (lower.includes('myntra.')) setDetectedRetailer('Myntra');
    else if (lower.includes('ajio.')) setDetectedRetailer('Ajio');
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

  const currentTypingText = TYPING_PHRASES[phraseIndex].slice(0, charIndex);
  const currentClaim = TRUST_CLAIMS[claimIndex];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 bg-gradient-to-b from-[#F8F3EA] via-[#FFFCF7] to-[#F8F3EA]">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-50/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. BuyHatke-Style Rotating Trust Claim Pill */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="text-xs sm:text-sm font-medium text-[#45556C]">ShopIQ is India’s</span>
          <div
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 shadow-xs"
            style={{ backgroundColor: currentClaim.bg, color: currentClaim.color }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{currentClaim.text}</span>
          </div>
        </div>

        {/* 2. Hero Headline Area */}
        <div className="text-center max-w-4xl mx-auto space-y-3 mb-8">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#5855E5]">
            Price History & Advanced Deal Engine
          </p>

          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-black text-[#020618] tracking-tight leading-[1.12]">
            Compare & Find Best Prices for{' '}
            <span className="text-[#5855E5] inline-block min-w-[200px] text-left">
              {currentTypingText}
              <span className="inline-block w-0.5 h-8 sm:h-12 bg-[#5855E5] ml-1 animate-pulse align-middle" />
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#45556C] max-w-2xl mx-auto font-normal leading-relaxed">
            Check real-time prices across top Indian stores side by side, spot artificial price hikes, and buy at the lowest point.
          </p>
        </div>

        {/* 3. The BuyHatke Signature Central Search / Link-Paste Bar */}
        <div className="max-w-3xl mx-auto mb-5">
          <form onSubmit={handleSearch} className="relative">
            <div className="bh-search-box flex items-center p-2 rounded-2xl shadow-xl shadow-slate-900/5">
              
              {/* Left Dynamic Indicator Icon */}
              <div className="pl-3 pr-2 flex items-center shrink-0">
                {detectedRetailer ? (
                  <Link2 className="w-6 h-6 text-[#5855E5] animate-bounce" />
                ) : (
                  <Search className="w-6 h-6 text-slate-400" />
                )}
              </div>

              {/* Search or URL Input */}
              <input
                type="text"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Paste any Amazon, Flipkart, Myntra product link or search..."
                className="w-full py-2.5 sm:py-3.5 px-2 text-sm sm:text-base text-slate-900 placeholder-slate-400 bg-transparent focus:outline-none font-medium"
              />

              {/* Detected Retailer Pill */}
              {detectedRetailer && (
                <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold mr-2 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>{detectedRetailer} Detected</span>
                </div>
              )}

              {/* Submit CTA Button */}
              <button
                type="submit"
                className="h-11 sm:h-12 px-5 sm:px-7 rounded-xl bg-[#5855E5] hover:bg-[#4744D4] text-white font-bold text-sm sm:text-base flex items-center gap-2 shadow-md hover:shadow-indigo-500/25 transition-all shrink-0 cursor-pointer active:scale-98"
              >
                <span>{detectedRetailer ? 'Track Price' : 'Compare Deals'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* 4. BuyHatke-Style "Test it live on" Retailer Row */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#45556C]">
            <span className="font-semibold text-slate-500">Test it live on:</span>
            {RETAILER_TEST_LINKS.map((ret) => (
              <button
                key={ret.name}
                type="button"
                onClick={() => {
                  setQuery(ret.sample);
                  setDetectedRetailer(ret.name);
                }}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-white border border-slate-200 hover:border-[#5855E5] hover:text-[#5855E5] shadow-2xs transition-all font-medium text-slate-800 cursor-pointer"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: ret.color }}
                />
                <span>{ret.name}</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </div>
        </div>

        {/* 5. Floating Real-Time Price Comparison Preview Card */}
        {featuredProduct && (
          <div className="max-w-3xl mx-auto my-8">
            <div className="bh-card-float bg-white border border-slate-200/80 rounded-2xl p-5 shadow-lg shadow-slate-900/4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#5855E5] bg-[#EFEFFF] px-2 py-0.5 rounded-md">
                    Live Price Radar
                  </span>
                  <h3 className="font-heading text-base font-bold text-slate-900 mt-1">
                    <a href={`/product/${encodeURIComponent(featuredProduct.id)}`} className="hover:text-[#5855E5] transition-colors">
                      {featuredProduct.title}
                    </a>
                  </h3>
                </div>
                <div className="flex items-baseline gap-2 shrink-0">
                  <span className="text-xs text-slate-500">Best Price:</span>
                  <span className="text-xl font-black text-emerald-600">
                    ₹{featuredProduct.price.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Live Retailer price rows */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                {(featuredProduct.offers && featuredProduct.offers.length > 0
                  ? featuredProduct.offers
                  : [
                      {
                        retailerId: featuredProduct.retailerId || 'croma',
                        retailer: featuredProduct.retailer,
                        retailerProductId: featuredProduct.retailerProductId,
                        price: featuredProduct.price,
                        originalPrice: featuredProduct.originalPrice,
                        discount: featuredProduct.discount,
                        productUrl: featuredProduct.productUrl,
                        availability: featuredProduct.availability,
                      },
                    ]
                )
                  .slice(0, 3)
                  .map((offer, idx) => (
                    <a
                      key={offer.retailerId + idx}
                      href={offer.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-xl border transition-all block hover:border-[#5855E5] ${
                        idx === 0
                          ? 'bg-emerald-50/70 border-emerald-300 ring-1 ring-emerald-400/30'
                          : 'bg-slate-50/60 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-800">{offer.retailer}</span>
                        {idx === 0 && (
                          <span className="text-[9px] font-bold text-white bg-emerald-600 px-1.5 py-0.2 rounded-full">
                            Best Price
                          </span>
                        )}
                      </div>
                      <span className="text-base font-extrabold text-slate-900 block">
                        ₹{offer.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-slate-500 flex items-center gap-1">
                        {offer.availability === 'IN_STOCK' ? 'In Stock · View Store' : 'Check Store'}
                        <ExternalLink className="w-2.5 h-2.5" />
                      </span>
                    </a>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* 6. BuyHatke-Style Trust & Stats Divider Bar */}
        <div className="mt-12 pt-6">
          <div className="flex items-center gap-2 max-w-4xl mx-auto px-2">
            <div className="flex-1 border-t border-dashed border-slate-300" />
            
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs sm:text-sm font-semibold text-[#008357]">
              <CheckCircle2 className="w-4 h-4 text-[#008357]" />
              <span><strong className="font-extrabold">8M+</strong> Active Shoppers</span>
            </span>

            <div className="flex-1 border-t border-dashed border-slate-300" />

            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs sm:text-sm font-semibold text-[#008357]">
              <CheckCircle2 className="w-4 h-4 text-[#008357]" />
              <span><strong className="font-extrabold">₹10K CR+</strong> Cash Saved</span>
            </span>

            <div className="flex-1 border-t border-dashed border-slate-300" />

            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs sm:text-sm font-semibold text-[#008357]">
              <CheckCircle2 className="w-4 h-4 text-[#008357]" />
              <span><strong className="font-extrabold">100K+</strong> Verified Stores</span>
            </span>

            <div className="flex-1 border-t border-dashed border-slate-300" />
          </div>
        </div>

      </div>
    </section>
  );
}
