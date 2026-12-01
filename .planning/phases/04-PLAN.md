# Phase 4 Plan — Database Infrastructure & Persistence

## Overview
Phase 4 transitions ShopIQ from pure in-memory mock datasets to a type-safe persistent database layer using Prisma ORM.

---

## 🎯 Objectives & Success Criteria
1. **Prisma Schema & Client**: Complete Prisma model definitions (`Product`, `Retailer`, `Offer`, `PriceHistory`, `PriceAlert`).
2. **Auto-Seeding**: Working seed script transforming `src/lib/db/mock-db.ts` into database rows on setup.
3. **Data Access Layer**: Abstracted DB engine in `src/lib/db/index.ts` supporting DB queries with fallback.
4. **API Route Migration**: Next.js App Router API routes (`/api/stores`, `/api/products/[id]`, `/api/search`) using DB client.
5. **Zero Breakdown**: Clean build without TypeScript or linting errors.

---

## 📌 Wave Breakdown & Tasks

### Wave 1: Prisma Installation & Schema Definition
- **Task 4.1.1**: Install `@prisma/client` and `prisma` CLI.
- **Task 4.1.2**: Create `prisma/schema.prisma` with models:
  - `Retailer`: Store metadata.
  - `Product`: Catalog items & specs.
  - `Offer`: Retailer-specific product offer with bank discount breakdown.
  - `PriceHistory`: Historical price records.
  - `PriceAlert`: Target price alerts.
- **Task 4.1.3**: Run `prisma generate` to produce type-safe Prisma client.

### Wave 2: Seed Script & Unified Data Access Layer
- **Task 4.2.1**: Implement seed script `src/lib/db/seed.ts` to populate DB tables from `mock-db.ts`.
- **Task 4.2.2**: Build unified DB wrapper `src/lib/db/index.ts` exposing async domain methods (`getProducts`, `getProductById`, `getStores`, `getPriceAlerts`, `createPriceAlert`).

### Wave 3: Route Integration & Build Verification
- **Task 4.3.1**: Refactor API endpoints to use unified DB interface.
- **Task 4.3.2**: Execute Next.js build verification (`npm run build`).

---

## 🔍 Verification Loop
- Run `npx prisma generate` to verify schema compilation.
- Run `npm run build` to confirm TypeScript type safety.
