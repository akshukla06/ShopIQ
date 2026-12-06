import React from 'react';
import { IntroAnimation } from '@/components/intro-animation';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Hero } from '@/components/home/Hero';
import { CategoryStrip } from '@/components/home/CategoryStrip';
import { TrendingProducts } from '@/components/home/TrendingProducts';
import { NewArrivalsSection } from '@/components/home/NewArrivalsSection';
import { BestSellersSection } from '@/components/home/BestSellersSection';
import { SmartDealScanner } from '@/components/home/SmartDealScanner';
import { TrustSection } from '@/components/home/TrustSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { fetchHomeHighlights } from '@/lib/api/ecommerce-client';

export const revalidate = 300;

export default async function HomePage() {
  const { featured, newArrivals, bestSellers, priceDrops, featuredComparison } =
    await fetchHomeHighlights();

  return (
    <SiteLayout>
      <IntroAnimation />
      {/* 1. Hero Banner Carousel + Search */}
      <Hero featuredProduct={featuredComparison} />
      {/* 2. Shop by Category */}
      <CategoryStrip />
      {/* 3. Featured Products (8–12 grid) */}
      <TrendingProducts products={featured} />
      {/* 4. New Arrivals (horizontal scrollable row, 6–10 items) */}
      <NewArrivalsSection products={newArrivals} />
      {/* 5. Best Sellers (grid with Best Seller badges) */}
      <BestSellersSection products={bestSellers} />
      {/* 6. Deals / Offers (discount badges, MRP strike-through, countdown) */}
      <SmartDealScanner deals={priceDrops} />
      {/* 7. Trust Strip (Free Delivery, Secure Payment, Easy Returns, Support) */}
      <TrustSection />
      {/* 8. Customer Reviews / Testimonials */}
      <ReviewsSection />
      {/* 9. Newsletter Signup + Full Footer rendered by SiteLayout */}
    </SiteLayout>
  );
}
