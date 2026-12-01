'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { SpeedometerGauge } from '@/components/speedometer-gauge';
import { Product } from '@/lib/types';
import { 
  Link2, 
  Search, 
  Mic, 
  Share2, 
  Copy, 
  ExternalLink, 
  Star, 
  ChevronRight, 
  Bell, 
  TrendingUp, 
  TrendingDown,
  Check,
  Zap,
  Info
} from 'lucide-react';

function URLAnalyzerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialUrl =
    searchParams.get('url') ||
    'https://www.croma.com/apple-iphone-17-pro-256gb-cosmic-orange-/p/317417';

  const [url, setUrl] = useState(initialUrl);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'scanner' | 'drop'>('scanner');
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'2-3 Days' | '1 Week' | '1 Month'>('1 Month');

  const [result, setResult] = useState<{
    analyzedUrl: string;
    detectedRetailer: string;
    storeId: string;
    product: Product;
    speedometerScore: number;
    buyRecommendation: string;
    recommendationReason: string;
    priceStats: {
      highestPrice: number;
      averagePrice: number;
      lowestPrice: number;
      gifSalePrice?: number;
      primeDayPrice?: number;
    };
  } | null>(null);

  const performAnalysis = async (targetUrl: string) => {
    if (!targetUrl.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/url-analyzer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: targetUrl.trim() }),
      });
      const data = await res.json();
      if (data.product) {
        setResult(data);
      }
    } catch {
      setResult(null);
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
    { label: 'Croma iPhone 17 Pro', url: 'https://www.croma.com/apple-iphone-17-pro-256gb-cosmic-orange-/p/317417' },
    { label: 'Reliance iPhone 15', url: 'https://www.reliancedigital.in/product/apple-iphone-15-128gb-green-lmiqm7-7533788' },
    { label: 'Headphone Zone Sony', url: 'https://www.headphonezone.in/products/sony-ier-m500' },
  ];

  return (
    <div className="space-y-6">
      {/* BUYHATKE-STYLE TOP LINK INPUT BAR */}
      <form onSubmit={handleAnalyzeSubmit} className="max-w-4xl mx-auto">
        <div className="relative flex items-center bg-slate-900 border border-slate-700/80 rounded-full p-2 shadow-2xl">
          <Link2 className="w-5 h-5 text-slate-400 ml-4 mr-2 flex-shrink-0" />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste any Amazon, Flipkart, Snapdeal, or Tata CLiQ link or Search a Product..."
            className="w-full bg-transparent border-none text-sm text-white placeholder-slate-400 focus:outline-none pr-3"
          />
          <button
            type="button"
            className="p-2 text-slate-400 hover:text-blue-400 mr-2"
            title="Voice Search"
          >
            <Mic className="w-4 h-4" />
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 text-white font-black text-xs rounded-full shadow-lg transition-all flex-shrink-0"
          >
            {loading ? 'Fetching...' : 'Inspect Deal'}
          </button>
        </div>

        {/* Quick Sample Links */}
        <div className="flex items-center justify-center gap-2 mt-3 text-xs text-slate-400">
          <span className="font-semibold">Try sample link:</span>
          {sampleLinks.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setUrl(s.url);
                performAnalysis(s.url);
              }}
              className="px-3 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:border-blue-500 hover:text-white"
            >
              {s.label}
            </button>
          ))}
        </div>
      </form>

      {/* MAIN 2-COLUMN PRODUCT & DEAL SCANNER LAYOUT (MATCHING SCREENSHOT) */}
      {result && result.product && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          {/* LEFT & CENTER COLUMN: Product Hero, Price & Store Offers List (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
              {/* Top Retailer Tag */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 font-black text-xs border border-amber-500/30">
                  <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] flex items-center justify-center">a</span>
                  <span>{result.detectedRetailer}</span>
                </div>
                <span className="text-xs text-slate-400 font-semibold">Verified Live Product</span>
              </div>

              {/* Product Hero Image & Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-5 aspect-square bg-slate-950 rounded-2xl p-6 border border-slate-800 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.product.primaryImage}
                    alt={result.product.title}
                    className="max-h-full object-contain"
                  />
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <h1 className="text-xl font-black text-white leading-tight">
                    {result.product.title}
                  </h1>

                  <div className="flex items-center gap-2 text-xs text-amber-400 font-bold">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{result.product.rating}</span>
                    <span className="text-slate-400 font-normal">({result.product.reviewCount.toLocaleString('en-IN')} reviews)</span>
                  </div>

                  {/* Price Banner */}
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-black text-white">
                        ₹{result.product.lowestPrice.toLocaleString('en-IN')}
                      </span>
                      {result.product.highestPrice > result.product.lowestPrice && (
                        <span className="text-sm text-slate-500 line-through">
                          ₹{result.product.highestPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      {(result.product.offers[0]?.discountPercentage || 0) > 0 && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          {result.product.offers[0].discountPercentage}% OFF
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Share Icons */}
                  <div className="flex items-center gap-3 pt-1">
                    <span className="text-xs text-slate-400 font-semibold">Share on:</span>
                    <button
                      onClick={handleCopyLink}
                      className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700"
                      title="Copy Link"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    {copiedLink && <span className="text-xs text-emerald-400 font-bold">Copied!</span>}
                  </div>

                  {/* Primary Orange Buy Button (BuyHatke Style) */}
                  <div className="pt-2">
                    <a
                      href={result.product.offers[0]?.affiliateUrl || result.product.offers[0]?.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-sm text-center rounded-2xl shadow-xl transition-all"
                    >
                      Buy on {result.detectedRetailer}
                    </a>
                  </div>
                </div>
              </div>

              {/* COMPARE AVAILABLE PRICES LIST (BUYHATKE MATCHING) */}
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <h3 className="font-extrabold text-sm text-white flex items-center justify-between">
                  <span>Compare Available Prices</span>
                  <span className="text-xs font-semibold text-slate-400">{result.product.offers.length} Sellers Available</span>
                </h3>

                <div className="space-y-2">
                  {result.product.offers.map((offer, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 font-black text-xs text-slate-300 uppercase flex items-center justify-center">
                          {offer.retailerId.substring(0, 1)}
                        </div>
                        <div>
                          <div className="font-bold text-xs text-white capitalize">{offer.retailerId}</div>
                          <div className="text-[10px] text-slate-400">{offer.deliveryInfo}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-right">
                        <div>
                          <div className="font-black text-sm text-white">₹{offer.displayedPrice.toLocaleString('en-IN')}</div>
                          <div className="text-[10px] font-bold text-emerald-400">
                            {idx === 0 ? 'Lowest Price' : `${Math.round(((offer.displayedPrice - result.product.lowestPrice) / result.product.lowestPrice) * 100)}% Higher`}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Deal Scanner & Speedometer Gauge Card (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
              {/* Tab Header: Deal Scanner | Price Drop */}
              <div className="flex items-center bg-slate-950 p-1 rounded-2xl border border-slate-800 text-xs font-bold">
                <button
                  onClick={() => setActiveTab('scanner')}
                  className={`flex-1 py-2 rounded-xl transition-all ${
                    activeTab === 'scanner' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Deal Scanner
                </button>
                <button
                  onClick={() => setActiveTab('drop')}
                  className={`flex-1 py-2 rounded-xl transition-all ${
                    activeTab === 'drop' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Price Drop
                </button>
              </div>

              {/* "Should you buy now?" Section */}
              <div className="space-y-4 text-center border-b border-slate-800 pb-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-base text-white">Should you buy now?</h3>
                  {/* Timeframe Pills */}
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl text-[10px] font-bold">
                    {(['2-3 Days', '1 Week', '1 Month'] as const).map((tf) => (
                      <button
                        key={tf}
                        onClick={() => setSelectedTimeframe(tf)}
                        className={`px-2 py-0.5 rounded-lg ${
                          selectedTimeframe === tf ? 'bg-slate-800 text-white' : 'text-slate-400'
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                {/* SPEEDOMETER GAUGE METER */}
                <SpeedometerGauge
                  score={result.speedometerScore || 85}
                  verdict={result.buyRecommendation || 'Go Ahead & Buy now'}
                  subtext={result.recommendationReason || 'Optimal price point'}
                />
              </div>

              {/* PRICE STATS GRID MATCHING SCREENSHOT */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Price Stats</h4>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
                    <span className="block text-[10px] text-slate-400 uppercase font-bold">Highest Price ↑</span>
                    <span className="font-black text-sm text-white">
                      ₹{(result.priceStats?.highestPrice || result.product.highestPrice).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
                    <span className="block text-[10px] text-slate-400 uppercase font-bold">Average Price ⇅</span>
                    <span className="font-black text-sm text-slate-200">
                      ₹{(result.priceStats?.averagePrice || result.product.lowestPrice).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-0.5">
                    <span className="block text-[10px] text-slate-400 uppercase font-bold">Lowest Price ↓</span>
                    <span className="font-black text-sm text-emerald-400">
                      ₹{(result.priceStats?.lowestPrice || result.product.lowestPrice).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-0.5">
                    <span className="block text-[10px] text-amber-300 uppercase font-bold">Store MRP</span>
                    <span className="font-black text-sm text-amber-400">
                      ₹{result.product.highestPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* BOTTOM SET PRICE DROP ALERT BUTTON */}
              <div className="pt-2">
                <button
                  onClick={() => router.push(`/watchlist`)}
                  className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-2xl border border-slate-700 flex items-center justify-center gap-2 transition-colors"
                >
                  <Bell className="w-4 h-4 text-blue-400" />
                  <span>Set price drop alert to buy later</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function URLAnalyzerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<div className="p-12 text-center text-slate-400">Loading Deal Scanner...</div>}>
          <URLAnalyzerContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
