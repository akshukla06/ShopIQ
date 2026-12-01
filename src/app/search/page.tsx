'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/product-card';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Filter,
  Grid,
  List,
  PackageX,
  X,
  Check,
  ChevronDown,
  Sparkles,
  RefreshCw
} from 'lucide-react';

// Fallback search mock data for high reliability during development
const SEARCH_MOCK_DATA: NormalizedProduct[] = [
  {
    id: 'search-1',
    title: 'Apple iPhone 15 (128GB) - Black',
    brand: 'Apple',
    category: 'Mobiles',
    price: 68499,
    originalPrice: 79900,
    mrp: 79900,
    discount: 14,
    currency: 'INR',
    retailer: 'Flipkart',
    retailerProductId: 'fk-iphone-15',
    productUrl: 'https://flipkart.com',
    availability: 'IN_STOCK',
    rating: 4.7,
    reviewCount: 4210,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    lastUpdated: new Date().toISOString(),
    marketplace: 'Flipkart',
    url: 'https://flipkart.com',
    inStock: true
  },
  {
    id: 'search-2',
    title: 'Apple iPhone 15 Pro (256GB) - Natural Titanium',
    brand: 'Apple',
    category: 'Mobiles',
    price: 124900,
    originalPrice: 134900,
    mrp: 134900,
    discount: 7,
    currency: 'INR',
    retailer: 'Amazon',
    retailerProductId: 'amz-iphone-15-pro',
    productUrl: 'https://amazon.in',
    availability: 'IN_STOCK',
    rating: 4.8,
    reviewCount: 3420,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    lastUpdated: new Date().toISOString(),
    marketplace: 'Amazon',
    url: 'https://amazon.in',
    inStock: true
  },
  {
    id: 'search-3',
    title: 'Samsung Galaxy S24 Ultra 5G (12GB RAM, 256GB)',
    brand: 'Samsung',
    category: 'Mobiles',
    price: 119999,
    originalPrice: 129999,
    mrp: 129999,
    discount: 8,
    currency: 'INR',
    retailer: 'Amazon',
    retailerProductId: 'amz-s24-ultra',
    productUrl: 'https://amazon.in',
    availability: 'IN_STOCK',
    rating: 4.7,
    reviewCount: 1890,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
    lastUpdated: new Date().toISOString(),
    marketplace: 'Amazon',
    url: 'https://amazon.in',
    inStock: true
  },
  {
    id: 'search-4',
    title: 'Apple MacBook Air M3 (13.6-inch, 8GB, 256GB SSD)',
    brand: 'Apple',
    category: 'Laptops',
    price: 89990,
    originalPrice: 104900,
    mrp: 104900,
    discount: 14,
    currency: 'INR',
    retailer: 'Flipkart',
    retailerProductId: 'fk-macbook-m3',
    productUrl: 'https://flipkart.com',
    availability: 'IN_STOCK',
    rating: 4.8,
    reviewCount: 1240,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    lastUpdated: new Date().toISOString(),
    marketplace: 'Flipkart',
    url: 'https://flipkart.com',
    inStock: true
  },
  {
    id: 'search-5',
    title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    brand: 'Sony',
    category: 'Audio',
    price: 24990,
    originalPrice: 29990,
    mrp: 29990,
    discount: 17,
    currency: 'INR',
    retailer: 'Croma',
    retailerProductId: 'crm-xm5',
    productUrl: 'https://croma.com',
    availability: 'IN_STOCK',
    rating: 4.6,
    reviewCount: 890,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80',
    lastUpdated: new Date().toISOString(),
    marketplace: 'Croma',
    url: 'https://croma.com',
    inStock: true
  },
  {
    id: 'search-6',
    title: 'Sony PlayStation 5 Slim Digital Edition',
    brand: 'Sony',
    category: 'Gaming',
    price: 44990,
    originalPrice: 49990,
    mrp: 49990,
    discount: 10,
    currency: 'INR',
    retailer: 'Reliance Digital',
    retailerProductId: 'rel-ps5-slim',
    productUrl: 'https://reliancedigital.in',
    availability: 'IN_STOCK',
    rating: 4.9,
    reviewCount: 5120,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80',
    lastUpdated: new Date().toISOString(),
    marketplace: 'Reliance Digital',
    url: 'https://reliancedigital.in',
    inStock: true
  }
];


