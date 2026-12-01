'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Heart,
  User,
  Menu,
  X,
  TrendingDown,
  Layers,
  History,
  LogOut,
  ChevronDown,
  Sparkles,
  Link2,
  Globe
} from 'lucide-react';
import { AuthModal } from '@/components/auth-modal';
import { useAuth } from '@/context/auth-context';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [compareDropdownOpen, setCompareDropdownOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <>
      {/* 1. BuyHatke-Style Top Campaign & Helper Strip */}
      <div className="w-full bg-[#4442B2] text-[#EFEFFF] text-xs py-2 px-4 sm:px-6 relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="text-sm">💡</span>
            <span className="font-normal text-[11px] sm:text-xs">
              Find Best Price by pasting any product link • <span className="font-bold">Works with Amazon, Flipkart, Myntra, Croma & 100+ stores</span>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-6 text-[11px] font-medium shrink-0">
            <div className="flex items-center gap-1.5 cursor-pointer opacity-90 hover:opacity-100 transition-opacity">
              <span>🇮🇳</span>
              <span>INR</span>
              <span className="font-bold">₹</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer opacity-90 hover:opacity-100 transition-opacity">
              <Globe className="w-3.5 h-3.5" />
              <span>English</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Sticky Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#E5D9CC] bg-[#FFFCF7]/95 backdrop-blur-md transition-all shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo & Brand Tag */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#5855E5] flex items-center justify-center text-white font-black text-xl shadow-sm group-hover:bg-[#4744D4] transition-colors shadow-indigo-600/20">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-2xl tracking-tight text-[#4B382D]">
                Shop<span className="text-[#5855E5]">IQ</span>
              </span>
              <span className="text-[10px] tracking-wider text-[#A98467] font-semibold uppercase -mt-1">
                Price History & Tracker
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            <Link
              href="/"
              className="text-sm font-semibold text-[#4B382D] hover:text-[#5855E5] transition-colors"
            >
              Home
            </Link>

            <Link
              href="/price-drops"
              className="text-sm font-semibold text-[#7C6354] hover:text-[#4B382D] transition-colors flex items-center gap-1.5"
            >
              <TrendingDown className="w-4 h-4 text-[#DF7149]" />
              <span>Deals</span>
            </Link>

            {/* Compare Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCompareDropdownOpen(true)}
              onMouseLeave={() => setCompareDropdownOpen(false)}
            >
              <button
                type="button"
                className="text-sm font-semibold text-[#7C6354] hover:text-[#4B382D] transition-colors flex items-center gap-1 cursor-pointer py-2"
              >
                <Layers className="w-4 h-4 text-[#A98467]" />
                <span>Compare</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {compareDropdownOpen && (
                <div className="absolute top-full left-0 w-52 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-2 py-2.5 space-y-1 z-50">
                  <Link
                    href="/compare"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-[#EFEFFF] hover:text-[#5855E5] transition-colors"
                  >
                    <span>⚡ Compare Everything</span>
                  </Link>
                  <Link
                    href="/search?category=Electronics"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-[#FFF3E4] hover:text-[#DF7149] transition-colors"
                  >
                    <span>📱 Electronics & Gadgets</span>
                  </Link>
                  <Link
                    href="/search?category=Grocery"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-[#E8F8F0] hover:text-[#008357] transition-colors"
                  >
                    <span>🛒 Grocery Compare</span>
                  </Link>
                  <Link
                    href="/search?category=Appliances"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-[#E7F3FF] hover:text-[#0284C7] transition-colors"
                  >
                    <span>🏠 Home Appliances</span>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/search"
              className="text-sm font-semibold text-[#7C6354] hover:text-[#4B382D] transition-colors flex items-center gap-1.5"
            >
              <History className="w-4 h-4 text-[#A98467]" />
              <span>Price History</span>
            </Link>

            <Link
              href="/url-analyzer"
              className="text-sm font-semibold text-[#7C6354] hover:text-[#4B382D] transition-colors flex items-center gap-1.5"
            >
              <Link2 className="w-4 h-4 text-[#5855E5]" />
              <span>URL Scanner</span>
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Quick Search Icon Button */}
            <Link
              href="/search"
              aria-label="Search products"
              className="p-2.5 rounded-full text-[#4B382D] hover:bg-[#EFE4D3] transition-colors"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* BuyHatke-Style Extension Pill CTA */}
            <a
              href="https://chrome.google.com/webstore"
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-3.5 rounded-lg bg-[#5855E5] hover:bg-[#4744D4] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.79-2.61L1.931 5.47zM12 17.455a5.45 5.45 0 0 1-4.727-2.727L3.32 21.576A11.97 11.97 0 0 0 12 24c6.627 0 12-5.373 12-12 0-.804-.08-1.59-.232-2.348H12v7.803z" />
              </svg>
              <span>Add to Chrome</span>
            </a>

            {/* BuyHatke-Style Onelist / Watchlist Button */}
            <Link
              href="/watchlist"
              aria-label="View Watchlist"
              className="h-9 px-3.5 rounded-lg bg-[#EFEFFF] hover:bg-[#E0E0FF] border border-[#D0CFFF] text-[#312F80] text-xs font-bold flex items-center gap-1.5 transition-all relative"
            >
              <Heart className="w-4 h-4 text-[#5855E5] fill-[#5855E5]/20" />
              <span>Onelist</span>
              <span className="w-2 h-2 rounded-full bg-[#DF7149]" />
            </Link>

            {/* Rebel User Profile / Sign In */}
            {user ? (
              <div className="flex items-center gap-2 ml-1">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFE4D3] border border-[#E5D9CC]">
                  <div className="w-6 h-6 rounded-full bg-[#DF7149] text-white flex items-center justify-center text-xs font-bold shadow-[0_0_8px_rgba(92,225,230,0.5)] border border-[#5CE1E6]/80">
                    {user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email?.charAt(0).toUpperCase() || 'R'}
                  </div>
                  <span className="text-xs font-bold text-[#4B382D] max-w-[100px] truncate">
                    {user.displayName || user.email?.split('@')[0]}
                  </span>
                </div>
                <button
                  onClick={() => logout()}
                  title="Sign Out"
                  className="p-2 rounded-full text-[#7C6354] hover:text-[#DF7149] hover:bg-[#EFE4D3] transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="rebel-btn-execute text-xs font-extrabold uppercase tracking-wider px-4 py-2 rounded-full flex items-center gap-1.5 cursor-pointer ml-1"
              >
                <User className="w-3.5 h-3.5" />
                <span>Join Us, Rebel</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <Link
              href="/watchlist"
              aria-label="View Watchlist"
              className="p-2 text-[#4B382D]"
            >
              <Heart className="w-5 h-5 text-[#5855E5]" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#4B382D] rounded-lg hover:bg-[#EFE4D3]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-[#E5D9CC] bg-[#FFFCF7] px-4 pt-4 pb-6 space-y-4">
            <nav className="flex flex-col space-y-3">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#4B382D] py-2 border-b border-[#EFE4D3]"
              >
                Home
              </Link>
              <Link
                href="/price-drops"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#7C6354] py-2 border-b border-[#EFE4D3]"
              >
                Deals & Steals
              </Link>
              <Link
                href="/compare"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#7C6354] py-2 border-b border-[#EFE4D3]"
              >
                Compare Everything
              </Link>
              <Link
                href="/search"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#7C6354] py-2 border-b border-[#EFE4D3]"
              >
                Price History
              </Link>
              <Link
                href="/url-analyzer"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#7C6354] py-2 border-b border-[#EFE4D3]"
              >
                URL Scanner
              </Link>
            </nav>

            <div className="pt-2 space-y-3">
              <a
                href="https://chrome.google.com/webstore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#5855E5] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.79-2.61L1.931 5.47zM12 17.455a5.45 5.45 0 0 1-4.727-2.727L3.32 21.576A11.97 11.97 0 0 0 12 24c6.627 0 12-5.373 12-12 0-.804-.08-1.59-.232-2.348H12v7.803z" />
                </svg>
                <span>Add Chrome Extension</span>
              </a>

              {user ? (
                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#EFE4D3] border border-[#E5D9CC]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#DF7149] text-white flex items-center justify-center text-sm font-bold shadow-[0_0_8px_rgba(92,225,230,0.5)] border border-[#5CE1E6]/80">
                      {user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email?.charAt(0).toUpperCase() || 'R'}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[#4B382D]">
                        {user.displayName || user.email?.split('@')[0]}
                      </span>
                      <span className="text-[10px] text-[#7C6354] uppercase tracking-wider font-semibold">
                        Rebel Member
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="p-2 rounded-xl bg-white/60 text-[#DF7149] hover:bg-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Out</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="w-full rebel-btn-execute py-3 text-center justify-center flex items-center gap-2 text-sm rounded-xl cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  <span>Join Us, Rebel / Sign In</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}
