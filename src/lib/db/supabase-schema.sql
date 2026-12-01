-- ShopIQ Production PostgreSQL / Supabase Schema
-- Database DDL for Indian E-Commerce Price Intelligence Platform

CREATE TYPE freshness_status AS ENUM ('LIVE', 'RECENT', 'OLDER', 'STALE', 'UNKNOWN');
CREATE TYPE deal_quality AS ENUM ('EXCELLENT', 'GOOD', 'NORMAL', 'ABOVE_AVG', 'INSUFFICIENT_DATA');
CREATE TYPE match_status AS ENUM ('MERGED', 'UNCERTAIN', 'REJECTED');
CREATE TYPE alert_status AS ENUM ('ACTIVE', 'TRIGGERED');

-- 1. Retailers Table
CREATE TABLE retailers (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    logo VARCHAR(255) NOT NULL,
    domain VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'healthy',
    last_refresh TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    products_tracked BIGINT DEFAULT 0,
    affiliate_enabled BOOLEAN DEFAULT true,
    data_fetch_method VARCHAR(100) DEFAULT 'Official API'
);

-- 2. Master Products Table
CREATE TABLE products (
    id VARCHAR(100) PRIMARY KEY,
    gtin VARCHAR(50) UNIQUE,
    mpn VARCHAR(100),
    sku VARCHAR(100),
    title VARCHAR(500) NOT NULL,
    normalized_title VARCHAR(500) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    category VARCHAR(100) NOT NULL,
    subcategory VARCHAR(100),
    primary_image TEXT NOT NULL,
    additional_images JSONB DEFAULT '[]'::jsonb,
    rating NUMERIC(3, 2) DEFAULT 0.0,
    review_count INT DEFAULT 0,
    lowest_price NUMERIC(12, 2) NOT NULL,
    lowest_price_retailer VARCHAR(50) REFERENCES retailers(id),
    highest_price NUMERIC(12, 2) NOT NULL,
    available_stores_count INT DEFAULT 1,
    price_last_updated TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    overall_freshness freshness_status DEFAULT 'LIVE',
    specs JSONB NOT NULL,
    price_stats JSONB NOT NULL,
    deal_quality deal_quality DEFAULT 'NORMAL',
    deal_verdict_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Retailer Product Offers Table
CREATE TABLE retailer_products (
    id VARCHAR(100) PRIMARY KEY,
    product_id VARCHAR(100) REFERENCES products(id) ON DELETE CASCADE,
    retailer_id VARCHAR(50) REFERENCES retailers(id),
    retailer_product_id VARCHAR(255) NOT NULL,
    displayed_price NUMERIC(12, 2) NOT NULL,
    mrp NUMERIC(12, 2) NOT NULL,
    discount_percentage INT DEFAULT 0,
    currency VARCHAR(10) DEFAULT 'INR',
    availability VARCHAR(50) DEFAULT 'IN_STOCK',
    seller_name VARCHAR(255),
    seller_rating NUMERIC(3, 2),
    delivery_info TEXT,
    free_delivery BOOLEAN DEFAULT true,
    product_url TEXT NOT NULL,
    affiliate_url TEXT NOT NULL,
    last_checked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    freshness freshness_status DEFAULT 'LIVE',
    data_score INT DEFAULT 100,
    applicable_offers JSONB DEFAULT '[]'::jsonb,
    estimated_effective_price NUMERIC(12, 2) NOT NULL,
    effective_price_breakdown JSONB NOT NULL
);

-- 4. Price History Table
CREATE TABLE price_history (
    id BIGSERIAL PRIMARY KEY,
    product_id VARCHAR(100) REFERENCES products(id) ON DELETE CASCADE,
    retailer_id VARCHAR(50) REFERENCES retailers(id),
    price NUMERIC(12, 2) NOT NULL,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Product Matching Queue Table
CREATE TABLE product_matches (
    id VARCHAR(100) PRIMARY KEY,
    target_product_id VARCHAR(100) REFERENCES products(id) ON DELETE CASCADE,
    source_retailer_id VARCHAR(50) REFERENCES retailers(id),
    source_title VARCHAR(500) NOT NULL,
    source_url TEXT NOT NULL,
    confidence_score INT NOT NULL,
    match_hierarchy VARCHAR(50) NOT NULL,
    status match_status DEFAULT 'UNCERTAIN',
    matched_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Price Alerts Table
CREATE TABLE price_alerts (
    id VARCHAR(100) PRIMARY KEY,
    product_id VARCHAR(100) REFERENCES products(id) ON DELETE CASCADE,
    target_price NUMERIC(12, 2) NOT NULL,
    email VARCHAR(255) NOT NULL,
    status alert_status DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_checked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for ultra-fast query performance
CREATE INDEX idx_products_brand ON products(brand);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_gtin ON products(gtin);
CREATE INDEX idx_products_lowest_price ON products(lowest_price);
CREATE INDEX idx_retailer_products_product_id ON retailer_products(product_id);
CREATE INDEX idx_retailer_products_retailer_id ON retailer_products(retailer_id);
CREATE INDEX idx_price_history_product_time ON price_history(product_id, recorded_at DESC);
