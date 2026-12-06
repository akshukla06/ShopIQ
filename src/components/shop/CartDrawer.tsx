'use client';

import React from 'react';
import Link from 'next/link';
import { X, ShoppingBag, Trash2, Plus, Minus, ExternalLink, ArrowRight } from 'lucide-react';
import { useShop } from '@/context/shop-context';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useShop();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex justify-end">
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-[var(--neutral-900)]/60 backdrop-blur-xs"
      />

      <aside className="relative z-10 w-full max-w-md bg-[var(--bg-surface)] border-l border-[var(--border-subtle)] h-full flex flex-col shadow-2xl animate-fade-in">
        <div className="p-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
                Your Shopping Bag ({cartCount})
              </h2>
              <p className="text-xs text-[var(--text-muted)]">Lowest-price verified store links</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="w-11 h-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center mx-auto text-[var(--text-muted)]">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.75} />
              </div>
              <div className="space-y-1">
                <p className="font-heading font-bold text-base text-[var(--text-primary)]">
                  Your bag is empty
                </p>
                <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto">
                  Add products while comparing live Indian stores to keep track of best offers before checkout.
                </p>
              </div>
              <Link
                href="/search"
                onClick={() => setIsCartOpen(false)}
                className="btn-primary text-xs inline-flex"
              >
                <span>Explore Live Products</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.product.id}-${item.variant || 'Standard'}`}
                className="shopiq-card p-3.5 flex gap-3.5 items-start"
              >
                <Link
                  href={`/product/${encodeURIComponent(item.product.id)}`}
                  onClick={() => setIsCartOpen(false)}
                  className="w-18 h-20 rounded-xl bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] p-1.5 shrink-0 flex items-center justify-center"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-full h-full object-contain"
                  />
                </Link>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/product/${encodeURIComponent(item.product.id)}`}
                      onClick={() => setIsCartOpen(false)}
                      className="text-xs font-bold text-[var(--text-primary)] hover:text-[var(--color-primary)] line-clamp-2"
                    >
                      {item.product.title}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id, item.variant)}
                      aria-label="Remove item"
                      className="text-[var(--text-muted)] hover:text-[var(--color-error)] p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>

                  <div className="text-[11px] text-[var(--text-muted)] flex flex-wrap items-center gap-2">
                    <span>{item.product.retailer}</span>
                    {item.variant && item.variant !== 'Standard' && (
                      <span className="badge badge-accent">{item.variant}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="inline-flex items-center border border-[var(--border-subtle)] rounded-xl bg-[var(--bg-elevated)]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.variant)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                      <span className="px-2.5 text-xs font-bold tabular-nums text-[var(--text-primary)]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.variant)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                    </div>

                    <div className="text-right tabular-nums">
                      <div className="text-sm font-bold text-[var(--color-success)]">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </div>
                      <a
                        href={item.product.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-primary)] hover:underline"
                      >
                        <span>Buy on {item.product.retailer}</span>
                        <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)] font-medium">Estimated Lowest Total</span>
              <span className="text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
                ₹{cartSubtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={clearCart}
                className="btn-outline text-xs px-4"
              >
                Clear
              </button>
              <Link
                href="/compare"
                onClick={() => setIsCartOpen(false)}
                className="btn-primary flex-1 text-xs"
              >
                <span>Compare Selected Offers</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
