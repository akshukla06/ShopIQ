export interface CategoryItem {
  id: string;
  name: string;
  iconName: string;
  itemCount: string;
}

export interface PopularSearchItem {
  query: string;
  badge?: string;
}

export interface PriceDropProduct {
  id: string;
  name: string;
  image: string;
  currentPrice: number;
  previousPrice: number;
  savedAmount: number;
  retailer: string;
  updatedTime: string;
  category: string;
  rating: number;
}

export interface TrendingProduct {
  id: string;
  name: string;
  image: string;
  lowestPrice: number;
  mrp: number;
  storeCount: number;
  rating: number;
  reviewCount: number;
  dealVerdict: 'GOOD_PRICE' | 'EXCELLENT_DEAL' | 'AVERAGE_PRICE';
  category: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'mobiles', name: 'Mobiles', iconName: 'Smartphone', itemCount: '2.4k+ items' },
  { id: 'laptops', name: 'Laptops', iconName: 'Laptop', itemCount: '1.2k+ items' },
  { id: 'tvs', name: 'TVs', iconName: 'Tv', itemCount: '850+ items' },
  { id: 'audio', name: 'Audio', iconName: 'Headphones', itemCount: '3.1k+ items' },
  { id: 'gaming', name: 'Gaming', iconName: 'Gamepad2', itemCount: '920+ items' },
  { id: 'cameras', name: 'Cameras', iconName: 'Camera', itemCount: '450+ items' },
  { id: 'appliances', name: 'Appliances', iconName: 'Sparkles', itemCount: '1.8k+ items' },
  { id: 'fashion', name: 'Fashion', iconName: 'Shirt', itemCount: '5.0k+ items' },
];

export const POPULAR_SEARCHES: PopularSearchItem[] = [
  { query: 'iPhone 15 128GB', badge: 'Trending' },
  { query: 'Samsung Galaxy S24 Ultra', badge: 'Hot Deal' },
  { query: 'MacBook Air M3', badge: 'Popular' },
  { query: 'Sony WH-1000XM5', badge: 'Lowest Ever' },
  { query: 'LG C3 55" OLED TV' },
  { query: 'PS5 Slim Console', badge: 'In Stock' }
];

export const PRICE_DROPS: PriceDropProduct[] = [
  {
    id: 'pd-1',
    name: 'Apple iPhone 15 (128GB) - Black',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    currentPrice: 68499,
    previousPrice: 72999,
    savedAmount: 4500,
    retailer: 'Flipkart',
    updatedTime: 'Updated 5 min ago',
    category: 'Mobiles',
    rating: 4.7
  },
  {
    id: 'pd-2',
    name: 'Apple MacBook Air M3 (8GB / 256GB)',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    currentPrice: 89990,
    previousPrice: 104900,
    savedAmount: 14910,
    retailer: 'Amazon',
    updatedTime: 'Updated 12 min ago',
    category: 'Laptops',
    rating: 4.8
  },
  {
    id: 'pd-3',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80',
    currentPrice: 24990,
    previousPrice: 29990,
    savedAmount: 5000,
    retailer: 'Croma',
    updatedTime: 'Updated 18 min ago',
    category: 'Audio',
    rating: 4.6
  },
  {
    id: 'pd-4',
    name: 'Samsung 55" 4K Smart OLED TV (2024)',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&auto=format&fit=crop&q=80',
    currentPrice: 74990,
    previousPrice: 89900,
    savedAmount: 14910,
    retailer: 'Reliance Digital',
    updatedTime: 'Updated 2 minutes ago',
    category: 'TVs',
    rating: 4.9
  }
];

export const TRENDING_PRODUCTS: TrendingProduct[] = [
  {
    id: 'tp-1',
    name: 'Apple iPhone 15 Pro (256GB)',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    lowestPrice: 124900,
    mrp: 134900,
    storeCount: 6,
    rating: 4.8,
    reviewCount: 3420,
    dealVerdict: 'EXCELLENT_DEAL',
    category: 'Mobiles'
  },
  {
    id: 'tp-2',
    name: 'Samsung Galaxy S24 Ultra 5G',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
    lowestPrice: 119999,
    mrp: 129999,
    storeCount: 5,
    rating: 4.7,
    reviewCount: 1890,
    dealVerdict: 'GOOD_PRICE',
    category: 'Mobiles'
  },
  {
    id: 'tp-3',
    name: 'Dell XPS 13 Intel Core Ultra 7',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80',
    lowestPrice: 139990,
    mrp: 152000,
    storeCount: 4,
    rating: 4.5,
    reviewCount: 412,
    dealVerdict: 'GOOD_PRICE',
    category: 'Laptops'
  },
  {
    id: 'tp-4',
    name: 'Sony PlayStation 5 Slim Digital',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80',
    lowestPrice: 44990,
    mrp: 49990,
    storeCount: 8,
    rating: 4.9,
    reviewCount: 5120,
    dealVerdict: 'EXCELLENT_DEAL',
    category: 'Gaming'
  }
];

export const HERO_FLOATING_COMPARISON = {
  productTitle: 'iPhone 15 (128GB)',
  retailers: [
    { name: 'Amazon', price: 69999, logo: 'Amazon' },
    { name: 'Flipkart', price: 68499, logo: 'Flipkart', isBest: true },
    { name: 'Croma', price: 70990, logo: 'Croma' },
  ],
  bestPrice: 68499,
  savings: 2491
};
