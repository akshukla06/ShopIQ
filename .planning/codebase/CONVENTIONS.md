# Code Conventions & Design System — ShopIQ

## Code Style & Architecture
- **TypeScript**: Strict typing across domain models (`src/lib/types.ts`). Explicit interfaces for all components and API handlers.
- **Next.js App Router**:
  - File-based routing under `src/app/`.
  - API routes under `src/app/api/` returning structured JSON responses (`{ success: boolean, data: ... }`).
  - Client components explicitly marked with `'use client'`.
- **UI Components**: Located in `src/components/`, named with kebab-case filenames (e.g. `retailer-table.tsx`, `price-chart.tsx`).

## Design System & Aesthetics
- **Theme**: Premium modern dark mode & modern sleek UI.
- **Palette**: Slate/Zinc background (`#09090b`), Indigo/Violet brand primary (`#6366f1` / `#8b5cf6`), Emerald for price drops (`#10b981`), Amber for alerts (`#f59e0b`).
- **Typography**: Geist / Inter with crisp weight hierarchy.
- **Micro-Interactions**: Hover scales, subtle glow effects, smooth tab transitions, dynamic badges.
