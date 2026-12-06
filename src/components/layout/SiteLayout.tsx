'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileBottomNav } from '@/components/mobile-bottom-nav';
import { useShop } from '@/context/shop-context';

const CartDrawer = dynamic(
  () => import('@/components/shop/CartDrawer').then((m) => m.CartDrawer),
  { ssr: false }
);
const AuthModal = dynamic(
  () => import('@/components/auth-modal').then((m) => m.AuthModal),
  { ssr: false }
);

interface SiteLayoutProps {
  children: React.ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const [authOpen, setAuthOpen] = useState(false);
  const { isCartOpen } = useShop();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans">
      <Navbar />
      <main className="flex-1 w-full pb-20 md:pb-0">
        {children}
      </main>
      <Footer />
      {isCartOpen && <CartDrawer />}
      <MobileBottomNav onOpenAuth={() => setAuthOpen(true)} />
      {authOpen && <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />}
    </div>
  );
}
