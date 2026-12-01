# Technology Stack — ShopIQ

## Core Framework & Runtime
- **Framework**: Next.js 16.3.8 (App Router with Server & Client Components)
- **Library**: React 19.2.8 / React DOM 19.2.8
- **Language**: TypeScript 5.x
- **Node Environment**: Node.js 20+

## Styling & UI Design
- **CSS Engine**: Tailwind CSS 4 (`@tailwindcss/postcss`)
- **Icons**: Lucide React (`lucide-react`)
- **Data Visualization**: Recharts (`recharts` 3.10.1)
- **Utilities**: `clsx`, `tailwind-merge`

## Data Architecture & Domain Infrastructure
- **Retailer Adapters**: Standardized adapter pattern across 14+ Indian E-commerce retailers (Amazon, Flipkart, Croma, Reliance, Myntra, Ajio, Tata CLiQ, Vijay Sales, JioMart, Meesho, Nykaa, Snapdeal, Decathlon, Pepperfry).
- **Normalizer**: Brand, specs, MPN/GTIN identifiers, and model string normalization engines.
- **Matching Engine**: Deterministic identifier matching (GTIN/MPN/SKU) hierarchy falling back to title & specs fuzzy similarity.
- **Price Analysis**: 90-day price trends, bank offer effective price breakdown, and deal quality scoring.

## Quality & Tooling
- **Linter**: ESLint 9 (`eslint-config-next`)
- **Build Tool**: Next.js Compiler / PostCSS
