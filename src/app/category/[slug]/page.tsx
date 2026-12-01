'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { PriceBadge } from '@/components/price-badge';
import { ArrowRight, Flame, Layers, Sparkles, ExternalLink } from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import Link from 'next/link';

export default function CategoryPage() {
  const params = useParams();
  const slug = (params?.slug as string) || 'electronics';
  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1);

  const [products, setProducts] = useState<NormalizedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      setLoading(true);
      try {
        const slugQueries: Record<string, string> = {
          mobiles: 'smartphone',
          laptops: 'laptop',
          headphones: 'headphones',
          audio: 'headphones',
          tvs: 'smart tv',
          gaming: 'playstation',
          cameras: 'camera',
          appliances: 'washing machine',
          fashion: 'shirt',
          wearables: 'smartwatch',
        };
        const query = slugQueries[slug.toLowerCase()] || slug;
        const res = await fetch(`/api/products/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryProducts();
  }, [slug]);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-600 selection:text-white">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 w-full">
        {/* Category Hero Banner */}
        <div className="bg-gradient-to-r from-indigo-950 via-zinc-900 to-purple-950 border border-indigo-500/30 text-white p-8 rounded-3xl shadow-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
            <Layers className="w-3.5 h-3.5" />
            <span>Category Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading">
            Compare Live {categoryName} Prices in India
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl">
            Live products, real store prices & instant deals fetched directly from Indian e-commerce API.
          </p>
        </div>

        {/* Subcategories Pills */}
        <div className="flex flex-wrap gap-2.5">
          {['Smartphones', 'Gaming Laptops', 'OLED TVs', 'Headphones', 'Smartwatches'].map((sub) => (
            <Link
              key={sub}
              href={`/search?q=${encodeURIComponent(sub)}`}
              className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-bold text-zinc-300 hover:text-white hover:border-indigo-500 transition-all"
            >
              {sub}
            </Link>
          ))}
        </div>

        {/* Products Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-white font-heading">
              Live Real Products in {categoryName}
            </h2>
            <span className="text-xs text-zinc-400">{products.length} live items found</span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div key={n} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 space-y-3 animate-pulse">
                  <div className="bg-zinc-800 rounded-2xl aspect-square" />
                  <div className="h-4 bg-zinc-800 rounded w-3/4" />
                  <div className="h-4 bg-zinc-800 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16 bg-zinc-900 rounded-3xl border border-zinc-800 p-8 space-y-3">
              <h3 className="text-lg font-bold text-white">No live products found for {categoryName}</h3>
              <p className="text-xs text-zinc-400">Try searching for generic terms like &quot;iPhone&quot; or &quot;Laptop&quot;.</p>
              <Link href="/search?q=iPhone" className="inline-block px-5 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl">
                Browse Real Products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 flex flex-col justify-between group hover:border-indigo-500/50 transition-all shadow-xl"
                >
                  <div>
                    <div className="relative mb-3 overflow-hidden rounded-2xl bg-zinc-950 aspect-square flex items-center justify-center p-2">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.discount > 0 && (
                        <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[10px]">
                          {product.discount}% OFF
                        </div>
                      )}
                    </div>

                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">{product.brand}</span>
                    <Link href={`/product/${encodeURIComponent(product.id)}`}>
                      <h3 className="font-bold text-sm text-white line-clamp-2 leading-snug group-hover:text-indigo-400 transition-colors">
                        {product.title}
                      </h3>
                    </Link>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-800">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-emerald-400 tabular-nums">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-zinc-500 line-through tabular-nums">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <div className="text-[11px] text-zinc-400 mt-1">
                      At <span className="font-semibold text-white">{product.retailer}</span>
                    </div>

                    <div className="mt-3 flex gap-2">
                      <Link
                        href={`/product/${encodeURIComponent(product.id)}`}
                        className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl text-xs flex items-center justify-center transition-colors"
                      >
                        Compare
                      </Link>
                      <a
                        href={product.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Store</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

