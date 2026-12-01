# 🔍 ShopIQ UI/UX & Codebase Audit and Upgrade Plan

## STEP 0 — AUDIT FINDINGS

### 1. Existing Foundation Strengths
- **Framework**: Next.js 16.3 App Router with Turbopack & React 19.
- **Domain Logic**: Normalization engine, 3-level product matching hierarchy, bank discount calculator, and Prisma DB integration with mock fallback.
- **Iconography & Visuals**: `lucide-react` icons and Recharts data visualizers.

### 2. Identified Weaknesses & Enhancement Areas
- **Theme & Palette**: Hardcoded dark backgrounds without a seamless Light/Dark mode toggle context.
- **Micro-Animations & Smoothness**: Lacked Framer Motion scroll reveals, springy modal enter/exits, hero floating card parallax, copy-to-clipboard toast feedback, and confetti triggers.
- **Catalog Density**: Mock dataset contained only 8 items. Needs 30+ rich products across Mobiles, Laptops, TVs, Headphones, Smartwatches, Appliances, Audio, Fashion, Beauty, Shoes.
- **Navigation & Search**: Missing a category mega-menu dropdown, live URL parsing indicator in the search bar, and auth modal.
- **Product Detail Polish**: Needs sortable retailer price table with "Best Price" emerald highlight badges, 1M/3M/6M/1Y/All range selectors on Recharts price history, buy/wait verdict gauge, and smart recommendations with reason tags.
- **Compare & Deals Pages**: Needs category winner badges ("Winner: Battery", "Winner: Performance"), deal category tabs (Hot, Price Drops, Coupons, Under ₹1k/₹10k), and countdown timers.
- **Tracker & Wishlist**: Needs progress bars toward target price, total savings counter, and alert toggles.

---

## 🛠️ UPGRADE PLAN & IMPLEMENTATION ROADMAP

1. **Theme Context (`src/context/theme-context.tsx`)**:
   - Provide light/dark mode CSS variables (`bg-background`, `text-foreground`, `border-border`) with local storage persistence and navbar toggle button.
2. **Extended Mock Catalog (`src/lib/db/mock-db.ts`)**:
   - Expand to 30+ detailed products across Mobiles, Laptops, TVs, Audio, Wearables, Appliances, Shoes, Beauty, and Fashion with realistic Indian prices (`₹`), 12-month price history, coupons, and bank card offers.
3. **Global Animation & UI Components**:
   - Install & integrate `framer-motion` for scroll reveals, springy modals, floating hero cards, and `canvas-confetti` for alert creation feedback.
   - Toast notification system (`src/components/toast-container.tsx`).
4. **Enhanced Navbar & Hero (`src/components/navbar.tsx`, `src/app/page.tsx`)**:
   - Blur-on-scroll glassmorphism header, category mega-menu dropdown, search bar supporting text & pasted URLs, trending search chips, infinite store logo marquee.
5. **Product Detail Page Upgrade (`src/app/product/[id]/page.tsx`)**:
   - Gallery zoom, sortable store price table with emerald "Best Price" badge, Recharts history with 1M/3M/6M/1Y/All filter tabs, Buy/Wait verdict gauge, bank offer code copy buttons, and smart recommendation cards with reason tags.
6. **Compare, Deals, Wishlist & Auth Modals**:
   - Compare matrix with category winners, Deals page with countdown timers, Wishlist with progress bars & total savings card, Auth modal with clean split layout.
