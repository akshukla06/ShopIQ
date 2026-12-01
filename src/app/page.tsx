import React from 'react';
import { IntroAnimation } from '@/components/intro-animation';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/home/Hero';
import { CompareHub } from '@/components/home/CompareHub';
import { SmartDealScanner } from '@/components/home/SmartDealScanner';
import { CategoryStrip } from '@/components/home/CategoryStrip';
import { PopularSearches } from '@/components/home/PopularSearches';
import { TrendingProducts } from '@/components/home/TrendingProducts';
import { PriceIntelligence } from '@/components/home/PriceIntelligence';
import { HowItWorks } from '@/components/home/HowItWorks';
import { TrustSection } from '@/components/home/TrustSection';
import { CTASection } from '@/components/home/CTASection';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EA] text-[#4B382D]">
      {/* Intro Animation on Site Load */}
      <IntroAnimation />

      {/* 1. BuyHatke-Style Header with Campaign Strip */}
      <Navbar />

      <main className="flex-grow">
        {/* 2. Hero with Dynamic Typing, Link-Paste Bar & Retailer Chips */}
        <Hero />

        {/* 3. Multi-Vertical Comparison Grid ("Compare Everything") */}
        <CompareHub />

        {/* 4. Smart Deal Scanner & Radial Steal Tiers */}
        <SmartDealScanner />

        {/* 5. Trending Searches Bar */}
        <PopularSearches />

        {/* 6. Category Strip */}
        <CategoryStrip />

        {/* 7. Trending Products with Price Comparison Matrix */}
        <TrendingProducts />

        {/* 8. Price Intelligence Engine & 90-Day Histograms */}
        <PriceIntelligence />

        {/* 9. How ShopIQ Works */}
        <HowItWorks />

        {/* 10. Data Trust & Neutrality Section */}
        <TrustSection />

        {/* 11. Extension & App CTA Section */}
        <CTASection />
      </main>

      {/* 12. Footer */}
      <Footer />
    </div>
  );
}
