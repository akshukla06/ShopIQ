# ShopIQ — Intelligent E-Commerce Price Intelligence & Comparison Platform

## Executive Summary
ShopIQ is an AI-powered Indian e-commerce aggregation and price intelligence platform. It tracks product prices across 14+ major Indian online stores, normalizes metadata, matches identical products across stores using deterministic and fuzzy hierarchy matching, calculates real effective prices including bank card discounts & EMI offers, and provides interactive analytics and AI shopping recommendations.

## Tech Stack
- **Framework**: Next.js 16.3.8 (App Router, React 19.2.8, TypeScript 5)
- **Styling**: Tailwind CSS 4, Lucide React, Recharts
- **Domain Engines**: Custom Normalization Engine, Hierarchical Product Matcher, Effective Price Evaluator, AI Shopping Assistant Engine

## Core Features
1. **Multi-Store Price Aggregation**: Live pricing & stock status from 14+ retailers (Amazon, Flipkart, Croma, Reliance, Myntra, etc.).
2. **Effective Price & Bank Offer Calculator**: Computes net price after applying instant bank discounts (HDFC, SBI, ICICI, Axis).
3. **90-Day Price Trend Analytics**: Visual price history charts, lowest-ever indicators, and deal quality scoring (`EXCELLENT`, `GOOD`, `ABOVE_AVG`, `NORMAL`).
4. **Product Matcher Engine**: MPN/GTIN matching falling back to brand, model, storage, and title similarity.
5. **AI Shopping Assistant**: Conversational recommendation engine suggesting top products based on budget and requirements.
6. **Price Drop Watchlist**: Instant price drop alert notifications and target price tracking.
7. **URL Analyzer & Matcher**: Direct product URL parsing and store comparison lookup.
