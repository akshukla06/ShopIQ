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
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[90] bg-[#F8F3EA]/95 backdrop-blur-xl border-t border-[#E5D9CC] px-2 py-1.5 flex items-center justify-around shadow-2xl">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-[10px] font-semibold transition-all ${
              isActive ? 'text-[#DF7149] font-bold' : 'text-[#7C6354] hover:text-[#4B382D]'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-[#DF7149] scale-110' : ''}`} />
            <span>{item.name}</span>
          </Link>
        );
      })}

      <button
        onClick={onOpenAuth}
        className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-[10px] font-semibold text-[#7C6354] hover:text-[#4B382D] cursor-pointer"
      >
        <div className="relative">
          <User className="w-5 h-5" />
          {user && (
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#38BDF8] shadow-[0_0_6px_#38BDF8]" />
          )}
        </div>
        <span>{user ? 'Rebel' : 'Sign In'}</span>
      </button>
    </div>
  );
}