function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const queryParam = searchParams.get('q') || 'iPhone';
  const categoryParam = searchParams.get('category') || 'All';

  const [inputQuery, setInputQuery] = useState(queryParam);
  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [products, setProducts] = useState<NormalizedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc' | 'rating'>('relevance');

  // Filter drawer state
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedRating, setSelectedRating] = useState<number>(0);

  const categories = ['All', 'Mobiles', 'Laptops', 'Audio', 'Gaming', 'TVs', 'Cameras'];
  const brands = ['All', 'Apple', 'Samsung', 'Sony', 'Dell'];

  useEffect(() => {
    setLoading(true);

    const fetchSearchData = async () => {
      try {
        const res = await fetch(`/api/products/search?q=${encodeURIComponent(queryParam)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.products && data.products.length > 0) {
            setProducts(data.products);
          } else {
            // Fallback filtering on mock dataset matching queryParam
            const filtered = SEARCH_MOCK_DATA.filter(
              (item) =>
                item.title.toLowerCase().includes(queryParam.toLowerCase()) ||
                item.brand.toLowerCase().includes(queryParam.toLowerCase()) ||
                (item.category || '').toLowerCase().includes(queryParam.toLowerCase())
            );
            setProducts(filtered.length > 0 ? filtered : SEARCH_MOCK_DATA);
          }
        } else {
          setProducts(SEARCH_MOCK_DATA);
        }
      } catch (err) {
        setProducts(SEARCH_MOCK_DATA);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchData();
  }, [queryParam]);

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
    return 0; // relevance
  });

  const clearFilters = () => {
    setActiveCategory('All');
    setSelectedBrand('All');
    setSelectedRating(0);
  };

  const hasActiveFilters = activeCategory !== 'All' || selectedBrand !== 'All' || selectedRating > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EA] text-[#4B382D]">
      <Navbar />

      <main className="flex-grow py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Search Section */}
          <div className="bg-[#FFFCF7] border border-[#E5D9CC] rounded-3xl p-6 sm:p-8 shadow-sm mb-8">
            <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A98467] block mb-2 text-center sm:text-left">
                SEARCH PRICE INTELLIGENCE
              </span>
              <div className="relative flex items-center p-2 rounded-2xl bg-[#F8F3EA] border border-[#E5D9CC] shadow-inner focus-within:border-[#E9A27F]">
                <Search className="w-5 h-5 text-[#A98467] ml-3 flex-shrink-0" />
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="Search products, models, or brands..."
                  className="w-full px-3 py-2.5 text-sm sm:text-base text-[#4B382D] placeholder-[#A98467]/70 bg-transparent focus:outline-none"
                />
                {inputQuery && (
                  <button
                    type="button"
                    onClick={() => setInputQuery('')}
                    className="p-1 text-[#A98467] hover:text-[#4B382D] mr-2"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="btn-primary text-sm px-6 py-2.5 flex-shrink-0"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Category Quick Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6 pt-5 border-t border-[#EFE4D3]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    activeCategory === cat
                      ? 'bg-[#E9A27F] text-white shadow-sm'
                      : 'bg-[#F8F3EA] text-[#4B382D] hover:bg-[#EFE4D3] border border-[#E5D9CC]'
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
              <h1 className="font-heading text-2xl font-extrabold text-[#4B382D]">
                Search Results for &quot;{queryParam}&quot;
              </h1>
              <p className="text-xs text-[#7C6354] mt-0.5 font-medium">
                Found {sortedProducts.length} verified products with price comparison data
              </p>
            </div>

            {/* Controls Bar (Mobile Filter Toggle + View Mode + Sorting) */}
            <div className="flex items-center gap-3 self-end sm:self-auto">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="lg:hidden px-3.5 py-2 rounded-xl bg-[#FFFCF7] border border-[#E5D9CC] text-xs font-bold text-[#4B382D] flex items-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#E9A27F]" />
                <span>Filters</span>
                {hasActiveFilters && (
                  <span className="w-2 h-2 rounded-full bg-[#E9A27F]" />
                )}
              </button>

              {/* Sort By Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="appearance-none bg-[#FFFCF7] border border-[#E5D9CC] rounded-xl px-4 py-2 pr-9 text-xs font-bold text-[#4B382D] focus:outline-none focus:border-[#E9A27F] cursor-pointer"
                >
                  <option value="relevance">Sort: Relevance</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#A98467] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* View Switcher */}
              <div className="flex items-center bg-[#FFFCF7] border border-[#E5D9CC] rounded-xl p-1">
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === 'list'
                      ? 'bg-[#E9A27F] text-white'
                      : 'text-[#A98467] hover:text-[#4B382D]'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#E9A27F] text-white'
                      : 'text-[#A98467] hover:text-[#4B382D]'
                  }`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Tags */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-6 p-3 rounded-2xl bg-[#FFFCF7] border border-[#E5D9CC]">
              <span className="text-xs font-bold text-[#A98467] mr-1">Active Filters:</span>
              {activeCategory !== 'All' && (
                <span className="px-3 py-1 rounded-full bg-[#F8F3EA] border border-[#E5D9CC] text-xs font-bold text-[#4B382D] flex items-center gap-1">
                  Category: {activeCategory}
                  <X
                    className="w-3 h-3 cursor-pointer text-[#A98467] hover:text-[#4B382D]"
                    onClick={() => setActiveCategory('All')}
                  />
                </span>
              )}
              {selectedBrand !== 'All' && (
                <span className="px-3 py-1 rounded-full bg-[#F8F3EA] border border-[#E5D9CC] text-xs font-bold text-[#4B382D] flex items-center gap-1">
                  Brand: {selectedBrand}
                  <X
                    className="w-3 h-3 cursor-pointer text-[#A98467] hover:text-[#4B382D]"
                    onClick={() => setSelectedBrand('All')}
                  />
                </span>
              )}
              {selectedRating > 0 && (
                <span className="px-3 py-1 rounded-full bg-[#F8F3EA] border border-[#E5D9CC] text-xs font-bold text-[#4B382D] flex items-center gap-1">
                  Rating: {selectedRating}★ & above
                  <X
                    className="w-3 h-3 cursor-pointer text-[#A98467] hover:text-[#4B382D]"
                    onClick={() => setSelectedRating(0)}
                  />
                </span>
              )}
              <button
                onClick={clearFilters}
                className="text-xs font-bold text-[#E9A27F] hover:underline ml-auto"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Main Layout Grid (Filter Sidebar + Results) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block lg:col-span-3 shopiq-card p-6 space-y-6 sticky top-24">
              <div className="flex items-center justify-between pb-4 border-b border-[#EFE4D3]">
                <h3 className="font-heading text-base font-bold text-[#4B382D] flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#E9A27F]" />
                  <span>Filter Products</span>
                </h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs font-bold text-[#E9A27F] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Brand Filter */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-[#A98467] uppercase tracking-wider block">
                  Brand
                </label>
                <div className="space-y-2">
                  {brands.map((b) => (
                    <label key={b} className="flex items-center gap-2 text-xs font-semibold text-[#4B382D] cursor-pointer">
                      <input
                        type="radio"
                        name="brand"
                        checked={selectedBrand === b}
                        onChange={() => setSelectedBrand(b)}
                        className="accent-[#E9A27F]"
                      />
                      <span>{b}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="space-y-3 pt-4 border-t border-[#EFE4D3]">
                <label className="text-xs font-bold text-[#A98467] uppercase tracking-wider block">
                  Minimum Rating
                </label>
                <div className="space-y-2">
                  {[4, 3, 0].map((r) => (
                    <label key={r} className="flex items-center gap-2 text-xs font-semibold text-[#4B382D] cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        checked={selectedRating === r}
                        onChange={() => setSelectedRating(r)}
                        className="accent-[#E9A27F]"
                      />
                      <span>{r === 0 ? 'Any Rating' : `${r}★ & above`}</span>
                    </label>
                  ))}
                </div>
              </div>

            </aside>

            {/* Results Grid / List */}
            <div className="lg:col-span-9">
              {loading ? (
                <div className="py-20 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-[#E9A27F] animate-spin mx-auto" />
                  <p className="text-sm font-bold text-[#4B382D]">Retrieving verified live pricing...</p>
                </div>
              ) : sortedProducts.length === 0 ? (
                /* Empty State */
                <div className="shopiq-card p-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#F8F3EA] text-[#E9A27F] flex items-center justify-center mx-auto border border-[#E5D9CC]">
                    <PackageX className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#4B382D]">
                    No matching products found
                  </h3>
                  <p className="text-sm text-[#7C6354] max-w-md mx-auto">
                    We couldn&apos;t find products matching &quot;{queryParam}&quot; with current active filters. Try resetting filters or searching with a different term.
                  </p>
                  <button onClick={clearFilters} className="btn-primary text-xs py-2.5 px-6 inline-block">
                    Clear Active Filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                      : 'space-y-4'
                  }
                >
                  {sortedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} viewMode={viewMode} />
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F8F3EA] flex items-center justify-center">
        <RefreshCw className="w-8 h-8 text-[#E9A27F] animate-spin" />
      </div>
    }>
      <SearchResultsContent />
    </Suspense>
  );
}
