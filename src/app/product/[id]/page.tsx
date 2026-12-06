'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { ProductCarousel } from '@/components/shop/ProductCarousel';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import dynamic from 'next/dynamic';
import { PriceBadge } from '@/components/price-badge';
import { Product } from '@/lib/types';

const PriceChart = dynamic(
  () => import('@/components/price-chart').then((m) => m.PriceChart),
  {
    ssr: false,
    loading: () => <div className="h-64 rounded-2xl bg-[var(--bg-elevated)] animate-pulse" />,
  }
);
const TrackPriceModal = dynamic(
  () => import('@/components/track-price-modal').then((m) => m.TrackPriceModal),
  { ssr: false }
);
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { RETAILER_METADATA } from '@/lib/retailers/retailer-registry';
import { useToast } from '@/context/toast-context';
import { useShop } from '@/context/shop-context';
import {
  Bell,
  Share2,
  Star,
  ExternalLink,
  Sparkles,
  Heart,
  TrendingDown,
  Cpu,
  Smartphone,
  Camera,
  HardDrive,
  Zap,
  Award,
  CheckCircle2,
  ShoppingBag,
  ZoomIn,
  X,
  Check,
  ShieldCheck,
} from 'lucide-react';

function toNormalized(p: Product): NormalizedProduct {
  const best = p.offers?.[0];
  return {
    id: p.id,
    title: p.title,
    brand: p.brand,
    category: p.category,
    image: p.primaryImage,
    images: [p.primaryImage, ...(p.additionalImages || [])],
    price: p.lowestPrice,
    originalPrice: p.highestPrice,
    discount: best?.discountPercentage || 0,
    currency: 'INR',
    retailer: RETAILER_METADATA[p.lowestPriceRetailer]?.name || p.lowestPriceRetailer || 'Store',
    retailerId: p.lowestPriceRetailer,
    retailerProductId: best?.retailerProductId || p.id,
    productUrl: best?.productUrl || '#',
    availability: best?.availability === 'OUT_OF_STOCK' ? 'OUT_OF_STOCK' : 'IN_STOCK',
    rating: p.rating,
    reviewCount: p.reviewCount,
    lastUpdated: p.priceLastUpdated,
    offers: (p.offers || []).map((o) => ({
      retailerId: o.retailerId,
      retailer: RETAILER_METADATA[o.retailerId]?.name || o.retailerId,
      retailerProductId: o.retailerProductId,
      price: o.displayedPrice,
      originalPrice: o.mrp,
      discount: o.discountPercentage,
      productUrl: o.productUrl,
      availability: o.availability === 'OUT_OF_STOCK' ? 'OUT_OF_STOCK' : 'IN_STOCK',
    })),
  };
}

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { showToast } = useToast();
  const { addToCart, toggleWishlist, isWishlisted, recentlyViewed, recordViewedProduct } = useShop();

  const [product, setProduct] = useState<Product | null>(null);
  const [priceHistory, setPriceHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string>('');
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<string>('Standard');
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'reviews' | 'chart'>('overview');
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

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
          recordViewedProduct(toNormalized(data.product));
        }
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, recordViewedProduct]);

  if (loading) {
    return (
      <SiteLayout>
        <div className="container-main section-pad text-center">
          <div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--text-muted)] font-medium text-sm">
            Fetching multi-store price intelligence...
          </p>
        </div>
      </SiteLayout>
    );
  }

  if (!product) {
    return (
      <SiteLayout>
        <div className="container-main section-pad text-center space-y-4">
          <h2 className="type-h2">Product Not Found</h2>
          <p className="text-[var(--text-muted)]">The requested item was not found in our live catalog.</p>
          <Link href="/search" className="btn-primary inline-flex">
            Return to Search
          </Link>
        </div>
      </SiteLayout>
    );
  }

  const normalizedProduct = toNormalized(product);
  const liked = isWishlisted(product.id);

  const variantOptions = (() => {
    const cat = (product.category || '').toLowerCase();
    if (cat.includes('fashion') || product.title.toLowerCase().includes('shoe')) {
      return ['UK 7', 'UK 8', 'UK 9', 'UK 10'];
    }
    if (cat.includes('mobile') || cat.includes('laptop')) {
      return ['Standard', '128 GB', '256 GB', '512 GB'];
    }
    return ['Standard', 'Matte Black', 'Silver Edition'];
  })();

  const handleAddToCart = () => {
    addToCart(normalizedProduct, selectedVariant, 1);
    setJustAdded(true);
    showToast({
      title: 'Added to Shopping Bag',
      description: `${product.title} (${selectedVariant})`,
      type: 'success',
    });
    setTimeout(() => setJustAdded(false), 1500);
  };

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
          {
            icon: CheckCircle2,
            label: `Live Verified on ${product.availableStoresCount} Store${product.availableStoresCount > 1 ? 's' : ''}`,
          },
        ];

  const galleryImages = [product.primaryImage, ...(product.additionalImages || [])].filter(Boolean).slice(0, 5);
  const savingsVsMrp = Math.max(0, product.highestPrice - product.lowestPrice);
  const discountPct =
    product.highestPrice > product.lowestPrice
      ? Math.round(((product.highestPrice - product.lowestPrice) / product.highestPrice) * 100)
      : product.offers?.[0]?.discountPercentage || 0;

  const recentOther = recentlyViewed.filter((item) => item.id !== product.id).slice(0, 8);

  return (
    <SiteLayout>
      <section className="py-8 sm:py-10">
        <div className="container-main space-y-10">
          <Breadcrumbs
            items={[
              { label: product.category || 'Catalog', href: `/search?q=${encodeURIComponent(product.category || 'iphone')}` },
              { label: product.brand, href: `/search?q=${encodeURIComponent(product.brand)}` },
              { label: product.title },
            ]}
          />

          {/* Main Product Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Gallery with Thumbnails & Zoom */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
                {galleryImages.length > 1 && (
                  <div className="flex sm:flex-col gap-2 overflow-x-auto no-scrollbar shrink-0">
                    {galleryImages.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImage(img)}
                        className={`w-16 h-16 rounded-xl bg-[var(--bg-image-frame)] border p-1.5 overflow-hidden transition-all cursor-pointer shrink-0 ${
                          activeImage === img
                            ? 'border-[var(--color-primary)] ring-2 ring-[var(--color-primary-soft)]'
                            : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-contain" />
                      </button>
                    ))}
                  </div>
                )}

                <div
                  onClick={() => setIsZoomed(true)}
                  className="relative flex-1 bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] rounded-2xl p-6 aspect-square flex items-center justify-center overflow-hidden shadow-sm group cursor-zoom-in"
                >
                  <img
                    src={activeImage || product.primaryImage}
                    alt={product.title}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <PriceBadge status={product.overallFreshness} lastCheckedAt={product.priceLastUpdated} />
                  </div>
                  <button
                    type="button"
                    aria-label="Zoom image"
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-[var(--bg-surface)]/95 border border-[var(--border-subtle)] text-[var(--text-secondary)] flex items-center justify-center shadow-xs"
                  >
                    <ZoomIn className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Details, Variants, Price & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                      {product.brand} · {product.category}
                    </span>
                    <h1 className="type-h2 text-[var(--text-primary)] mt-1">{product.title}</h1>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleWishlist(normalizedProduct)}
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                        liked
                          ? 'bg-[var(--color-error-soft)] border-[var(--color-error)]/40 text-[var(--color-error)]'
                          : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--color-error)]'
                      }`}
                      title="Add to Wishlist"
                      aria-label="Add to Wishlist"
                    >
                      <Heart className={`w-4 h-4 ${liked ? 'fill-[var(--color-error)]' : ''}`} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={handleShare}
                      className="w-11 h-11 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--color-primary)] flex items-center justify-center transition-colors cursor-pointer"
                      title="Share Link"
                      aria-label="Share Link"
                    >
                      <Share2 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 mt-3 text-xs">
                  <div className="badge badge-warning">
                    <Star className="w-3.5 h-3.5 fill-[var(--color-warning)] text-[var(--color-warning)]" strokeWidth={1.75} />
                    <span>{product.rating}</span>
                  </div>
                  <span className="text-[var(--text-muted)]">({product.reviewCount.toLocaleString()} verified reviews)</span>
                  <span className="text-[var(--color-success)] font-semibold inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
                    In Stock across {product.availableStoresCount} Store{product.availableStoresCount > 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              {/* Price Display Box */}
              <div className="shopiq-card p-5 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-success)] block">
                      Lowest Live Price
                    </span>
                    <div className="flex items-baseline gap-3 mt-1 tabular-nums">
                      <span className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] font-heading">
                        ₹{product.lowestPrice.toLocaleString('en-IN')}
                      </span>
                      {product.highestPrice > product.lowestPrice && (
                        <span className="text-base text-[var(--text-muted)] line-through">
                          ₹{product.highestPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      {discountPct > 0 && <span className="badge badge-success">{discountPct}% OFF</span>}
                    </div>
                    <p className="text-xs text-[var(--color-success)] font-medium flex items-center gap-1 mt-1">
                      <TrendingDown className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>
                        {savingsVsMrp > 0
                          ? `Save ₹${savingsVsMrp.toLocaleString('en-IN')} vs MRP`
                          : 'Verified live retailer price'}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsTrackModalOpen(true)}
                    className="btn-secondary text-xs"
                  >
                    <Bell className="w-4 h-4 text-[var(--color-primary)]" strokeWidth={1.75} />
                    <span>Track Price</span>
                  </button>
                </div>

                {/* Size / Variant Selector */}
                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                  <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider block">
                    Select Variant / Option: <strong className="text-[var(--text-primary)]">{selectedVariant}</strong>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {variantOptions.map((variant) => (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`min-h-[40px] px-4 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          selectedVariant === variant
                            ? 'bg-[var(--color-primary-soft)] border-[var(--color-primary)] text-[var(--color-primary)]'
                            : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {variant}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Desktop Primary CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button type="button" onClick={handleAddToCart} className="btn-primary flex-1 text-sm">
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" strokeWidth={2} />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  {product.offers[0] && (
                    <a
                      href={product.offers[0].productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex-1 text-sm"
                    >
                      <span>Buy Direct on {RETAILER_METADATA[product.offers[0].retailerId]?.name || product.offers[0].retailerId}</span>
                      <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              </div>

              {/* Store Comparison List */}
              <div className="shopiq-card p-5 space-y-3">
                <h3 className="font-bold text-base text-[var(--text-primary)] font-heading">
                  Compare All Live Store Offers ({product.offers.length})
                </h3>
                <div className="space-y-2.5">
                  {product.offers.map((offer, idx) => {
                    const isBest = idx === 0;
                    const diff = offer.displayedPrice - product.lowestPrice;
                    const storeName = RETAILER_METADATA[offer.retailerId]?.name || offer.retailerId;
                    const promoNote = offer.effectivePriceBreakdown?.notes?.[0];
                    return (
                      <div
                        key={`${offer.retailerId}-${offer.retailerProductId}`}
                        className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                          isBest
                            ? 'bg-[var(--color-success-soft)]/50 border-[var(--color-success)]/40'
                            : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)]'
                        }`}
                      >
                        <div className="space-y-0.5 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-[var(--text-primary)]">{storeName}</span>
                            {isBest && <span className="badge badge-success">Best Price</span>}
                          </div>
                          {promoNote && <p className="text-xs text-[var(--text-muted)] line-clamp-1">{promoNote}</p>}
                        </div>

                        <div className="flex items-center gap-3 ml-auto">
                          <div className="text-right tabular-nums">
                            <div className="font-bold text-[var(--text-primary)] text-base">
                              ₹{offer.displayedPrice.toLocaleString('en-IN')}
                            </div>
                            {diff > 0 && (
                              <div className="text-xs text-[var(--text-muted)]">+₹{diff.toLocaleString('en-IN')}</div>
                            )}
                          </div>
                          <a
                            href={offer.productUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-xs"
                          >
                            <span>View Store</span>
                            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Product Information Tabs (Description, Specs, Reviews, Price History) */}
          <div className="shopiq-card p-5 sm:p-6 space-y-6">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-[var(--border-subtle)] pb-4">
              {[
                { id: 'overview', label: 'Description & Highlights' },
                { id: 'specs', label: 'Technical Specs' },
                { id: 'reviews', label: 'AI Deal Verdict & Reviews' },
                { id: 'chart', label: 'Price History Chart' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as 'overview' | 'specs' | 'reviews' | 'chart')}
                  className={`${
                    activeTab === t.id ? 'btn-primary' : 'btn-secondary'
                  } rounded-full text-xs whitespace-nowrap shrink-0`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="space-y-4">
                <h3 className="type-h3 text-[var(--text-primary)]">Product Overview</h3>
                <p className="prose-copy text-sm text-[var(--text-secondary)]">
                  {product.title} from {product.brand} is currently tracked live across {product.availableStoresCount}{' '}
                  verified Indian online retailer{product.availableStoresCount > 1 ? 's' : ''}. {product.dealVerdictReason}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                  {keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center gap-3 text-sm text-[var(--text-secondary)]"
                    >
                      <feat.icon className="w-4 h-4 text-[var(--color-primary)] shrink-0" strokeWidth={1.75} />
                      <span>{feat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="space-y-3">
                <h3 className="type-h3 text-[var(--text-primary)]">Technical Specifications</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      <tr>
                        <th className="py-3 px-4 font-semibold text-[var(--text-muted)] w-44">Brand</th>
                        <td className="py-3 px-4 text-[var(--text-primary)] font-medium">{product.brand}</td>
                      </tr>
                      <tr>
                        <th className="py-3 px-4 font-semibold text-[var(--text-muted)]">Category</th>
                        <td className="py-3 px-4 text-[var(--text-primary)] font-medium">{product.category}</td>
                      </tr>
                      {rawSpecs.map(([k, v]) => (
                        <tr key={k}>
                          <th className="py-3 px-4 font-semibold text-[var(--text-muted)]">{k}</th>
                          <td className="py-3 px-4 text-[var(--text-primary)]">{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl hero-ambient border border-[var(--border-subtle)] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[var(--color-primary)]" strokeWidth={1.75} />
                      <h4 className="font-bold text-base text-[var(--text-primary)]">ShopIQ Deal Verdict</h4>
                    </div>
                    <span className="badge badge-success font-heading">{product.dealQuality}</span>
                  </div>
                  <p className="prose-copy text-sm text-[var(--text-secondary)]">{product.dealVerdictReason}</p>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  <div className="text-3xl font-extrabold text-[var(--text-primary)] tabular-nums">{product.rating}</div>
                  <div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${
                            n <= Math.round(product.rating)
                              ? 'fill-[var(--color-warning)] text-[var(--color-warning)]'
                              : 'text-[var(--text-muted)]'
                          }`}
                          strokeWidth={1.75}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-1">
                      Based on {product.reviewCount.toLocaleString()} store buyer ratings
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'chart' && (
              <div className="space-y-4">
                <div>
                  <h3 className="type-h3 text-[var(--text-primary)]">Price Snapshot &amp; History</h3>
                  <p className="text-xs text-[var(--text-muted)]">MRP vs current live store pricing</p>
                </div>
                <PriceChart
                  data={priceHistory}
                  currentPrice={product.lowestPrice}
                  lowest90d={product.priceStats.lowest90Days}
                  average90d={product.priceStats.average90Days}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products Carousel */}
      <TrendingNowStrip
        query={product.brand || product.category || 'iphone'}
        eyebrow="SIMILAR & COMPETING MODELS"
        title="Related Products"
        subtitle="Other live-verified listings shoppers compare alongside this product."
        badgeLabel="Related"
        actionHref={`/search?q=${encodeURIComponent(product.brand || 'iphone')}`}
      />

      {/* Recently Viewed Carousel */}
      {recentOther.length > 0 && (
        <section className="section-pad border-t border-[var(--border-subtle)]">
          <div className="container-main">
            <ProductCarousel
              eyebrow="YOUR BROWSING HISTORY"
              title="Recently Viewed"
              subtitle="Pick up where you left off across compared stores."
              products={recentOther}
              badgeLabel="Viewed"
              badgeTone="accent"
            />
          </div>
        </section>
      )}

      {/* Mobile Sticky Add to Cart Bar */}
      <div className="md:hidden fixed bottom-[68px] left-0 right-0 z-[80] bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
        <div className="min-w-0">
          <div className="text-[11px] text-[var(--text-muted)] truncate">{product.title}</div>
          <div className="text-base font-extrabold text-[var(--color-success)] tabular-nums">
            ₹{product.lowestPrice.toLocaleString('en-IN')}
          </div>
        </div>
        <button type="button" onClick={handleAddToCart} className="btn-primary text-xs shrink-0 px-5">
          <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
          <span>{justAdded ? 'Added' : 'Add to Cart'}</span>
        </button>
      </div>

      {/* Image Zoom Lightbox Modal */}
      {isZoomed && (
        <div
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-[150] bg-[var(--neutral-900)]/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative max-w-2xl w-full bg-[var(--bg-image-frame)] rounded-2xl p-6 border border-[var(--border-subtle)] shadow-2xl">
            <button
              type="button"
              onClick={() => setIsZoomed(false)}
              aria-label="Close zoom"
              className="absolute top-3 right-3 w-11 h-11 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <img
              src={activeImage || product.primaryImage}
              alt={product.title}
              className="w-full max-h-[70vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}

      {/* Price Alert Modal */}
      {isTrackModalOpen && (
        <TrackPriceModal
          isOpen={isTrackModalOpen}
          onClose={() => setIsTrackModalOpen(false)}
          productTitle={product.title}
          currentLowestPrice={product.lowestPrice}
          productImage={product.primaryImage}
        />
      )}
    </SiteLayout>
  );
}
