'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { NormalizedProduct } from '@/lib/api/ecommerce-client';

export interface CartItem {
  product: NormalizedProduct;
  quantity: number;
  variant?: string;
}

interface ShopContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: NormalizedProduct, variant?: string, qty?: number) => void;
  removeFromCart: (productId: string, variant?: string) => void;
  updateQuantity: (productId: string, quantity: number, variant?: string) => void;
  clearCart: () => void;
  wishlistIds: string[];
  wishlistProducts: NormalizedProduct[];
  toggleWishlist: (product: NormalizedProduct) => void;
  isWishlisted: (productId: string) => boolean;
  recentlyViewed: NormalizedProduct[];
  recordViewedProduct: (product: NormalizedProduct) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

const STORAGE_CART = 'shopiq_cart_v1';
const STORAGE_WISHLIST = 'shopiq_wishlist_v1';
const STORAGE_RECENT = 'shopiq_recent_v1';

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<NormalizedProduct[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<NormalizedProduct[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_CART);
      const savedWish = localStorage.getItem(STORAGE_WISHLIST);
      const savedRecent = localStorage.getItem(STORAGE_RECENT);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlistProducts(JSON.parse(savedWish));
      if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlistProducts));
    } catch {
      // ignore
    }
  }, [wishlistProducts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_RECENT, JSON.stringify(recentlyViewed));
    } catch {
      // ignore
    }
  }, [recentlyViewed, hydrated]);

  const addToCart = useCallback((product: NormalizedProduct, variant = 'Standard', qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && (item.variant || 'Standard') === variant
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { product, variant, quantity: qty }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string, variant = 'Standard') => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && (item.variant || 'Standard') === variant))
    );
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number, variant = 'Standard') => {
    if (quantity <= 0) {
      setCart((prev) =>
        prev.filter((item) => !(item.product.id === productId && (item.variant || 'Standard') === variant))
      );
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && (item.variant || 'Standard') === variant
          ? { ...item, quantity }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((product: NormalizedProduct) => {
    setWishlistProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [product, ...prev].slice(0, 30);
    });
  }, []);

  const wishlistIds = useMemo(() => wishlistProducts.map((p) => p.id), [wishlistProducts]);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const recordViewedProduct = useCallback((product: NormalizedProduct) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 12);
    });
  }, []);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0), [cart]);

  const contextValue = useMemo(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlistIds,
      wishlistProducts,
      toggleWishlist,
      isWishlisted,
      recentlyViewed,
      recordViewedProduct,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlistIds,
      wishlistProducts,
      toggleWishlist,
      isWishlisted,
      recentlyViewed,
      recordViewedProduct,
    ]
  );

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error('useShop must be used within ShopProvider');
  }
  return ctx;
}
