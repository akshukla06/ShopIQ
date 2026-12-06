'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Flame, Bookmark, User } from 'lucide-react';
import { useAuth } from '@/context/auth-context';

interface MobileBottomNavProps {
  onOpenAuth: () => void;
}

export function MobileBottomNav({ onOpenAuth }: MobileBottomNavProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  const items = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Search', href: '/search', icon: Search },
    { name: 'Deals', href: '/price-drops', icon: Flame },
    { name: 'Watchlist', href: '/watchlist', icon: Bookmark },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[90] bg-[var(--bg-glass)] backdrop-blur-md border-t border-[var(--border-subtle)] px-2 py-1.5 flex items-center justify-around">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-3 rounded-xl text-[11px] font-medium transition-colors ${
              isActive
                ? 'text-[var(--color-primary)] font-semibold'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={1.75} />
            <span>{item.name}</span>
          </Link>
        );
      })}

      <button
        onClick={onOpenAuth}
        className="min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-3 rounded-xl text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
      >
        <div className="relative">
          <User className="w-5 h-5" strokeWidth={1.75} />
          {user && (
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[var(--color-success)]" />
          )}
        </div>
        <span>{user ? 'Account' : 'Sign In'}</span>
      </button>
    </div>
  );
}
