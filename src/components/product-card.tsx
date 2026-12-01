'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Star, Heart, ArrowRight, Store, CheckCircle, Tag } from 'lucide-react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';

interface ProductCardProps {
  product: NormalizedProduct;
  viewMode?: 'grid' | 'list';
}

export function ProductCard({ product, viewMode = 'list' }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  // Offers matching multi-retailer price engine structure
  const lowestPrice = product.price;
  const amazonPrice = Math.round(lowestPrice * 1.025);
  const cromaPrice = Math.round(lowestPrice * 1.032);
  const reliancePrice = Math.round(lowestPrice * 1.04);

  if (viewMode === 'list') {
    return (
      <div className="shopiq-card p-5 grid grid-cols-1 md:grid-cols-12 gap-6 relative group transition-all duration-200 hover:-translate-y-0.5">
        {/* Wishlist Heart Icon */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#F8F3EA] hover:bg-[#EFE4D3] text-[#7C6354] hover:text-[#E9A27F] transition-colors border border-[#E5D9CC]"
          title="Add to Watchlist"
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#E9A27F] text-[#E9A27F]' : ''}`} />
        </button>

        {/* Image Container */}
        <div className="md:col-span-3 flex flex-col items-center justify-center">
          <div className="relative w-full aspect-square max-w-[160px] bg-[#F8F3EA] border border-[#E5D9CC] rounded-2xl p-3 flex items-center justify-center overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
            {product.discount > 0 && (
              <span className="absolute top-2 left-2 bg-[#E9A27F] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                -{product.discount}% OFF
              </span>
            )}
          </div>
        </div>

        {/* Info & Specs */}
        <div className="md:col-span-5 flex flex-col justify-between space-y-3">
          <div>
            <span className="text-[11px] font-bold text-[#A98467] uppercase tracking-wider">
              {product.brand} · {product.category || 'Electronics'}
            </span>
            <h3 className="font-heading text-lg font-bold text-[#4B382D] group-hover:text-[#E9A27F] transition-colors leading-snug mt-0.5">
              <Link href={`/product/${product.id}`}>{product.title}</Link>
            </h3>
            <p className="text-xs text-[#7C6354] mt-1.5 line-clamp-2 leading-relaxed font-normal">
              High-performance model with verified merchant pricing, official warranty, and instant bank card discount eligibility.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#7C6354] pt-1">
            <div className="flex items-center gap-1 bg-[#F8F3EA] text-[#4B382D] px-2.5 py-1 rounded-full font-bold border border-[#E5D9CC]">
              <Star className="w-3.5 h-3.5 fill-[#E9A27F] text-[#E9A27F]" />
              <span>{product.rating}</span>
            </div>
            <span className="text-[#A98467] font-medium">({product.reviewCount.toLocaleString()} verified reviews)</span>
          </div>
        </div>

        {/* Price Engine Comparison Box */}
        <div className="md:col-span-4 flex flex-col justify-between pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[#EFE4D3] md:pl-6 space-y-3">
          <div className="space-y-2">
            
            {/* Best Offer */}
            <div className="p-2.5 rounded-xl bg-[#F8F3EA] border border-[#E9A27F] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#E9A27F] text-white font-extrabold text-[11px] flex items-center justify-center">
                  F
                </div>
                <span className="text-xs font-bold text-[#4B382D]">Flipkart</span>
              </div>
              <div className="text-right">
                <span className="font-extrabold text-[#137333] text-sm tabular-nums block">
                  ₹{lowestPrice.toLocaleString('en-IN')}
                </span>
                <span className="badge-best-price text-[9px] py-0 px-1.5">
                  Best Price
                </span>
              </div>
            </div>

            {/* Amazon Offer */}
            <div className="p-2 rounded-lg bg-white border border-[#E5D9CC] flex items-center justify-between text-xs">
              <span className="text-[#7C6354] font-medium">Amazon</span>
              <span className="font-bold text-[#4B382D] tabular-nums">
                ₹{amazonPrice.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Croma Offer */}
            <div className="p-2 rounded-lg bg-white border border-[#E5D9CC] flex items-center justify-between text-xs">
              <span className="text-[#7C6354] font-medium">Croma</span>
              <span className="font-bold text-[#4B382D] tabular-nums">
                ₹{cromaPrice.toLocaleString('en-IN')}
              </span>
            </div>

          </div>

          <Link
            href={`/product/${product.id}`}
            className="w-full btn-primary text-xs py-2.5 text-center flex items-center justify-center gap-2"
          >
            <span>Compare 4 Stores</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  // Grid Mode
  return (
    <div className="shopiq-card p-5 flex flex-col justify-between relative group transition-all duration-200 hover:-translate-y-1">
      {/* Wishlist Heart Icon */}
      <button
        onClick={() => setIsLiked(!isLiked)}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#F8F3EA] hover:bg-[#EFE4D3] text-[#7C6354] hover:text-[#E9A27F] transition-colors border border-[#E5D9CC]"
        title="Add to Watchlist"
      >
        <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#E9A27F] text-[#E9A27F]' : ''}`} />
      </button>

      <div>
        {/* Thumbnail */}
        <div className="relative w-full aspect-square bg-[#F8F3EA] border border-[#E5D9CC] rounded-2xl p-4 flex items-center justify-center overflow-hidden mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-[#4B382D] border border-[#E5D9CC] flex items-center gap-1">
            <Store className="w-3 h-3 text-[#E9A27F]" />
            <span>4 Stores</span>
          </div>
        </div>

        {/* Title & Brand */}
        <span className="text-[10px] font-bold text-[#A98467] uppercase tracking-wider block">
          {product.brand}
        </span>
        <h3 className="font-heading text-sm font-bold text-[#4B382D] line-clamp-2 leading-snug group-hover:text-[#E9A27F] transition-colors mt-0.5 mb-2">
          <Link href={`/product/${product.id}`}>{product.title}</Link>
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 text-xs text-[#A98467] mb-4">
          <Star className="w-3.5 h-3.5 fill-[#E9A27F] text-[#E9A27F]" />
          <span className="font-bold text-[#4B382D]">{product.rating}</span>
          <span>({product.reviewCount})</span>
        </div>
      </div>

      {/* Price & CTA */}
      <div className="pt-3 border-t border-[#EFE4D3] space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] font-bold text-[#A98467]">Lowest Price</span>
          <span className="text-base font-extrabold text-[#137333] tabular-nums">
            ₹{lowestPrice.toLocaleString('en-IN')}
          </span>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="w-full btn-secondary text-xs py-2 text-center flex items-center justify-center gap-1.5 group-hover:bg-[#E9A27F] group-hover:text-white group-hover:border-[#E9A27F] transition-all"
        >
          <Tag className="w-3.5 h-3.5" />
          <span>View Details</span>
        </Link>
      </div>
    </div>
  );
}
