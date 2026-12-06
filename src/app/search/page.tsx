'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { ProductCard } from '@/components/product-card';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { ProductSkeletonGrid } from '@/components/shop/ProductSkeletonGrid';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import {
  ProductFilterSidebar,
  PriceRangeOption,
  matchesPriceRange,
} from '@/components/shop/ProductFilterSidebar';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import { fetchProductsCached } from '@/lib/api/client-search-cache';
import {
  Search,
  SlidersHorizontal,
  Grid,
  List,
  PackageX,
  X,
  ChevronDown,
  RefreshCw,
} from 'lucide-react';

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const queryParam = searchParams.get('q') || 'iphone';
  const categoryParam = searchParams.get('category') || 'All';

  const [inputQuery, setInputQuery] = useState(queryParam);
  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [products, setProducts] = useState<NormalizedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc' | 'rating'>('relevance');
  const [visibleCount, setVisibleCount] = useState(12);

  // Filter state
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRangeOption['id']>('all');
  const [selectedRating, setSelectedRating] = useState<number>(0);

  const categories = ['All', 'Mobiles', 'Laptops', 'Audio', 'Wearables', 'Gaming', 'TVs', 'Cameras', 'Appliances', 'Fashion'];
  const brands = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).slice(0, 12)],
    [products]
  );

  useEffect(() => {
    setInputQuery(queryParam);
    setSelectedBrand('All');
    setSelectedPriceRange('all');
    setVisibleCount(12);
    setLoading(true);
    let active = true;

    fetchProductsCached(queryParam)
      .then((list) => {
        if (active) setProducts(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [queryParam]);

  // Debounce live typing search (450ms)
  useEffect(() => {
    const trimmed = inputQuery.trim();
    if (!trimmed || trimmed.toLowerCase() === queryParam.toLowerCase()) return;
    const t = setTimeout(() => {
      router.replace(`/search?q=${encodeURIComponent(trimmed)}`);
    }, 450);
    return () => clearTimeout(t);
  }, [inputQuery, queryParam, router]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(inputQuery.trim())}`);
    }
  };

  // Filter & Sort Logic
  const filteredProducts = products.filter((p) => {
    if (activeCategory !== 'All' && (p.category || '').toLowerCase() !== activeCategory.toLowerCase()) {
      return false;
    }
    if (!matchesPriceRange(p.price, selectedPriceRange)) {
      return false;
    }
    if (selectedBrand !== 'All' && p.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
      return false;
    }
    if (selectedRating > 0 && p.rating < selectedRating) {
      return false;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const paginatedProducts = sortedProducts.slice(0, visibleCount);
  const hasMore = visibleCount < sortedProducts.length;

  const clearFilters = () => {
    setActiveCategory('All');
    setSelectedBrand('All');
    setSelectedPriceRange('all');
    setSelectedRating(0);
  };

  const hasActiveFilters =
    activeCategory !== 'All' ||
    selectedBrand !== 'All' ||
    selectedPriceRange !== 'all' ||
    selectedRating > 0;

  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main">
          <Breadcrumbs items={[{ label: 'Shop & Search' }, { label: queryParam }]} />

          <PageMasthead
            index="01"
            eyebrow="LIVE STORE CATALOG"
            title={`Results for "${queryParam}"`}
            description="Side-by-side retail pricing verified across Indian electronics, audio, and fashion stores."
          />

          {/* Search & Department Filter Strip */}
          <div className="mb-8 space-y-4">
            <form onSubmit={handleSearchSubmit} className="max-w-2xl">
              <div className="bh-search-box relative flex items-center p-1.5 gap-2">
                <Search className="w-5 h-5 text-[var(--brand-plum)] ml-3 flex-shrink-0" strokeWidth={1.5} />
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="Search models, sneakers, headphones, or paste a store URL..."
                  className="w-full min-h-[44px] px-2 text-sm sm:text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] bg-transparent focus:outline-none"
                />
                {inputQuery && (
                  <button
                    type="button"
                    onClick={() => setInputQuery('')}
                    aria-label="Clear search"
                    className="w-10 h-10 flex items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
                <button type="submit" className="btn-primary px-5 sm:px-6 flex-shrink-0">
                  Search
                </button>
              </div>
            </form>

            {/* Horizontal Scrollable Category Chips */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results Bar Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="type-h2 text-[var(--text-primary)]">
                Results for &quot;{queryParam}&quot;
              </h1>
              <p className="text-sm text-[var(--text-muted)] mt-1 font-medium">
                Showing {paginatedProducts.length} of {sortedProducts.length} live verified products
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="lg:hidden btn-secondary text-xs"
              >
                <SlidersHorizontal className="w-4 h-4 text-[var(--color-primary)]" strokeWidth={1.75} />
                <span>Filters</span>
                {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />}
              </button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setSortBy(e.target.value as 'relevance' | 'price-asc' | 'price-desc' | 'rating')
                  }
                  className="input-field appearance-none pr-9 text-xs font-semibold cursor-pointer"
                >
                  <option value="relevance">Sort: Relevance</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown
                  className="w-4 h-4 text-[var(--text-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.75}
                />
              </div>

              <div className="flex items-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-1 gap-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                  title="Grid View"
                  aria-label="Grid View"
                >
                  <Grid className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                  title="List View"
                  aria-label="List View"
                >
                  <List className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Tags */}
          {hasActiveFilters && (
            <div className="shopiq-card flex flex-wrap items-center gap-2 mb-6 p-3.5">
              <span className="text-xs font-bold text-[var(--text-muted)] mr-1">Active Filters:</span>
              {activeCategory !== 'All' && (
                <span className="badge badge-accent">
                  Category: {activeCategory}
                  <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setActiveCategory('All')} strokeWidth={1.75} />
                </span>
              )}
              {selectedPriceRange !== 'all' && (
                <span className="badge badge-accent">
                  Price Filtered
                  <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setSelectedPriceRange('all')} strokeWidth={1.75} />
                </span>
              )}
              {selectedBrand !== 'All' && (
                <span className="badge badge-accent">
                  Brand: {selectedBrand}
                  <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setSelectedBrand('All')} strokeWidth={1.75} />
                </span>
              )}
              {selectedRating > 0 && (
                <span className="badge badge-accent">
                  Rating: {selectedRating}★ &amp; above
                  <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setSelectedRating(0)} strokeWidth={1.75} />
                </span>
              )}
              <button
                onClick={clearFilters}
                className="text-xs font-semibold text-[var(--color-primary)] hover:underline ml-auto cursor-pointer min-h-[36px] px-2"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Main Left-Filter + Product Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <ProductFilterSidebar
              isOpenMobile={isFilterOpen}
              categories={categories}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              brands={brands}
              selectedBrand={selectedBrand}
              onSelectBrand={setSelectedBrand}
              selectedPriceRange={selectedPriceRange}
              onSelectPriceRange={setSelectedPriceRange}
              selectedRating={selectedRating}
              onSelectRating={setSelectedRating}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={clearFilters}
            />

            <div className="lg:col-span-9 space-y-8">
              {loading ? (
                <ProductSkeletonGrid count={8} />
              ) : sortedProducts.length === 0 ? (
                <div className="shopiq-card p-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mx-auto border border-[var(--border-subtle)]">
                    <PackageX className="w-8 h-8" strokeWidth={1.75} />
                  </div>
                  <h3 className="type-h3 text-[var(--text-primary)]">No matching products found</h3>
                  <p className="prose-copy text-sm text-[var(--text-muted)] mx-auto">
                    We couldn&apos;t find products matching &quot;{queryParam}&quot; with current active filters. Try resetting filters or searching with a broader term.
                  </p>
                  <button onClick={clearFilters} className="btn-primary">
                    Clear Active Filters
                  </button>
                </div>
              ) : (
                <>
                  <div
                    className={
                      viewMode === 'grid'
                        ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5'
                        : 'space-y-4'
                    }
                  >
                    {paginatedProducts.map((p) => (
                      <ProductCard key={p.id} product={p} viewMode={viewMode} />
                    ))}
                  </div>

                  {hasMore && (
                    <div className="text-center pt-4">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + 12)}
                        className="btn-secondary px-8"
                      >
                        Load More Products ({sortedProducts.length - paginatedProducts.length} remaining)
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <TrendingNowStrip
        query="headphones"
        eyebrow="YOU MAY ALSO LIKE"
        title="Trending Audio & Accessories"
        actionHref="/category/audio"
      />
    </SiteLayout>
  );
}

export default function SearchResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <RefreshCw className="w-8 h-8 text-[var(--color-primary)] animate-spin" strokeWidth={1.75} />
        </div>
      }
    >
      <SearchResultsContent />
    </Suspense>
  );
}
