# Phase 4 Context & Decisions — Database Infrastructure & Persistence

## Phase Objective
Transition ShopIQ from an in-memory mock store (`src/lib/db/mock-db.ts`) to a persistent database layer while preserving full compatibility with the existing normalizer, matching engine, and bank offer calculator.

## Decisions & Design Specifications

### 1. Technology Choice
- **ORM**: Prisma ORM (`@prisma/client` & `prisma`)
- **Database**: PostgreSQL (with SQLite compatibility fallback for instant zero-config local development).
- **Type Integration**: Prisma-generated types mapped cleanly to domain types in `src/lib/types.ts`.

### 2. Schema Architecture
- `Product`: Main catalog item (`id`, `title`, `normalizedTitle`, `brand`, `model`, `category`, `subcategory`, `specs` JSON, `rating`, `reviewCount`, `priceStats` JSON, `dealQuality`).
- `Retailer`: E-Commerce store registry (`id`, `name`, `logo`, `domain`, `status`, `dataFetchMethod`).
- `Offer`: Product price listing per store (`id`, `productId`, `retailerId`, `displayedPrice`, `mrp`, `discountPercentage`, `availability`, `effectivePriceBreakdown` JSON).
- `PriceHistory`: Timestamped price points for trend visualization (`id`, `productId`, `retailerId`, `price`, `timestamp`).
- `PriceAlert`: User alert tracking (`id`, `productId`, `email`, `targetPrice`, `status`).

### 3. Data Migration & Seeding Strategy
- **Auto-Seeding**: Automatic seed script reading from `src/lib/db/mock-db.ts` to populate the database tables on first boot / initialization.
- **Repository Abstraction**: Refactor `mock-db.ts` calls into a unified data access layer (`src/lib/db/index.ts`) that handles database queries with fallback to mock data if the DB connection is uninitialized.

### 4. Downstream Phase Handoff
- Downstream phase planner (`/gsd-plan-phase 4`) will generate `PLAN.md` detailing step-by-step implementation of Prisma schema, seed script, DB client, and API route updates.
