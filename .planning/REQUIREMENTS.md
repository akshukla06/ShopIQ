# Requirements & Features — ShopIQ

## Active Requirements

### v1.0 Core Capabilities (Implemented / Foundation)
- [x] **REQ-CORE-01**: Multi-store aggregation supporting 14+ Indian retailers.
- [x] **REQ-CORE-02**: Standardized data normalizer for titles, specs (RAM, Storage, Color, Display), brand, and model.
- [x] **REQ-CORE-03**: Hierarchical matching engine (GTIN -> MPN -> Brand/Model -> Fuzzy Title Similarity).
- [x] **REQ-CORE-04**: Bank offer calculation engine estimating final effective price with card discounts.
- [x] **REQ-CORE-05**: Interactive Recharts 90-day price history component with retailer overlay.
- [x] **REQ-CORE-06**: Conversational AI Shopping Assistant page and query parser.
- [x] **REQ-CORE-07**: Price drop watchlist modal and alert state management.
- [x] **REQ-CORE-08**: Multi-retailer side-by-side spec comparison matrix.

### v1.1 Enhancements & Roadmap Candidates
- [ ] **REQ-ADV-01**: Persistent database integration (PostgreSQL / Prisma / Drizzle) replacing mock store DB.
- [ ] **REQ-ADV-02**: Real-time live scraper / affiliate feed webhooks for live price refresh.
- [ ] **REQ-ADV-03**: Email / Push notification delivery system for price alert triggers.
- [ ] **REQ-ADV-04**: User authentication (NextAuth / Clerk) for personal watchlist sync across devices.
