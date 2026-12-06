'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import {
  Search,
  Heart,
  User,
  Menu,
  X,
  LogOut,
  ChevronDown,
  Sparkles,
  Sun,
  Moon,
  Store,
  ShoppingCart,
} from 'lucide-react';
import { ShopIQLogo } from '@/components/brand/ShopIQLogo';
import { useAuth } from '@/context/auth-context';
import { useTheme } from '@/context/theme-context';
import { useShop } from '@/context/shop-context';

const AuthModal = dynamic(
  () => import('@/components/auth-modal').then((m) => m.AuthModal),
  { ssr: false }
);

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { cartCount, setIsCartOpen, wishlistIds } = useShop();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHeaderSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = headerQuery.trim();
    if (!trimmed) {
      router.push('/search');
      return;
    }
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      router.push(`/url-analyzer?url=${encodeURIComponent(trimmed)}`);
    } else {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
    setMobileMenuOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    `min-h-[40px] px-3 text-sm font-semibold inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap relative ${
      active
        ? 'text-[var(--color-primary)] after:content-[""] after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:bg-[var(--color-primary)] after:rounded-full'
        : 'text-[var(--brand-plum)] hover:text-[var(--color-primary)]'
    }`;

  return (
    <>
      {/* Subtle Top Store Ticker */}
      <div className="w-full bg-[#3A1063] dark:bg-[#1E0B3B] text-white text-xs py-1.5 relative z-50">
        <div className="container-main flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#F4C8EE]" strokeWidth={1.5} />
            <span className="font-medium text-white/95">
              Live prices across Amazon, Flipkart, Myntra, Croma, Reliance Digital &amp; 12+ stores
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs font-medium shrink-0">
            <span className="px-2 py-0.5 rounded-full bg-white/15 text-white">INR ₹</span>
            <Link href="/stores" className="hover:underline inline-flex items-center gap-1 text-white/95">
              <Store className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>17 Live Stores</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header Matching Reference Image 2 */}
      <header
        className={`sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md transition-all duration-200 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="container-main">
          {/* Top Row: Logo Left | Pill Search Center | Icons Right */}
          <div
            className={`flex items-center justify-between gap-3 sm:gap-6 transition-all duration-200 ${
              scrolled ? 'py-2.5' : 'py-3.5'
            }`}
          >
            <Link href="/" className="shrink-0 flex items-center min-h-[44px]" aria-label="ShopIQ Home">
              <ShopIQLogo size={scrolled ? 'sm' : 'md'} />
            </Link>

            {/* Wide Centered Pill Search Bar with Magenta Action Button */}
            <form
              onSubmit={handleHeaderSearch}
              className="hidden md:flex items-center flex-1 max-w-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-full pl-5 pr-1.5 py-1 shadow-xs focus-within:border-[var(--color-primary)] focus-within:ring-2 focus-within:ring-[var(--color-primary-soft)] transition-all"
            >
              <input
                type="text"
                value={headerQuery}
                onChange={(e) => setHeaderQuery(e.target.value)}
                placeholder="Search products or paste a store URL..."
                className="w-full min-h-[40px] bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search products"
                className="w-10 h-10 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--text-on-primary)] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </form>

            {/* Right Utility Icons (Heart, Account, Cart Badge, Theme) */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <Link
                href="/search"
                aria-label="Search products"
                className="md:hidden w-11 h-11 rounded-full text-[var(--brand-plum)] hover:bg-[var(--bg-elevated)] flex items-center justify-center transition-colors"
              >
                <Search className="w-5 h-5" strokeWidth={1.75} />
              </Link>

              <Link
                href="/watchlist"
                aria-label="Wishlist & Watchlist"
                className="relative w-11 h-11 rounded-full text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] flex items-center justify-center transition-colors"
              >
                <Heart
                  className={`w-5 h-5 ${wishlistIds.length > 0 ? 'fill-[var(--color-primary)]' : ''}`}
                  strokeWidth={1.75}
                />
                {wishlistIds.length > 0 && (
                  <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#3A1063] dark:bg-[var(--color-primary)] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => logout()}
                    title={`Signed in as ${user.displayName || user.email} — Click to sign out`}
                    aria-label="Sign out"
                    className="min-h-[44px] px-2.5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--brand-plum)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#3A1063] dark:bg-[var(--color-primary)] text-white text-xs font-bold flex items-center justify-center">
                      {user.displayName
                        ? user.displayName.charAt(0).toUpperCase()
                        : user.email?.charAt(0).toUpperCase() || 'S'}
                    </span>
                    <LogOut className="w-4 h-4 text-[var(--text-muted)]" strokeWidth={1.75} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  aria-label="Sign In"
                  title="Sign In"
                  className="w-11 h-11 rounded-full text-[var(--brand-plum)] hover:bg-[var(--bg-elevated)] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <User className="w-5 h-5" strokeWidth={1.75} />
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label="Open Shopping Cart"
                className="relative w-11 h-11 rounded-full text-[var(--brand-plum)] hover:bg-[var(--bg-elevated)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5" strokeWidth={1.75} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--color-primary)] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle Light/Dark Theme"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="w-10 h-10 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--color-primary)] flex items-center justify-center transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-[var(--color-warning)]" strokeWidth={1.75} />
                ) : (
                  <Moon className="w-4 h-4 text-[var(--brand-plum)]" strokeWidth={1.75} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-11 h-11 text-[var(--brand-plum)] rounded-full hover:bg-[var(--bg-elevated)] flex items-center justify-center cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.75} />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={1.75} />
                )}
              </button>
            </div>
          </div>

          {/* Centered Horizontal Sub-Nav Matching Reference Image 2 (Categories, Deals, Trending, Brands + ShopIQ Tools) */}
          <nav
            className="hidden lg:flex items-center justify-center gap-5 border-t border-[var(--border-subtle)]/60 py-1.5"
            aria-label="Primary Navigation"
          >
            <div
              className="relative"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
            >
              <button
                type="button"
                className={navLinkClass(pathname?.startsWith('/category') || false)}
                onClick={() => setCategoriesOpen((v) => !v)}
              >
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" strokeWidth={1.75} />
              </button>

              {categoriesOpen && (
                <div className="absolute top-full left-0 w-56 bg-[var(--bg-surface)] rounded-2xl shadow-lg border border-[var(--border-subtle)] p-2 space-y-1 z-50 animate-fade-in">
                  {[
                    { href: '/category/mobiles', label: 'Mobiles & Smartphones' },
                    { href: '/category/laptops', label: 'Laptops & Workstations' },
                    { href: '/category/audio', label: 'Audio & Headphones' },
                    { href: '/category/wearables', label: 'Smartwatches & Wearables' },
                    { href: '/category/tvs', label: 'TVs & Monitors' },
                    { href: '/category/fashion', label: 'Fashion & Sneakers' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setCategoriesOpen(false)}
                      className="flex items-center px-3 min-h-[40px] rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--color-primary)] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/price-drops" className={navLinkClass(pathname === '/price-drops')}>
              <span>Deals</span>
            </Link>

            <Link href="/search" className={navLinkClass(pathname === '/search')}>
              <span>Trending</span>
            </Link>

            <Link href="/stores" className={navLinkClass(pathname === '/stores')}>
              <span>Brands</span>
            </Link>

            <Link href="/compare" className={navLinkClass(pathname === '/compare' || pathname === '/comparisons')}>
              <span>Compare</span>
            </Link>

            <Link href="/url-analyzer" className={navLinkClass(pathname === '/url-analyzer')}>
              <span>URL Scanner</span>
            </Link>

            <Link href="/ai-assistant" className={navLinkClass(pathname === '/ai-assistant')}>
              <span>AI Shopper</span>
            </Link>
          </nav>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pt-4 pb-6 space-y-4 animate-fade-in">
            <form onSubmit={handleHeaderSearch} className="md:hidden relative flex items-center gap-2">
              <input
                type="text"
                value={headerQuery}
                onChange={(e) => setHeaderQuery(e.target.value)}
                placeholder="Search products or paste URL..."
                className="input-field rounded-full pl-4 pr-12 text-sm"
              />
              <button
                type="submit"
                aria-label="Search"
                className="btn-primary px-4 shrink-0"
              >
                <Search className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </form>

            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5" aria-label="Mobile Navigation">
              {[
                { href: '/', label: 'Home' },
                { href: '/search', label: 'Trending & Catalog' },
                { href: '/price-drops', label: 'Deals & Offers' },
                { href: '/category/mobiles', label: 'Categories' },
                { href: '/stores', label: 'Brands & Stores' },
                { href: '/compare', label: 'Compare Matrix' },
                { href: '/url-analyzer', label: 'URL Deal Scanner' },
                { href: '/ai-assistant', label: 'AI Shopper' },
                { href: '/watchlist', label: 'Watchlist & Alerts' },
                { href: '/transparency', label: 'Data Transparency' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass(pathname === item.href)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-3 border-t border-[var(--border-subtle)] sm:hidden">
              {user ? (
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="btn-outline w-full text-[var(--color-error)]"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.75} />
                  <span>Sign Out</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="btn-primary w-full"
                >
                  <User className="w-4 h-4" strokeWidth={1.75} />
                  <span>Sign In to ShopIQ</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {authModalOpen && <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />}
    </>
  );
}
