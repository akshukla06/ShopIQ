# System Architecture — ShopIQ

## Application Architecture Overview

ShopIQ is an intelligent Indian E-Commerce Price Intelligence & Comparison Platform built with Next.js 16 App Router. It aggregates product data across 14+ major Indian retailers, calculates effective prices with bank card offers, tracks price history, scores deal quality, and provides AI shopping assistance.

```mermaid
graph TD
    Client[Client Browser / Next.js App Router] --> API[Next.js API Routes /src/app/api]
    API --> StoreDB[Mock DB / In-Memory Product Store /src/lib/db]
    API --> MatchEngine[Matching Engine /src/lib/matching]
    API --> PriceCalc[Pricing Engine /src/lib/pricing]
    API --> AIAssistant[AI Shopping Assistant /src/lib/ai]
    
    MatchEngine --> Normalizer[Data Normalizer /src/lib/normalization]
    PriceCalc --> BankOffers[Bank Offer Evaluator /src/lib/pricing]
    StoreDB --> Adapters[Retailer Adapters /src/lib/retailers]
```

## Directory Structure

```
ShopIQ/
├── src/
│   ├── app/                    # Next.js App Router Pages & API Routes
│   │   ├── admin/              # Admin dashboard for matching & sync
│   │   ├── ai-assistant/       # Conversational shopping assistant
│   │   ├── api/                # REST endpoints (/stores, /products, /alerts, etc.)
│   │   ├── compare/            # Side-by-side product comparison tool
│   │   ├── price-drops/        # Hot deals & price drop aggregation
│   │   ├── product/[id]/       # Product detail page with history chart
│   │   ├── search/             # Multi-store search & filtering
│   │   ├── stores/             # Retailer status & coverage hub
│   │   ├── transparency/       # Data methodology & freshness index
│   │   ├── url-analyzer/       # URL parsing & matching tool
│   │   └── watchlist/          # Price drop alert tracker
│   ├── components/             # Reusable UI Components
│   │   ├── navbar.tsx          # Navigation header
│   │   ├── footer.tsx          # Footer with data methodology links
│   │   ├── retailer-table.tsx  # Offer comparison table
│   │   ├── price-chart.tsx     # Recharts historical pricing graph
│   │   ├── comparison-matrix.tsx # Matrix specs comparison
│   │   ├── price-badge.tsx     # Deal quality badges (EXCELLENT, GOOD, etc.)
│   │   └── track-price-modal.tsx # Price alert creation modal
│   └── lib/                    # Core Business Logic & Data Infrastructure
│       ├── types.ts            # Master TypeScript type definitions
│       ├── ai/                 # AI Assistant query engine
│       ├── db/                 # Product database & mock dataset
│       ├── matching/           # Multi-retailer product matching engine
│       ├── normalization/      # Title & spec normalization
│       ├── pricing/            # Effective price & bank offer calculations
│       └── retailers/          # Adapter interface & retailer definitions
```

## Core Data Subsystems

1. **Retailer Adapters (`/src/lib/retailers`)**: Standardized data fetchers translating retailer payload into unified `RetailerProductOffer` schema.
2. **Normalizer (`/src/lib/normalization`)**: Cleans product titles, extracts specifications (RAM, Storage, Color, Screen Size), standardizes brand names, and computes MPN/GTIN identifiers.
3. **Matching Engine (`/src/lib/matching`)**: Multi-tiered matching hierarchy:
   - Level 1: Hard match on GTIN / EAN / MPN
   - Level 2: Brand + Model + RAM + Storage match
   - Level 3: Tokenized title & spec fuzzy similarity scoring (confidence 0-100)
4. **Pricing & Bank Offer Engine (`/src/lib/pricing`)**: Calculates `estimatedEffectivePrice` by evaluating instant card discounts (HDFC, SBI, ICICI, Axis) against base store price.
