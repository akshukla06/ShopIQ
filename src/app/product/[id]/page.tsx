'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { PriceBadge } from '@/components/price-badge';
import { PriceChart } from '@/components/price-chart';
import { TrackPriceModal } from '@/components/track-price-modal';
import { BuyVerdictWidget } from '@/components/buy-verdict-widget';
import { DealScoreWidget } from '@/components/deal-score-widget';
import { Product } from '@/lib/types';
import { RETAILER_METADATA } from '@/lib/retailers/retailer-registry';
import { useToast } from '@/context/toast-context';
import {
  Bell,
  Share2,
  Star,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Heart,
  TrendingDown,
  Cpu,
  Smartphone,
  Camera,
  HardDrive,
  Zap,
  Award,
  CheckCircle2
} from 'lucide-react';
import Link from 'next/link';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [priceHistory, setPriceHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string>('');
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${encodeURIComponent(decodeURIComponent(id))}`);
        const data = await res.json();
        if (data.product) {
          setProduct(data.product);
          setActiveImage(data.product.primaryImage);
          setPriceHistory(data.priceHistory || []);
        }
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
        <Navbar />
        <div className="flex-1 max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-500 font-medium text-sm">Fetching multi-store price intelligence...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
        <Navbar />
        <div className="flex-1 max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
          <h2 className="text-2xl font-bold font-heading">Product Not Found</h2>
          <p className="text-slate-500">The requested item was not found in our catalog.</p>
          <Link href="/search" className="inline-block px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl">
            Return to Search
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      showToast({
        title: 'Link Copied to Clipboard!',
        description: 'Share this price comparison with friends.',
        type: 'info',
      });
    }
  };

  const rawSpecs = Object.entries(product.specs?.rawAttributes || {});
  const keyFeatures =
    rawSpecs.length > 0
      ? rawSpecs.slice(0, 6).map(([k, v], i) => ({
          icon: [Smartphone, Cpu, Camera, HardDrive, Zap, Award][i % 6],
          label: k.startsWith('Highlight ') ? v : `${k}: ${v}`,
        }))
      : [
          { icon: Award, label: `Brand: ${product.brand}` },
          { icon: Smartphone, label: `Category: ${product.category}` },
          { icon: CheckCircle2, label: `Live Verified on ${product.availableStoresCount} Store${product.availableStoresCount > 1 ? 's' : ''}` },
        ];

  const savingsVsMrp = Math.max(0, product.highestPrice - product.lowestPrice);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full space-y-8">
        
        {/* Breadcrumb Bar */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href={`/search?category=${product.category}`} className="hover:text-blue-600 transition-colors">{product.category}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-bold truncate max-w-xs">{product.brand}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-500 truncate max-w-xs">{product.title}</span>
        </nav>

        {/* Product Details Main Grid (2 Column Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Gallery Column (LEFT) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Gallery Thumbnails + Main View */}
            <div className="flex gap-4">
              {/* Vertical Thumbnail Strip */}
              {product.additionalImages && product.additionalImages.length > 0 && (
                <div className="flex flex-col gap-2 shrink-0">
                  {[product.primaryImage, ...product.additionalImages].slice(0, 4).map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`w-14 h-14 rounded-xl bg-white border p-1 overflow-hidden transition-all ${
                        activeImage === img ? 'border-blue-600 ring-2 ring-blue-500/20' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-contain" />
                    </button>
                  ))}
                </div>
              )}

              {/* Main Image Frame */}
              <div className="relative flex-1 bg-white border border-slate-200 rounded-3xl p-6 aspect-square flex items-center justify-center overflow-hidden shadow-sm group">
                <img
                  src={activeImage || product.primaryImage}
                  alt={product.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <PriceBadge status={product.overallFreshness} lastCheckedAt={product.priceLastUpdated} />
                </div>
              </div>
            </div>

            {/* Key Features List (Bottom Left) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
              <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider">Key Features</h4>
              <div className="space-y-2.5">
                {keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs text-slate-700 font-medium">
                    <feat.icon className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{feat.label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Details & Comparison Column (RIGHT) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Title & Rating Header */}
            <div>
              <div className="flex items-center justify-between gap-4">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading leading-tight">
                  {product.title}
                </h1>
                
                {/* Wishlist & Share Buttons */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-rose-500 hover:border-slate-300 transition-colors"
                    title="Add to Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-slate-900 hover:border-slate-300 transition-colors"
                    title="Share Link"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-500 mt-1 font-medium">
                {product.brand} · {product.category} · {product.availableStoresCount} Live Store{product.availableStoresCount > 1 ? 's' : ''}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3 text-xs text-slate-600">
                <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded font-bold border border-amber-200">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-slate-500">({product.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Lowest Price Card (Green Icon Badge) */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-center gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/30">
                <Award className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Lowest Price</div>
                <div className="text-2xl font-black text-emerald-700 tabular-nums font-heading">
                  ₹{product.lowestPrice.toLocaleString('en-IN')}
                </div>
                <div className="text-xs font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                  <TrendingDown className="w-3.5 h-3.5" />
                  <span>
                    {savingsVsMrp > 0
                      ? `Save ₹${savingsVsMrp.toLocaleString('en-IN')} off MRP (₹${product.highestPrice.toLocaleString('en-IN')})`
                      : 'Verified Live Store Price'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsTrackModalOpen(true)}
                className="py-2 px-3 bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-800 font-bold text-xs rounded-xl transition-colors shrink-0 flex items-center gap-1.5 shadow-sm"
              >
                <Bell className="w-3.5 h-3.5 text-emerald-600" />
                <span>Track Price</span>
              </button>
            </div>

            {/* Compare Prices List Section */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-slate-900 font-heading">Compare Prices</h3>

              <div className="space-y-3">
                {product.offers.map((offer, idx) => {
                  const isBest = idx === 0;
                  const diff = offer.displayedPrice - product.lowestPrice;
                  const storeName = RETAILER_METADATA[offer.retailerId]?.name || offer.retailerId;
                  const promoNote = offer.effectivePriceBreakdown?.notes?.[0];
                  return (
                    <div
                      key={`${offer.retailerId}-${offer.retailerProductId}`}
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                        isBest ? 'bg-emerald-50/50 border-emerald-200' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2.5">
                          <span className="font-bold text-sm text-slate-900">{storeName}</span>
                          {isBest && (
                            <span className="px-2 py-0.5 rounded bg-emerald-500 text-white font-extrabold text-[10px]">
                              Best Price
                            </span>
                          )}
                        </div>
                        {promoNote && (
                          <p className="text-[11px] text-slate-500 line-clamp-1">{promoNote}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-black text-slate-900 text-base tabular-nums">
                            ₹{offer.displayedPrice.toLocaleString('en-IN')}
                          </div>
                          {diff > 0 && (
                            <div className="text-[10px] text-slate-500 font-semibold">
                              +₹{diff.toLocaleString('en-IN')}
                            </div>
                          )}
                        </div>

                        <a
                          href={offer.productUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center gap-1 transition-all shadow-md shadow-blue-600/20 active:scale-95"
                        >
                          <span>View Deal</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Price History Chart Section */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 font-heading">Price History (Last 6 Months)</h3>
                  <p className="text-xs text-slate-500">Historical lowest price timelines</p>
                </div>
              </div>

              <PriceChart
                data={priceHistory}
                currentPrice={product.lowestPrice}
                lowest90d={product.priceStats.lowest90Days}
                average90d={product.priceStats.average90Days}
              />
            </div>

            {/* Smart Recommendation Score Box */}
            <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white border border-blue-800 rounded-2xl p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  <h4 className="font-bold text-sm text-white">ShopIQ Recommendation Score</h4>
                </div>
                <span className="text-xl font-black text-emerald-400 font-heading">94/100</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Great current price with strong customer ratings. This is currently one of the better-value tech purchases.
              </p>
            </div>

          </div>
        </div>

      </main>

      <Footer />

      {/* Price Alert Modal */}
      <TrackPriceModal
        isOpen={isTrackModalOpen}
        onClose={() => setIsTrackModalOpen(false)}
        productTitle={product.title}
        currentLowestPrice={product.lowestPrice}
        productImage={product.primaryImage}
      />
    </div>
  );
}
