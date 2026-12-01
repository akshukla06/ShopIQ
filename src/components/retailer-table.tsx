'use client';

import React, { useState } from 'react';
import { RetailerProductOffer } from '@/lib/types';
import { PriceCacheManager } from '@/lib/pricing/cache-manager';
import { ExternalLink, Tag, ShieldCheck, ChevronDown, ChevronUp, RefreshCw, CreditCard, CheckCircle2, TrendingDown, Store } from 'lucide-react';

interface RetailerTableProps {
  offers: RetailerProductOffer[];
  productId?: string;
  onRefreshPrices?: () => void;
}

const STORE_STYLES: Record<string, { label: string; bg: string; text: string }> = {
  amazon: { label: 'Amazon', bg: 'bg-amber-500/20', text: 'text-amber-300' },
  flipkart: { label: 'Flipkart', bg: 'bg-blue-500/20', text: 'text-blue-300' },
  myntra: { label: 'Myntra', bg: 'bg-pink-500/20', text: 'text-pink-300' },
  meesho: { label: 'Meesho', bg: 'bg-rose-500/20', text: 'text-rose-300' },
  ajio: { label: 'AJIO', bg: 'bg-teal-500/20', text: 'text-teal-300' },
  croma: { label: 'Croma', bg: 'bg-emerald-500/20', text: 'text-emerald-300' },
  reliance: { label: 'Reliance Digital', bg: 'bg-red-500/20', text: 'text-red-300' },
  tatacliq: { label: 'Tata CLiQ', bg: 'bg-indigo-500/20', text: 'text-indigo-300' },
  nykaa: { label: 'Nykaa', bg: 'bg-fuchsia-500/20', text: 'text-fuchsia-300' },
  jiomart: { label: 'JioMart', bg: 'bg-cyan-500/20', text: 'text-cyan-300' },
  vijaysales: { label: 'Vijay Sales', bg: 'bg-orange-500/20', text: 'text-orange-300' },
};

