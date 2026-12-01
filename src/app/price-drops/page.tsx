'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { TrendingDown, ArrowRight, ShieldCheck, Clock, Copy, ExternalLink, Tag, Sparkles } from 'lucide-react';
import { useToast } from '@/context/toast-context';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import Link from 'next/link';

export default function PriceDropsPage() {
  const [activeTab, setActiveTab] = useState<'hot' | 'drops' | 'under50k' | 'coupons'>('hot');
  const { showToast } = useToast();

  const [products, setProducts] = useState<NormalizedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      setLoading(true);
      try {
        const query = activeTab === 'under50k' ? 'headphones' : activeTab === 'drops' ? 'laptop' : 'iphone';
        const res = await fetch(`/api/products/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setProducts(data.products || []);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, [activeTab]);

  const filteredDeals = useMemo(() => {
    if (activeTab === 'under50k') {
      return products.filter((p) => p.price <= 50000);
    }
    return products;
  }, [activeTab, products]);

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast({
      title: `Coupon '${code}' Copied!`,
      description: 'Paste during checkout for instant savings.',
      type: 'success',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EA] text-[#4B382D] font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 w-full">
        {/* Banner */}
        <div className="bg-[#4B382D] text-white p-8 rounded-3xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-[#E5D9CC] relative overflow-hidden">
          <div className="space-y-2 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFCF7]/10 text-[#F3C1A6] text-xs font-bold border border-[#FFFCF7]/20">
              <TrendingDown className="w-3.5 h-3.5 text-[#E9A27F]" />
              <span>REAL-TIME PRICE DROPS</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#FFFCF7]">
              Price Drop Central
            </h1>
            <p className="text-sm text-[#F3C1A6]/90 max-w-xl">
              Track products that dropped in price today. Real-time timestamps &amp; verified merchant offers.
            </p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E5D9CC] pb-3">
          <button
            onClick={() => setActiveTab('hot')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
              activeTab === 'hot'
                ? 'bg-[#E9A27F] text-white shadow-sm'
                : 'bg-[#FFFCF7] text-[#4B382D] hover:bg-[#EFE4D3] border border-[#E5D9CC]'
            }`}
          >
            Hot Deals
          </button>
          <button
            onClick={() => setActiveTab('drops')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
              activeTab === 'drops'
                ? 'bg-[#E9A27F] text-white shadow-sm'
                : 'bg-[#FFFCF7] text-[#4B382D] hover:bg-[#EFE4D3] border border-[#E5D9CC]'
            }`}
          >
            Major Price Drops
          </button>
          <button
            onClick={() => setActiveTab('under50k')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
              activeTab === 'under50k'
                ? 'bg-[#E9A27F] text-white shadow-sm'
                : 'bg-[#FFFCF7] text-[#4B382D] hover:bg-[#EFE4D3] border border-[#E5D9CC]'
            }`}
          >
            Deals Under ₹50,000
          </button>
          <button
            onClick={() => setActiveTab('coupons')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
              activeTab === 'coupons'
                ? 'bg-[#E9A27F] text-white shadow-sm'
                : 'bg-[#FFFCF7] text-[#4B382D] hover:bg-[#EFE4D3] border border-[#E5D9CC]'
            }`}
          >
            Verified Bank Coupons
          </button>
        </div>

        {/* Coupon Section */}
        {activeTab === 'coupons' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { code: 'HDFC1500', title: 'HDFC Bank Credit Cards', desc: 'Flat ₹1,500 Instant Discount on orders above ₹15,000', store: 'Amazon / Flipkart' },
              { code: 'ICICIFEST', title: 'ICICI Bank Credit Cards', desc: '10% Instant Discount up to ₹2,000 on Electronics', store: 'Croma' },
              { code: 'SBISAVE', title: 'SBI Credit Card EMI', desc: 'Flat ₹2,500 Instant Cashback on Laptops & TVs', store: 'Reliance Digital' }
            ].map((c) => (
              <div key={c.code} className="shopiq-card p-6 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-bold text-[#A98467] uppercase tracking-wider">{c.store}</span>
                  <h3 className="font-heading text-lg font-bold text-[#4B382D] mt-1">{c.title}</h3>
                  <p className="text-xs text-[#7C6354] mt-2">{c.desc}</p>
                </div>
                <button
                  onClick={() => handleCopyCoupon(c.code)}
                  className="btn-secondary py-2.5 text-xs flex items-center justify-center gap-2"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code: <strong>{c.code}</strong></span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDeals.map((prod) => (
              <div key={prod.id} className="shopiq-card p-5 flex flex-col justify-between group">
                <div>
                  <div className="relative h-44 w-full bg-[#F8F3EA] rounded-2xl p-3 flex items-center justify-center overflow-hidden mb-4 border border-[#E5D9CC]">
                    <img
                      src={prod.image}
                      alt={prod.title}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    {prod.discount > 0 && (
                      <div className="absolute top-2.5 left-2.5 bg-[#E9A27F] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        -{prod.discount}% OFF
                      </div>
                    )}
                    <div className="absolute top-2.5 right-2.5 bg-white/90 text-[#4B382D] text-[10px] font-bold px-2 py-0.5 rounded-md border border-[#E5D9CC]">
                      {prod.retailer}
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-[#A98467] uppercase tracking-wider">{prod.brand}</span>
                  <h3 className="font-heading text-sm font-bold text-[#4B382D] line-clamp-2 leading-snug group-hover:text-[#E9A27F] transition-colors mt-0.5 mb-2">
                    <Link href={`/product/${encodeURIComponent(prod.id)}`}>{prod.title}</Link>
                  </h3>
                </div>

                <div className="pt-3 border-t border-[#EFE4D3] space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-[#4B382D] tabular-nums">
                      ₹{prod.price.toLocaleString('en-IN')}
                    </span>
                    {prod.originalPrice > prod.price && (
                      <span className="text-xs text-[#A98467] line-through tabular-nums">
                        ₹{prod.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/product/${encodeURIComponent(prod.id)}`}
                    className="w-full btn-secondary text-xs py-2 text-center flex items-center justify-center gap-1.5 group-hover:bg-[#E9A27F] group-hover:text-white group-hover:border-[#E9A27F] transition-all"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span>View Deal</span>
                  </Link>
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
