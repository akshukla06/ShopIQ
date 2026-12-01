'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBasket, Plane, Building2, Car, Utensils, ArrowRight } from 'lucide-react';

const VERTICALS = [
  {
    id: 'grocery',
    title: 'Grocery Compare',
    subtitle: 'Blinkit, Zepto, Instamart & BigBasket',
    href: '/search?category=Grocery',
    bg: '#FFF3E4',
    iconBg: '#FFE0B2',
    iconColor: '#E65100',
    icon: ShoppingBasket,
    badge: 'Save 25%'
  },
  {
    id: 'flights',
    title: 'Flight Compare',
    subtitle: 'MakeMyTrip, Cleartrip & Indigo',
    href: '/compare',
    bg: '#EFEFFF',
    iconBg: '#D0CFFF',
    iconColor: '#5855E5',
    icon: Plane,
    badge: 'Fare Radar'
  },
  {
    id: 'hotels',
    title: 'Hotel Compare',
    subtitle: 'Agoda, Booking.com & MMT',
    href: '/compare',
    bg: '#F2EFFF',
    iconBg: '#DDD8FF',
    iconColor: '#4F46E5',
    icon: Building2,
    badge: 'Secret Rates'
  },
  {
    id: 'rides',
    title: 'Ride & Cab Compare',
    subtitle: 'Uber, Ola & Rapido live fares',
    href: '/compare',
    bg: '#E7F3FF',
    iconBg: '#C2E0FF',
    iconColor: '#0284C7',
    icon: Car,
    badge: 'Zero Surge'
  },
  {
    id: 'food',
    title: 'Food Delivery Compare',
    subtitle: 'Zomato vs Swiggy coupons',
    href: '/search?category=Food',
    bg: '#FFF8E7',
    iconBg: '#FFEBB5',
    iconColor: '#D97706',
    icon: Utensils,
    badge: 'Free Delivery'
  },
];

export function CompareHub() {
  return (
    <section className="py-10 bg-[#FFFCF7] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Info Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 bg-[#EFEFFF] border border-[#D0CFFF]/70 rounded-2xl px-5 py-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="text-base">⚡</span>
            <p className="text-xs sm:text-sm font-semibold text-[#312F80]">
              Compare prices across grocery, flights, hotels, cabs & food delivery. Choose the best option & save instantly.
            </p>
          </div>
          <Link
            href="/compare"
            className="text-xs font-bold text-[#5855E5] hover:text-[#4744D4] whitespace-nowrap flex items-center gap-1 transition-colors"
          >
            <span>Compare Everything</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 5-Column Multi-Vertical Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {VERTICALS.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="bh-card-float group flex flex-col justify-between p-4 sm:p-5 rounded-2xl border border-slate-200/60 shadow-xs hover:border-[#5855E5]/40 transition-all"
                style={{ backgroundColor: item.bg }}
              >
                <div>
                  {/* Top Icon + Badge Row */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shadow-xs"
                      style={{ backgroundColor: item.iconBg }}
                    >
                      <IconComponent
                        className="w-6 h-6 transition-transform group-hover:scale-110"
                        style={{ color: item.iconColor }}
                      />
                    </div>
                    <span className="text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full bg-white/80 text-slate-700 shadow-2xs">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#5855E5] transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                {/* Bottom Action Arrow */}
                <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-700 group-hover:text-[#5855E5] transition-colors">
                    Explore
                  </span>
                  <div className="w-6 h-6 rounded-full bg-[#5855E5] text-white flex items-center justify-center text-xs group-hover:bg-[#4744D4] group-hover:translate-x-0.5 transition-all shadow-xs">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
export default CompareHub;
