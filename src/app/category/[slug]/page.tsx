'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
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
import { Layers, SlidersHorizontal, ChevronDown } from 'lucide-react';

const CATEGORY_LINKS = [
  { label: 'Mobiles', href: '/category/mobiles', key: 'mobiles' },
  { label: 'Laptops', href: '/category/laptops', key: 'laptops' },
  { label: 'Audio', href: '/category/audio', key: 'audio' },
  { label: 'Smartwatches', href: '/category/wearables', key: 'wearables' },
  { label: 'TVs', href: '/category/tvs', key: 'tvs' },
  { label: 'Gaming', href: '/category/gaming', key: 'gaming' },
  { label: 'Cameras', href: '/category/cameras', key: 'cameras' },
  { label: 'Fashion', href: '/category/fashion', key: 'fashion' },
];

export default function CategoryPage() {
  const params = useParams();
  const slug = (params?.slug as string) || 'electronics';
  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1);

  const [products, setProducts] = useState<NormalizedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc' | 'rating'>('relevance');
  const [visibleCount, setVisibleCount] = useState(12);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRangeOption['id']>('all');
  const [selectedRating, setSelectedRating] = useState<number>(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedBrand('All');
    setSelectedPriceRange('all');
    setSelectedRating(0);
    setVisibleCount(12);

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

    fetchProductsCached(query)
      .then((list) => {
        if (active) setProducts(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const brands = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).slice(0, 12)],
    [products]
  );

  const sortedProducts = useMemo(() => {
    const filtered = products.filter((p) => {
      if (!matchesPriceRange(p.price, selectedPriceRange)) return false;
      if (selectedBrand !== 'All' && p.brand.toLowerCase() !== selectedBrand.toLowerCase()) return false;
      if (selectedRating > 0 && p.rating < selectedRating) return false;
      return true;
    });
    return filtered.sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, selectedPriceRange, selectedBrand, selectedRating, sortBy]);

  const paginatedProducts = sortedProducts.slice(0, visibleCount);
  const hasMore = visibleCount < sortedProducts.length;
  const hasActiveFilters = selectedBrand !== 'All' || selectedPriceRange !== 'all' || selectedRating > 0;

  const clearFilters = () => {
    setSelectedBrand('All');
    setSelectedPriceRange('all');
    setSelectedRating(0);
  };

  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-6">
          <Breadcrumbs items={[{ label: 'Categories', href: '/search' }, { label: categoryName }]} />

          <PageMasthead
            index="02"
            eyebrow="DEPARTMENT FEED"
            title={`${categoryName} Prices Across India`}
            description="Every in-stock listing compared live against retail MRP across 17 Indian e-commerce stores."
          />

          {/* Horizontal Scrollable Category Navigation */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORY_LINKS.map((sub) => {
              const active = slug.toLowerCase() === sub.key;
              return (
                <Link
                  key={sub.href}
                  href={sub.href}
                  className={`${
                    active ? 'btn-primary' : 'btn-secondary'
                  } rounded-full text-xs whitespace-nowrap shrink-0`}
                >
                  {sub.label}
                </Link>
              );
            })}
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-muted)] font-medium">
              Showing {paginatedProducts.length} of {sortedProducts.length} products in {categoryName}
            </p>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="lg:hidden btn-secondary text-xs"
              >
                <SlidersHorizontal className="w-4 h-4 text-[var(--color-primary)]" strokeWidth={1.75} />
                <span>Filters</span>
              </button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as 'relevance' | 'price-asc' | 'price-desc' | 'rating')
                  }
                  className="input-field appearance-none pr-9 text-xs font-semibold cursor-pointer"
                >
                  <option value="relevance">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown
                  className="w-4 h-4 text-[var(--text-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.75}
                />
              </div>
            </div>
          </div>

          {/* Sidebar + 2/3/4 Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <ProductFilterSidebar
              isOpenMobile={isFilterOpen}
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
                <div className="shopiq-card text-center py-16 p-8 space-y-4">
                  <h3 className="type-h3 text-[var(--text-primary)]">No live products found for {categoryName}</h3>
                  <p className="text-sm text-[var(--text-muted)]">
                    Try adjusting filters or browse another category.
                  </p>
                  {hasActiveFilters ? (
                    <button type="button" onClick={clearFilters} className="btn-primary">
                      Reset Filters
                    </button>
                  ) : (
                    <Link href="/search?q=iPhone" className="btn-primary inline-flex">
                      Browse All Products
                    </Link>
                  )}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                    {paginatedProducts.map((product) => (
                      <ProductCard key={product.id} product={product} viewMode="grid" />
                    ))}
                  </div>

                  {hasMore && (
                    <div className="text-center pt-4">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + 12)}
                        className="btn-secondary px-8"
                      >
                        Load More ({sortedProducts.length - paginatedProducts.length} more)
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
        query="smartwatch"
        eyebrow="SHOP MORE DEPARTMENTS"
        title="You May Also Like"
        actionHref="/search?q=smartwatch"
      />
    </SiteLayout>
  );
}
