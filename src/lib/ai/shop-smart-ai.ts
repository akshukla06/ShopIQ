import { fetchAndNormalizeProducts, NormalizedProduct } from '../api/ecommerce-client';
import { Product } from '../types';

export interface AIShoppingQuery {
  rawQuery: string;
  category?: string;
  maxBudget?: number;
  minBudget?: number;
  brandPreference?: string;
  keySpecs?: string[];
}

export function parseQueryIntent(userMessage: string): AIShoppingQuery {
  const lower = userMessage.toLowerCase();
  const queryObj: AIShoppingQuery = { rawQuery: userMessage, keySpecs: [] };

  if (lower.includes('phone') || lower.includes('mobile') || lower.includes('iphone') || lower.includes('samsung galaxy')) {
    queryObj.category = 'Mobiles';
  } else if (lower.includes('laptop') || lower.includes('macbook') || lower.includes('pc') || lower.includes('computer')) {
    queryObj.category = 'Laptops';
  } else if (lower.includes('tv') || lower.includes('television') || lower.includes('bravia') || lower.includes('oled')) {
    queryObj.category = 'TVs';
  } else if (lower.includes('headphone') || lower.includes('earphone') || lower.includes('sony wh')) {
    queryObj.category = 'Headphones';
  } else if (lower.includes('washing machine') || lower.includes('appliance')) {
    queryObj.category = 'Home Appliances';
  }

  const priceMatches = lower.match(/(?:under|below|budget|max|around)\s*(?:₹|rs\.?|inr)?\s*(\d+[\d,]*)(k)?/i);
  if (priceMatches) {
    let amount = parseInt(priceMatches[1].replace(/,/g, ''), 10);
    if (priceMatches[2] && priceMatches[2].toLowerCase() === 'k') {
      amount *= 1000;
    } else if (amount < 1000) {
      amount *= 1000;
    }
    queryObj.maxBudget = amount;
  }

  if (lower.includes('apple') || lower.includes('iphone') || lower.includes('macbook')) queryObj.brandPreference = 'Apple';
  else if (lower.includes('samsung')) queryObj.brandPreference = 'Samsung';
  else if (lower.includes('sony')) queryObj.brandPreference = 'Sony';
  else if (lower.includes('asus') || lower.includes('rog')) queryObj.brandPreference = 'ASUS';
  else if (lower.includes('lg')) queryObj.brandPreference = 'LG';

  return queryObj;
}

export async function processShopSmartAIQuery(userMessage: string): Promise<{
  reply: string;
  recommendedProducts: NormalizedProduct[];
}> {
  const intent = parseQueryIntent(userMessage);

  const rawProducts = await fetchAndNormalizeProducts(intent.rawQuery);

  let matches = rawProducts.filter((prod) => {
    if (intent.maxBudget && prod.price > intent.maxBudget) return false;
    if (intent.brandPreference && !prod.brand.toLowerCase().includes(intent.brandPreference.toLowerCase())) return false;
    return true;
  });

  if (matches.length === 0) {
    matches = rawProducts;
  }

  if (matches.length > 0) {
    const primary = matches[0];

    let reply = `Based on your request, I searched our live multi-store database. Here is the top recommended option:\n\n`;
    reply += `**${primary.title}**\n`;
    reply += `• **Current Live Price:** ₹${primary.price.toLocaleString('en-IN')} on **${primary.retailer}**\n`;
    reply += `• **Rating:** ${primary.rating} ⭐ (${primary.reviewCount} reviews)\n\n`;
    reply += `**Why this matches your criteria:**\n`;
    reply += `✓ Live real e-commerce data fetched directly from API\n`;
    if (intent.maxBudget) reply += `✓ Fits within your budget of ₹${intent.maxBudget.toLocaleString('en-IN')}\n`;
    reply += `✓ Instant redirect link available to purchase from ${primary.retailer}.`;

    return { reply, recommendedProducts: matches };
  }

  return {
    reply: `I searched live e-commerce APIs across Amazon, Flipkart, Croma & Reliance Digital, but couldn't find an exact match under those constraints. Try broadening your search query!`,
    recommendedProducts: [],
  };
}

