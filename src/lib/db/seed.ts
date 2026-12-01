import { prisma } from './prisma-client';
import { INITIAL_PRODUCTS, INITIAL_ALERTS } from './mock-db';
import { RETAILER_METADATA } from '../retailers/retailer-registry';

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // 1. Seed Retailers
    for (const [id, meta] of Object.entries(RETAILER_METADATA)) {
      await prisma.retailer.upsert({
        where: { id },
        update: {
          name: meta.name,
          logo: meta.logo,
          domain: meta.domain,
          status: meta.status,
          lastRefresh: meta.lastRefresh,
          productsTracked: meta.productsTracked,
          affiliateEnabled: meta.affiliateEnabled,
          dataFetchMethod: meta.dataFetchMethod,
        },
        create: {
          id,
          name: meta.name,
          logo: meta.logo,
          domain: meta.domain,
          status: meta.status,
          lastRefresh: meta.lastRefresh,
          productsTracked: meta.productsTracked,
          affiliateEnabled: meta.affiliateEnabled,
          dataFetchMethod: meta.dataFetchMethod,
        },
      });
    }

    // 2. Seed Products, Offers, and Price History
    for (const p of INITIAL_PRODUCTS) {
      const productRecord = await prisma.product.upsert({
        where: { id: p.id },
        update: {
          gtin: p.gtin,
          mpn: p.mpn,
          sku: p.sku,
          title: p.title,
          normalizedTitle: p.normalizedTitle,
          brand: p.brand,
          model: p.model,
          category: p.category,
          subcategory: p.subcategory,
          primaryImage: p.primaryImage,
          additionalImagesJson: JSON.stringify(p.additionalImages || []),
          specsJson: JSON.stringify(p.specs),
          rating: p.rating,
          reviewCount: p.reviewCount,
          lowestPrice: p.lowestPrice,
          lowestPriceRetailer: p.lowestPriceRetailer,
          highestPrice: p.highestPrice,
          availableStoresCount: p.availableStoresCount,
          priceLastUpdated: p.priceLastUpdated,
          overallFreshness: p.overallFreshness,
          priceStatsJson: JSON.stringify(p.priceStats),
          dealQuality: p.dealQuality,
          dealVerdictReason: p.dealVerdictReason,
        },
        create: {
          id: p.id,
          gtin: p.gtin,
          mpn: p.mpn,
          sku: p.sku,
          title: p.title,
          normalizedTitle: p.normalizedTitle,
          brand: p.brand,
          model: p.model,
          category: p.category,
          subcategory: p.subcategory,
          primaryImage: p.primaryImage,
          additionalImagesJson: JSON.stringify(p.additionalImages || []),
          specsJson: JSON.stringify(p.specs),
          rating: p.rating,
          reviewCount: p.reviewCount,
          lowestPrice: p.lowestPrice,
          lowestPriceRetailer: p.lowestPriceRetailer,
          highestPrice: p.highestPrice,
          availableStoresCount: p.availableStoresCount,
          priceLastUpdated: p.priceLastUpdated,
          overallFreshness: p.overallFreshness,
          priceStatsJson: JSON.stringify(p.priceStats),
          dealQuality: p.dealQuality,
          dealVerdictReason: p.dealVerdictReason,
        },
      });

      // Clear existing offers for product before re-inserting
      await prisma.offer.deleteMany({ where: { productId: productRecord.id } });

      for (const o of p.offers) {
        await prisma.offer.create({
          data: {
            productId: productRecord.id,
            retailerId: o.retailerId,
            retailerProductId: o.retailerProductId,
            displayedPrice: o.displayedPrice,
            mrp: o.mrp,
            discountPercentage: o.discountPercentage,
            currency: o.currency || 'INR',
            availability: o.availability,
            sellerName: o.sellerName,
            sellerRating: o.sellerRating,
            deliveryInfo: o.deliveryInfo,
            freeDelivery: o.freeDelivery,
            productUrl: o.productUrl,
            affiliateUrl: o.affiliateUrl,
            lastCheckedAt: o.lastCheckedAt,
            freshness: o.freshness,
            dataScore: o.dataScore,
            applicableOffersJson: JSON.stringify(o.applicableOffers || []),
            estimatedEffectivePrice: o.estimatedEffectivePrice,
            effectivePriceBreakdownJson: JSON.stringify(o.effectivePriceBreakdown),
          },
        });
      }

      // Seed generated Price History for product
      await prisma.priceHistory.deleteMany({ where: { productId: productRecord.id } });
      const points = [
        { timestamp: '90 Days Ago', price: p.priceStats.highest90Days, retailerId: 'amazon', retailerName: 'Amazon India' },
        { timestamp: '60 Days Ago', price: p.priceStats.average90Days, retailerId: 'flipkart', retailerName: 'Flipkart' },
        { timestamp: '30 Days Ago', price: Math.round(p.priceStats.average90Days * 0.98), retailerId: 'croma', retailerName: 'Croma' },
        { timestamp: '15 Days Ago', price: p.priceStats.lowest90Days, retailerId: 'reliance', retailerName: 'Reliance Digital' },
        { timestamp: 'Today', price: p.lowestPrice, retailerId: p.lowestPriceRetailer, retailerName: p.lowestPriceRetailer.toUpperCase() },
      ];
      for (const h of points) {
        await prisma.priceHistory.create({
          data: {
            productId: productRecord.id,
            retailerId: h.retailerId,
            retailerName: h.retailerName,
            price: h.price,
            timestamp: h.timestamp,
          },
        });
      }
    }

    // 3. Seed Price Alerts
    for (const alert of INITIAL_ALERTS) {
      await prisma.priceAlert.upsert({
        where: { id: alert.id },
        update: {
          productTitle: alert.productTitle,
          productImage: alert.productImage,
          targetPrice: alert.targetPrice,
          currentLowestPrice: alert.currentLowestPrice,
          retailerId: alert.retailerId,
          email: alert.email,
          status: alert.status,
          createdAt: alert.createdAt,
          lastCheckedAt: alert.lastCheckedAt,
        },
        create: {
          id: alert.id,
          productId: alert.productId,
          productTitle: alert.productTitle,
          productImage: alert.productImage,
          targetPrice: alert.targetPrice,
          currentLowestPrice: alert.currentLowestPrice,
          retailerId: alert.retailerId,
          email: alert.email,
          status: alert.status,
          createdAt: alert.createdAt,
          lastCheckedAt: alert.lastCheckedAt,
        },
      });
    }

    console.log('✅ Database seeding complete!');
  } catch (error) {
    console.error('⚠️ Database seeding error:', error);
  }
}
