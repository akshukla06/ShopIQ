'use client';

import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#FFFCF7] border-t border-[#E5D9CC] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#EFE4D3]">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#E9A27F] flex items-center justify-center text-white font-bold text-lg shadow-sm">
                S
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-[#4B382D]">
                Shop<span className="text-[#E9A27F]">IQ</span>
              </span>
            </Link>
            
            <p className="text-sm text-[#7C6354] max-w-sm leading-relaxed">
              Compare Smarter. Buy Better. ShopIQ empowers Indian consumers with transparent price history and real-time deal intelligence.
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#A98467]">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/price-drops" className="text-[#7C6354] hover:text-[#E9A27F] transition-colors">
                  Deals & Price Drops
                </Link>
              </li>
              <li>
                <Link href="/compare" className="text-[#7C6354] hover:text-[#E9A27F] transition-colors">
                  Compare Offers
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-[#7C6354] hover:text-[#E9A27F] transition-colors">
                  Price History
                </Link>
              </li>
              <li>
                <Link href="/watchlist" className="text-[#7C6354] hover:text-[#E9A27F] transition-colors">
                  Watchlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#A98467]">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/transparency" className="text-[#7C6354] hover:text-[#E9A27F] transition-colors">
                  Data Transparency
                </Link>
              </li>
              <li>
                <Link href="#" className="text-[#7C6354] hover:text-[#E9A27F] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-[#7C6354] hover:text-[#E9A27F] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-[#7C6354] hover:text-[#E9A27F] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A98467] gap-4">
          <p>© {new Date().getFullYear()} ShopIQ Technologies Inc. All rights reserved.</p>
          <p className="text-[11px]">
            Prices and availability updated regularly from supported public feeds & merchant partners.
          </p>
        </div>

      </div>
    </footer>
  );
}
