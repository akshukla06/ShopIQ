# Integrations & External Services — ShopIQ

## E-Commerce Retailers Covered
1. **Amazon India** (`amazon.in`)
2. **Flipkart** (`flipkart.com`)
3. **Croma** (`croma.com`)
4. **Reliance Digital** (`reliancedigital.in`)
5. **Myntra** (`myntra.com`)
6. **Ajio** (`ajio.com`)
7. **Tata CLiQ** (`tatacliq.com`)
8. **Vijay Sales** (`vijaysales.com`)
9. **JioMart** (`jiomart.com`)
10. **Meesho** (`meesho.com`)
11. **Nykaa** (`nykaa.com`)
12. **Snapdeal** (`snapdeal.com`)
13. **Decathlon** (`decathlon.in`)
14. **Pepperfry** (`pepperfry.com`)

## Data Sources & Fetch Methods
- **Official Merchant APIs**: Directly queried where available.
- **Structured Feeds**: Batch ingested product catalog feeds.
- **Authorized Direct Sync**: Scheduled API updates with data freshness timestamps (`LIVE`, `RECENT`, `OLDER`, `STALE`).
- **Demo Adapters**: Fallback mock adapter engine for local development & demonstration.

## Financial & Bank Integration Support
- Instant Card Discount Evaluation: SBI, HDFC, ICICI, Axis, Kotak, Axis Bank.
- Card Types Supported: Credit Card, Debit Card, EMI, No-Cost EMI.
