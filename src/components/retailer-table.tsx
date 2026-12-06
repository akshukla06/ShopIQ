'use client';

import React, { useState } from 'react';
import { RetailerProductOffer } from '@/lib/types';
import { PriceCacheManager } from '@/lib/pricing/cache-manager';
import { ExternalLink, Tag, ShieldCheck, ChevronDown, ChevronUp, RefreshCw, CreditCard } from 'lucide-react';

interface RetailerTableProps {
  offers: RetailerProductOffer[];
  productId?: string;
  onRefreshPrices?: () => void;
}

const STORE_LABELS: Record<string, string> = {
  amazon: 'Amazon',
  flipkart: 'Flipkart',
  myntra: 'Myntra',
  meesho: 'Meesho',
  ajio: 'AJIO',
  croma: 'Croma',
  reliance: 'Reliance Digital',
  tatacliq: 'Tata CLiQ',
  nykaa: 'Nykaa',
  jiomart: 'JioMart',
  vijaysales: 'Vijay Sales',
};

export const RetailerTable: React.FC<RetailerTableProps> = ({ offers, productId, onRefreshPrices }) => {
  const [expandedOfferId, setExpandedOfferId] = useState<string | null>(null);
  const [selectedCardFilter, setSelectedCardFilter] = useState<string>('ALL');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const cardOptions = [
    { id: 'ALL', label: 'All Offers' },
    { id: 'SBI', label: 'SBI Card' },
    { id: 'HDFC', label: 'HDFC Card' },
    { id: 'ICICI', label: 'ICICI Bank' },
    { id: 'AXIS', label: 'Axis Bank' },
    { id: 'UPI', label: 'UPI' },
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      if (productId) {
        await fetch('/api/refresh-prices', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId }),
        });
      }
      if (onRefreshPrices) {
        onRefreshPrices();
      }
    } catch {
      // ignore
    } finally {
      setTimeout(() => {
        setIsRefreshing(false);
      }, 600);
    }
  };

  const processedOffers = offers.map((offer) => {
    if (selectedCardFilter === 'ALL') return offer;

    const matchingBankOffer = offer.applicableOffers.find(
      (o) => o.bankName.toUpperCase().includes(selectedCardFilter) || o.terms.toUpperCase().includes(selectedCardFilter)
    );

    if (matchingBankOffer) {
      const discount = matchingBankOffer.discountAmount || 0;
      const effective = Math.max(offer.displayedPrice - discount, 0);
      return {
        ...offer,
        estimatedEffectivePrice: effective,
        effectivePriceBreakdown: {
          ...offer.effectivePriceBreakdown,
          appliedBankDiscount: discount,
          bankName: matchingBankOffer.bankName,
          finalEffectivePrice: effective,
          notes: [`${selectedCardFilter} Card Discount: -₹${discount.toLocaleString('en-IN')}`],
        },
      };
    } else {
      return {
        ...offer,
        estimatedEffectivePrice: offer.displayedPrice,
        effectivePriceBreakdown: {
          ...offer.effectivePriceBreakdown,
          appliedBankDiscount: 0,
          finalEffectivePrice: offer.displayedPrice,
          notes: [`No specific ${selectedCardFilter} card offer`],
        },
      };
    }
  });

  const sortedOffers = [...processedOffers].sort(
    (a, b) => a.estimatedEffectivePrice - b.estimatedEffectivePrice
  );

  const lowestPrice = sortedOffers.length > 0 ? sortedOffers[0].displayedPrice : 0;
  const lowestOffer = sortedOffers.length > 0 ? sortedOffers[0] : null;
  const highestPrice = sortedOffers.length > 0 ? Math.max(...sortedOffers.map((o) => o.displayedPrice)) : 0;
  const priceDifference = highestPrice - lowestPrice;

  return (
    <div className="shopiq-card w-full overflow-hidden">
      {/* SECTION 1: PROMINENT LOWEST PRICE BANNER */}
      {lowestOffer && (
        <div className="p-5 sm:p-6 bg-[var(--bg-elevated)]/60 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="badge badge-success">
                CURRENT LOWEST PRICE
              </span>
              <span className="text-xs text-[var(--text-muted)] font-semibold capitalize">
                {lowestOffer.retailerId} Store
              </span>
            </div>
            <div className="text-3xl font-extrabold text-[var(--text-primary)] flex items-baseline gap-2 tabular-nums">
              <span>₹{lowestOffer.displayedPrice.toLocaleString('en-IN')}</span>
              {lowestOffer.mrp > lowestOffer.displayedPrice && (
                <span className="text-sm text-[var(--text-muted)] line-through font-normal">
                  MRP ₹{lowestOffer.mrp.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <p className="text-xs text-[var(--color-success)] font-semibold flex items-center gap-1.5">
              <span>{PriceCacheManager.getFreshnessInfo(lowestOffer.lastCheckedAt).icon}</span>
              <span>{PriceCacheManager.getFreshnessInfo(lowestOffer.lastCheckedAt).label}</span>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center border-t md:border-t-0 md:border-l border-[var(--border-subtle)] pt-3 md:pt-0 md:pl-6">
            <div className="bg-[var(--bg-surface)] p-3 rounded-xl border border-[var(--border-subtle)]">
              <span className="block text-[11px] uppercase text-[var(--text-muted)] font-semibold">Lowest Price</span>
              <span className="font-bold text-xs text-[var(--color-success)] tabular-nums">₹{lowestPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="bg-[var(--bg-surface)] p-3 rounded-xl border border-[var(--border-subtle)]">
              <span className="block text-[11px] uppercase text-[var(--text-muted)] font-semibold">Highest Price</span>
              <span className="font-bold text-xs text-[var(--text-primary)] tabular-nums">₹{highestPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="bg-[var(--bg-surface)] p-3 rounded-xl border border-[var(--border-subtle)]">
              <span className="block text-[11px] uppercase text-[var(--text-muted)] font-semibold">Difference</span>
              <span className="font-bold text-xs text-[var(--color-primary)] tabular-nums">₹{priceDifference.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      )}

      {/* HEADER CONTROLS: BANK CARD FILTER & REFRESH */}
      <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
            <span>Store Price Matrix</span>
            <span className="badge badge-accent">
              {sortedOffers.length} Stores Compared
            </span>
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Click &quot;View Deal&quot; to open the merchant checkout page directly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 bg-[var(--bg-elevated)] p-1 rounded-xl border border-[var(--border-subtle)] text-xs">
            <CreditCard className="w-3.5 h-3.5 text-[var(--text-muted)] ml-1.5" strokeWidth={1.75} />
            {cardOptions.map((card) => (
              <button
                key={card.id}
                onClick={() => setSelectedCardFilter(card.id)}
                className={`min-h-[36px] px-2.5 py-1 rounded-lg font-semibold text-xs transition-colors cursor-pointer ${
                  selectedCardFilter === card.id
                    ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {card.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="btn-primary text-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} strokeWidth={1.75} />
            <span>{isRefreshing ? 'Syncing...' : 'Sync Prices'}</span>
          </button>
        </div>
      </div>

      {/* COMPARISON TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="bg-[var(--bg-elevated)]/60 border-b border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              <th className="py-3.5 px-4 sm:px-6">Store</th>
              <th className="py-3.5 px-4">Listed Price</th>
              <th className="py-3.5 px-4">Effective Price</th>
              <th className="py-3.5 px-4">Freshness Status</th>
              <th className="py-3.5 px-4">Availability</th>
              <th className="py-3.5 px-4 sm:px-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-sm">
            {sortedOffers.map((offer, index) => {
              const isBestEffective = index === 0;
              const isExpanded = expandedOfferId === offer.retailerProductId;
              const freshness = PriceCacheManager.getFreshnessInfo(offer.lastCheckedAt);
              const label = STORE_LABELS[offer.retailerId] || offer.retailerId;

              return (
                <React.Fragment key={offer.retailerProductId}>
                  <tr className={`hover:bg-[var(--bg-elevated)]/40 transition-colors ${isBestEffective ? 'bg-[var(--color-success-soft)]/30' : ''}`}>
                    <td className="py-4 px-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className="px-3 py-1.5 rounded-xl font-bold text-xs uppercase bg-[var(--color-primary-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)] flex-shrink-0">
                          {label}
                        </div>
                        <div>
                          <div className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                            <span className="capitalize">{label}</span>
                            {isBestEffective && (
                              <span className="badge badge-success">
                                LOWEST
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-[var(--color-success)]" strokeWidth={1.75} /> {offer.sellerName}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4 tabular-nums">
                      <div className="font-bold text-[var(--text-primary)] text-base">
                        ₹{offer.displayedPrice.toLocaleString('en-IN')}
                      </div>
                      {offer.mrp > offer.displayedPrice && (
                        <div className="text-xs text-[var(--text-muted)] line-through">
                          MRP ₹{offer.mrp.toLocaleString('en-IN')}
                        </div>
                      )}
                    </td>

                    <td className="py-4 px-4 tabular-nums">
                      <div className="font-bold text-[var(--color-success)] text-base">
                        ₹{offer.estimatedEffectivePrice.toLocaleString('en-IN')}
                      </div>
                      {offer.effectivePriceBreakdown.appliedBankDiscount > 0 ? (
                        <button
                          onClick={() => setExpandedOfferId(isExpanded ? null : offer.retailerProductId)}
                          className="inline-flex items-center gap-1 text-xs text-[var(--color-primary)] hover:underline font-semibold mt-0.5 cursor-pointer"
                        >
                          <Tag className="w-3 h-3" strokeWidth={1.75} />
                          <span>-₹{offer.effectivePriceBreakdown.appliedBankDiscount.toLocaleString('en-IN')} Card Offer</span>
                          {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      ) : (
                        <span className="text-xs text-[var(--text-muted)]">No extra card offer</span>
                      )}
                    </td>

                    <td className="py-4 px-4">
                      <div className="badge badge-accent">
                        <span>{freshness.icon}</span>
                        <span>{freshness.label}</span>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                        {offer.availability === 'IN_STOCK' ? 'In Stock' : offer.availability}
                      </span>
                    </td>

                    <td className="py-4 px-4 sm:px-6 text-right">
                      <a
                        href={offer.affiliateUrl || offer.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-xs"
                      >
                        <span>View Deal</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </a>
                    </td>
                  </tr>

                  {isExpanded && (
                    <tr className="bg-[var(--bg-elevated)]/40">
                      <td colSpan={6} className="p-4 border-t border-[var(--border-subtle)]">
                        <div className="text-xs space-y-1.5 max-w-2xl text-[var(--text-secondary)]">
                          <p className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                            <Tag className="w-4 h-4 text-[var(--color-primary)]" strokeWidth={1.75} />
                            <span>Effective Price Breakdown for {offer.retailerId.toUpperCase()}</span>
                          </p>
                          <ul className="list-disc list-inside text-[var(--text-muted)] space-y-1 pl-2">
                            {offer.effectivePriceBreakdown.notes.map((note, nIdx) => (
                              <li key={nIdx}>{note}</li>
                            ))}
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Data Transparency Disclaimer */}
      <div className="p-3 bg-[var(--bg-elevated)]/40 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)]">
        Prices can change on retailer websites. Verify final price before purchasing.
      </div>
    </div>
  );
};
