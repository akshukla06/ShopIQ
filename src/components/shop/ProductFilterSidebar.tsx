'use client';

import React from 'react';
import { Filter } from 'lucide-react';

export interface PriceRangeOption {
  id: 'all' | 'under5k' | '5k-25k' | '25k-60k' | 'above60k';
  label: string;
}

export const PRICE_RANGE_OPTIONS: PriceRangeOption[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under5k', label: 'Under ₹5,000' },
  { id: '5k-25k', label: '₹5,000 – ₹25,000' },
  { id: '25k-60k', label: '₹25,000 – ₹60,000' },
  { id: 'above60k', label: '₹60,000 & above' },
];

export function matchesPriceRange(price: number, rangeId: PriceRangeOption['id']): boolean {
  if (rangeId === 'under5k') return price <= 5000;
  if (rangeId === '5k-25k') return price > 5000 && price <= 25000;
  if (rangeId === '25k-60k') return price > 25000 && price <= 60000;
  if (rangeId === 'above60k') return price > 60000;
  return true;
}

interface ProductFilterSidebarProps {
  isOpenMobile?: boolean;
  categories?: string[];
  activeCategory?: string;
  onSelectCategory?: (cat: string) => void;
  brands: string[];
  selectedBrand: string;
  onSelectBrand: (b: string) => void;
  selectedPriceRange: PriceRangeOption['id'];
  onSelectPriceRange: (r: PriceRangeOption['id']) => void;
  selectedRating: number;
  onSelectRating: (r: number) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export function ProductFilterSidebar({
  isOpenMobile = false,
  categories,
  activeCategory,
  onSelectCategory,
  brands,
  selectedBrand,
  onSelectBrand,
  selectedPriceRange,
  onSelectPriceRange,
  selectedRating,
  onSelectRating,
  hasActiveFilters,
  onClearFilters,
}: ProductFilterSidebarProps) {
  return (
    <aside
      className={`${
        isOpenMobile ? 'block' : 'hidden'
      } lg:block lg:col-span-3 shopiq-card p-5 space-y-6 lg:sticky lg:top-24`}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
        <h3 className="font-heading text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
          <Filter className="w-4 h-4 text-[var(--color-primary)]" strokeWidth={1.75} />
          <span>Filters</span>
        </h3>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-xs font-semibold text-[var(--color-primary)] hover:underline cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      {categories && activeCategory !== undefined && onSelectCategory && (
        <div className="space-y-2.5">
          <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider block">
            Category
          </span>
          <div className="space-y-1.5">
            {categories.map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer min-h-[32px]"
              >
                <input
                  type="radio"
                  name="filter-category"
                  checked={activeCategory === cat}
                  onChange={() => onSelectCategory(cat)}
                  className="accent-[var(--color-primary)]"
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)]">
        <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider block">
          Price Range
        </span>
        <div className="space-y-1.5">
          {PRICE_RANGE_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer min-h-[32px]"
            >
              <input
                type="radio"
                name="filter-price"
                checked={selectedPriceRange === opt.id}
                onChange={() => onSelectPriceRange(opt.id)}
                className="accent-[var(--color-primary)]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)]">
        <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider block">
          Brand
        </span>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {brands.map((b) => (
            <label
              key={b}
              className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer min-h-[32px]"
            >
              <input
                type="radio"
                name="filter-brand"
                checked={selectedBrand === b}
                onChange={() => onSelectBrand(b)}
                className="accent-[var(--color-primary)]"
              />
              <span className="truncate">{b}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)]">
        <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider block">
          Minimum Rating
        </span>
        <div className="space-y-1.5">
          {[4, 3, 0].map((r) => (
            <label
              key={r}
              className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer min-h-[32px]"
            >
              <input
                type="radio"
                name="filter-rating"
                checked={selectedRating === r}
                onChange={() => onSelectRating(r)}
                className="accent-[var(--color-primary)]"
              />
              <span>{r === 0 ? 'Any Rating' : `${r}★ & above`}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
