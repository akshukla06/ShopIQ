'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Heart, ArrowRight, ExternalLink, ShoppingBag, Check } from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { useShop } from '@/context/shop-context';
import { useToast } from '@/context/toast-context';

interface ProductCardProps {
  product: NormalizedProduct;
  viewMode?: 'grid' | 'list';
  badgeLabel?: string;
  badgeTone?: 'primary' | 'accent' | 'success' | 'warning';
  rank?: string;
  inverted?: boolean;
}

function ProductCardBase({
  product,
  viewMode = 'grid',
  badgeLabel,
  badgeTone = 'accent',
  rank,
  inverted = false,
}: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const { showToast } = useToast();
  const [justAdded, setJustAdded] = useState(false);

  const liked = isWishlisted(product.id);

  const realOffers =
    product.offers && product.offers.length > 0
      ? product.offers
      : [
          {
            retailerId: product.retailerId || 'croma',
            retailer: product.retailer,
            retailerProductId: product.retailerProductId,
            price: product.price,
            originalPrice: product.originalPrice,
            discount: product.discount,
            productUrl: product.productUrl,
            availability: product.availability,
            promoNote: product.promoNote,
          },
        ];

  const lowestOffer = realOffers[0];
  const secondaryOffers = realOffers.slice(1, 3);
  const storeCount = realOffers.length;
  const detailHref = `/product/${encodeURIComponent(product.id)}`;
  const secondImage = product.images && product.images.length > 1 ? product.images[1] : null;

  const computedBadgeText =
    badgeLabel || (product.discount >= 10 ? `${product.discount}% OFF` : storeCount > 1 ? `${storeCount} Stores` : undefined);
  const resolvedBadgeClass =
    badgeTone === 'success' || product.discount >= 10
      ? 'badge-success'
      : badgeTone === 'warning'
      ? 'badge-warning'
      : 'badge-accent';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 'Standard', 1);
    setJustAdded(true);
    showToast({
      title: 'Added to Bag',
      description: `${product.title.slice(0, 48)}${product.title.length > 48 ? '...' : ''}`,
      type: 'success',
    });
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--color-primary)] rounded-[var(--radius-frame)] p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 relative group transition-colors duration-150">
        <button
          type="button"
          onClick={handleToggleWishlist}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[var(--bg-elevated)] hover:bg-[var(--color-primary-soft)] text-[var(--text-muted)] hover:text-[var(--color-primary)] transition-colors border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer"
          aria-label={liked ? 'Remove from Wishlist' : 'Add to Wishlist'}
          title={liked ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart
            className={`w-4 h-4 ${liked ? 'fill-[var(--color-primary)] text-[var(--color-primary)]' : ''}`}
            strokeWidth={1.5}
          />
        </button>

        <div className="md:col-span-3 flex flex-col items-center justify-center">
          <Link
            href={detailHref}
            className="relative w-full aspect-[4/5] max-w-[180px] bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] rounded-[var(--radius-frame)] p-3 flex items-center justify-center overflow-hidden"
          >
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 45vw, 180px"
              unoptimized
              className={`object-contain p-2 transition-all duration-300 ${
                secondImage ? 'group-hover:opacity-0' : 'group-hover:scale-105'
              }`}
            />
            {secondImage && (
              <Image
                src={secondImage}
                alt={`${product.title} alternate view`}
                fill
                sizes="(max-width: 768px) 45vw, 180px"
                unoptimized
                className="object-contain p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            )}
            {product.discount > 0 && (
              <span className="badge badge-success absolute top-2 left-2 z-10">
                -{product.discount}%
              </span>
            )}
          </Link>
        </div>

        <div className="md:col-span-5 flex flex-col justify-between space-y-3">
          <div>
            <span className="text-[11px] font-bold text-[var(--color-primary)] uppercase tracking-[0.1em]">
              {product.brand} · {product.category || 'Electronics'}
            </span>
            <h3 className="font-heading text-lg font-bold text-[var(--text-primary)] leading-snug mt-1 pr-12 line-clamp-2">
              <Link href={detailHref} className="group-hover:text-[var(--color-primary)] transition-colors">
                {product.title}
              </Link>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-2 line-clamp-2 prose-copy">
              {product.highlights && product.highlights.length > 0
                ? product.highlights.slice(0, 2).join(' · ')
                : product.promoNote || `Verified store offer at ${lowestOffer.retailer}.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] pt-1">
            <div className="inline-flex items-center gap-1 font-bold text-[var(--text-primary)]">
              <Star className="w-3.5 h-3.5 fill-[var(--color-warning)] text-[var(--color-warning)]" strokeWidth={1.5} />
              <span>{product.rating}</span>
            </div>
            <span>({product.reviewCount.toLocaleString()} reviews)</span>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col justify-between pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[var(--border-subtle)] md:pl-6 space-y-3">
          <div className="space-y-2">
            <a
              href={lowestOffer.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-[var(--radius-frame)] bg-[var(--color-success-soft)] border border-[var(--color-success)]/30 flex items-center justify-between hover:border-[var(--color-success)] transition-colors min-h-[44px]"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--text-primary)]">{lowestOffer.retailer}</span>
              </div>
              <div className="text-right">
                <span className="font-bold text-[var(--color-success)] text-sm tabular-nums block">
                  ₹{lowestOffer.price.toLocaleString('en-IN')}
                </span>
                {lowestOffer.originalPrice > lowestOffer.price && (
                  <span className="text-[11px] text-[var(--text-muted)] line-through tabular-nums block">
                    ₹{lowestOffer.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </a>

            {secondaryOffers.map((offer) => (
              <a
                key={offer.retailerId}
                href={offer.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-[var(--radius-frame)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-between text-xs hover:border-[var(--brand-plum)] transition-colors min-h-[44px]"
              >
                <span className="text-[var(--text-secondary)] font-medium inline-flex items-center gap-1">
                  {offer.retailer}
                  <ExternalLink className="w-3 h-3 opacity-60" strokeWidth={1.5} />
                </span>
                <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                  ₹{offer.price.toLocaleString('en-IN')}
                </span>
              </a>
            ))}
          </div>

          <div className="flex gap-2">
            <button type="button" onClick={handleAddToCart} className="btn-secondary flex-1 text-xs">
              {justAdded ? (
                <Check className="w-4 h-4 text-[var(--color-success)]" strokeWidth={1.5} />
              ) : (
                <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
              )}
              <span>{justAdded ? 'In Bag' : 'Add to Bag'}</span>
            </button>
            <Link href={detailHref} className="btn-primary flex-1 text-xs">
              <span>{storeCount > 1 ? `Compare (${storeCount})` : 'Inspect'}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Standard Crisp Editorial Studio Card
  return (
    <article
      className={`group relative flex flex-col justify-between h-full transition-colors duration-150 ${
        inverted
          ? 'bg-white/6 border border-white/15 hover:border-[#F4C8EE]/60 rounded-[var(--radius-frame)] p-3 sm:p-4 text-white'
          : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--brand-plum)] rounded-[var(--radius-frame)] p-3 sm:p-4'
      }`}
    >
      <div>
        <div
          className={`relative w-full aspect-[4/5] rounded-[var(--radius-frame)] p-3 flex items-center justify-center overflow-hidden mb-3.5 ${
            inverted
              ? 'bg-white border border-white/20'
              : 'bg-[var(--bg-image-frame)] border border-[var(--border-subtle)]'
          }`}
        >
          <Link href={detailHref} className="relative w-full h-full block">
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 260px"
              unoptimized
              className={`object-contain p-1.5 transition-all duration-300 ${
                secondImage ? 'group-hover:opacity-0' : 'group-hover:scale-105'
              }`}
            />
            {secondImage && (
              <Image
                src={secondImage}
                alt={`${product.title} alternate view`}
                fill
                sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 260px"
                unoptimized
                className="object-contain p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            )}
          </Link>

          {rank ? (
            <span className="editorial-numeral absolute top-2 left-2.5 z-10 text-xl sm:text-2xl text-[#3A1063]/75 select-none">
              {rank}
            </span>
          ) : (
            computedBadgeText && (
              <span className={`badge ${resolvedBadgeClass} absolute top-2 left-2 z-10`}>
                {computedBadgeText}
              </span>
            )
          )}

          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={liked ? 'Remove from Wishlist' : 'Add to Wishlist'}
            title={liked ? 'Remove from Wishlist' : 'Add to Wishlist'}
            className={`absolute top-2 right-2 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#E5E0EE] flex items-center justify-center transition-all cursor-pointer sm:opacity-0 sm:group-hover:opacity-100 ${
              liked ? '!opacity-100 text-[#B81D78] border-[#B81D78]/40' : 'text-[#514866] hover:text-[#B81D78]'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${liked ? 'fill-[#B81D78] text-[#B81D78]' : ''}`}
              strokeWidth={1.5}
            />
          </button>

          <div className="absolute bottom-2 left-2 z-10 bg-white/95 text-[#150C26] border border-[#E5E0EE] px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 max-w-[85%] truncate">
            <span className="truncate">{storeCount > 1 ? `${storeCount} Stores` : lowestOffer.retailer}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 mb-1">
          <span
            className={`text-[11px] font-bold uppercase tracking-[0.1em] truncate ${
              inverted ? 'text-[#F4C8EE]' : 'text-[var(--color-primary)]'
            }`}
          >
            {product.brand}
          </span>
          <div
            className={`inline-flex items-center gap-1 text-[11px] font-semibold shrink-0 ${
              inverted ? 'text-white/85' : 'text-[var(--text-muted)]'
            }`}
          >
            <Star className="w-3 h-3 fill-[var(--color-warning)] text-[var(--color-warning)]" strokeWidth={1.5} />
            <span className="tabular-nums">{product.rating}</span>
          </div>
        </div>

        <h3
          className={`font-heading text-xs sm:text-sm font-bold line-clamp-2 leading-snug min-h-[2.4rem] ${
            inverted ? 'text-white' : 'text-[var(--text-primary)]'
          }`}
        >
          <Link
            href={detailHref}
            className={`transition-colors ${
              inverted ? 'hover:text-[#F4C8EE]' : 'group-hover:text-[var(--color-primary)]'
            }`}
          >
            {product.title}
          </Link>
        </h3>
      </div>

      <div
        className={`pt-3 mt-3 border-t space-y-2.5 ${
          inverted ? 'border-white/15' : 'border-[var(--border-subtle)]'
        }`}
      >
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
          <span
            className={`text-sm sm:text-base font-extrabold ${
              inverted ? 'text-[#34D399]' : 'text-[var(--color-success)]'
            }`}
          >
            ₹{lowestOffer.price.toLocaleString('en-IN')}
          </span>
          {lowestOffer.originalPrice > lowestOffer.price && (
            <span
              className={`text-[11px] line-through ${
                inverted ? 'text-white/55' : 'text-[var(--text-muted)]'
              }`}
            >
              ₹{lowestOffer.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
          {lowestOffer.discount > 0 && (
            <span
              className={`text-[11px] font-bold ${
                inverted ? 'text-[#F4C8EE]' : 'text-[var(--color-primary)]'
              }`}
            >
              {lowestOffer.discount}% off
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`w-full min-h-[42px] px-3 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            inverted
              ? 'bg-[#B81D78] hover:bg-[#991463] text-white'
              : 'btn-primary'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Add to Bag</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export const ProductCard = React.memo(ProductCardBase);
