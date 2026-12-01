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
import { fetchHomeHighlights } from '@/lib/api/ecommerce-client';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { trending, priceDrops, featuredComparison } = await fetchHomeHighlights();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EA] text-[#4B382D]">
      <IntroAnimation />
      <Navbar />

      <main className="flex-grow">
        <Hero featuredProduct={featuredComparison} />
        <CompareHub />
        <SmartDealScanner deals={priceDrops} />
        <PopularSearches />
        <CategoryStrip />
        <TrendingProducts products={trending} />
        <PriceIntelligence />
        <HowItWorks />
        <TrustSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