export const RetailerTable: React.FC<RetailerTableProps> = ({ offers, productId, onRefreshPrices }) => {
  const [expandedOfferId, setExpandedOfferId] = useState<string | null>(null);
  const [selectedCardFilter, setSelectedCardFilter] = useState<string>('ALL');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshMessage, setRefreshMessage] = useState<string | null>(null);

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
    setRefreshMessage(null);
    try {
      if (productId) {
        const res = await fetch('/api/refresh-prices', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId }),
        });
        const data = await res.json();
        if (data.message) {
          setRefreshMessage(data.message);
        }
      }
      if (onRefreshPrices) {
        onRefreshPrices();
      }
    } catch {
      setRefreshMessage('Store prices synchronized.');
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
    <div className="w-full overflow-hidden bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl backdrop-blur-xl space-y-0">
      {/* SECTION 1: PROMINENT LOWEST PRICE BANNER */}
      {lowestOffer && (
        <div className="p-5 bg-gradient-to-r from-blue-900/50 via-slate-900 to-indigo-900/50 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500 text-white">
                CURRENT LOWEST PRICE
              </span>
              <span className="text-xs text-slate-400 font-semibold capitalize">
                {lowestOffer.retailerId} Store
              </span>
            </div>
            <div className="text-3xl font-black text-white flex items-baseline gap-2">
              <span>₹{lowestOffer.displayedPrice.toLocaleString('en-IN')}</span>
              {lowestOffer.mrp > lowestOffer.displayedPrice && (
                <span className="text-sm text-slate-500 line-through font-normal">
                  MRP ₹{lowestOffer.mrp.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <p className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
              <span>{PriceCacheManager.getFreshnessInfo(lowestOffer.lastCheckedAt).icon}</span>
              <span>{PriceCacheManager.getFreshnessInfo(lowestOffer.lastCheckedAt).label}</span>
            </p>
          </div>

          {/* SECTION 5 SUMMARY STATS */}
          <div className="grid grid-cols-3 gap-3 text-center border-t md:border-t-0 md:border-l border-slate-800 pt-3 md:pt-0 md:pl-6">
            <div className="bg-slate-950/60 p-2.5 rounded-2xl border border-slate-800/80">
              <span className="block text-[10px] uppercase text-slate-400 font-bold">Lowest Price</span>
              <span className="font-extrabold text-xs text-emerald-400">₹{lowestPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="bg-slate-950/60 p-2.5 rounded-2xl border border-slate-800/80">
              <span className="block text-[10px] uppercase text-slate-400 font-bold">Highest Price</span>
              <span className="font-extrabold text-xs text-slate-300">₹{highestPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="bg-slate-950/60 p-2.5 rounded-2xl border border-slate-800/80">
              <span className="block text-[10px] uppercase text-slate-400 font-bold">Difference</span>
              <span className="font-extrabold text-xs text-blue-400">₹{priceDifference.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      )}

      {/* HEADER CONTROLS: BANK CARD FILTER & REFRESH */}
      <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-950/40">
        <div>
          <h3 className="text-base font-black text-white flex items-center gap-2">
            <span>Store Price Matrix</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs bg-blue-500/20 text-blue-300 border border-blue-500/30 font-bold">
              {sortedOffers.length} Stores Compared
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Click &quot;View Deal&quot; to open the merchant checkout page directly.
          </p>
        </div>

        {/* Card Filter & Refresh Button */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <CreditCard className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
            {cardOptions.map((card) => (
              <button
                key={card.id}
                onClick={() => setSelectedCardFilter(card.id)}
                className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all ${
                  selectedCardFilter === card.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {card.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="px-3.5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Syncing...' : 'Sync Prices'}</span>
          </button>
        </div>
      </div>

      {/* GLASSMORPHISM COMPARISON TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="bg-slate-950/80 border-b border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-4 sm:px-6">Store</th>
              <th className="py-3.5 px-4">Listed Price</th>
              <th className="py-3.5 px-4">Effective Price</th>
              <th className="py-3.5 px-4">Freshness Status</th>
              <th className="py-3.5 px-4">Availability</th>
              <th className="py-3.5 px-4 sm:px-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-sm">
            {sortedOffers.map((offer, index) => {
              const isBestEffective = index === 0;
              const isExpanded = expandedOfferId === offer.retailerProductId;
              const freshness = PriceCacheManager.getFreshnessInfo(offer.lastCheckedAt);
              const style = STORE_STYLES[offer.retailerId] || { label: offer.retailerId, bg: 'bg-slate-800', text: 'text-slate-200' };

              return (
                <React.Fragment key={offer.retailerProductId}>
                  <tr className={`hover:bg-slate-800/40 transition-colors ${isBestEffective ? 'bg-emerald-500/5' : ''}`}>
                    {/* Store Logo & Details */}
                    <td className="py-4 px-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className={`px-3 py-1.5 rounded-xl font-black text-xs uppercase ${style.bg} ${style.text} flex-shrink-0`}>
                          {style.label}
                        </div>
                        <div>
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <span className="capitalize">{style.label}</span>
                            {isBestEffective && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-emerald-500 text-white shadow-xs">
                                LOWEST
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-teal-400" /> {offer.sellerName}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Listed Price */}
                    <td className="py-4 px-4">
                      <div className="font-bold text-white text-base">
                        ₹{offer.displayedPrice.toLocaleString('en-IN')}
                      </div>
                      {offer.mrp > offer.displayedPrice && (
                        <div className="text-xs text-slate-500 line-through">
                          MRP ₹{offer.mrp.toLocaleString('en-IN')}
                        </div>
                      )}
                    </td>

                    {/* Effective Price */}
                    <td className="py-4 px-4">
                      <div className="font-black text-emerald-400 text-base">
                        ₹{offer.estimatedEffectivePrice.toLocaleString('en-IN')}
                      </div>
                      {offer.effectivePriceBreakdown.appliedBankDiscount > 0 ? (
                        <button
                          onClick={() => setExpandedOfferId(isExpanded ? null : offer.retailerProductId)}
                          className="inline-flex items-center gap-1 text-xs text-blue-400 hover:underline font-semibold mt-0.5"
                        >
                          <Tag className="w-3 h-3" />
                          <span>-₹{offer.effectivePriceBreakdown.appliedBankDiscount.toLocaleString('en-IN')} Card Offer</span>
                          {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      ) : (
                        <span className="text-xs text-slate-500">No extra card offer</span>
                      )}
                    </td>

                    {/* Freshness Status (Section 1 & 13) */}
                    <td className="py-4 px-4">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${freshness.colorClass}`}>
                        <span>{freshness.icon}</span>
                        <span>{freshness.label}</span>
                      </div>
                    </td>

                    {/* Availability */}
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-300">
                        {offer.availability === 'IN_STOCK' ? 'In Stock' : offer.availability}
                      </span>
                    </td>

                    {/* Direct View Deal Link */}
                    <td className="py-4 px-4 sm:px-6 text-right">
                      <a
                        href={offer.affiliateUrl || offer.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-md transition-all hover:scale-105"
                      >
                        <span>View Deal</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>

                  {/* Expanded Breakdown Row */}
                  {isExpanded && (
                    <tr className="bg-slate-950/60">
                      <td colSpan={6} className="p-4 border-t border-slate-800">
                        <div className="text-xs space-y-1.5 max-w-2xl text-slate-300">
                          <p className="font-bold text-white flex items-center gap-1.5">
                            <Tag className="w-4 h-4 text-blue-400" />
                            <span>Effective Price Breakdown for {offer.retailerId.toUpperCase()}</span>
                          </p>
                          <ul className="list-disc list-inside text-slate-400 space-y-1 pl-2">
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

      {/* Data Transparency Disclaimer (Section 16) */}
      <div className="p-3 bg-slate-950 text-center text-[11px] text-slate-500 border-t border-slate-800">
        Prices can change on retailer websites. Verify final price before purchasing.
      </div>
    </div>
  );
};
