import { DealQuality } from '../types';

export interface DealAnalysisResult {
  dealQuality: DealQuality;
  verdictReason: string;
  diffFromAverage: number;
  diffFromAllTimeLow: number;
  isAllTimeLow: boolean;
  hasEnoughHistory: boolean;
}

export class DealAnalyzerEngine {
  /**
   * Section 11 & 12 Deal Analysis & Lowest Price Assessment Engine
   * Calculates deal state strictly from historical stored price records. Never invents data.
   */
  static analyzeDeal(
    currentLowest: number,
    priceStats: {
      average90Days: number;
      lowest90Days: number;
      highest90Days: number;
      allTimeLow: number;
      hasEnoughHistory: boolean;
    }
  ): DealAnalysisResult {
    if (!priceStats.hasEnoughHistory || priceStats.average90Days === 0) {
      return {
        dealQuality: 'INSUFFICIENT_DATA',
        verdictReason: 'Not enough price history yet to calculate historical deal quality.',
        diffFromAverage: 0,
        diffFromAllTimeLow: 0,
        isAllTimeLow: false,
        hasEnoughHistory: false,
      };
    }

    const diffFromAvg = priceStats.average90Days - currentLowest;
    const diffFromAllTimeLow = currentLowest - priceStats.allTimeLow;
    const isAllTimeLow = currentLowest <= priceStats.allTimeLow;

    let quality: DealQuality = 'NORMAL';
    let reason = '';

    if (isAllTimeLow) {
      quality = 'EXCELLENT';
      reason = `🔥 Excellent Price! The current price of ₹${currentLowest.toLocaleString('en-IN')} matches the all-time tracked lowest price.`;
    } else if (diffFromAvg > 0) {
      quality = 'GOOD';
      reason = `Good Price! The current price is ₹${diffFromAvg.toLocaleString('en-IN')} below the 90-day average of ₹${priceStats.average90Days.toLocaleString('en-IN')}.`;
    } else if (diffFromAvg === 0) {
      quality = 'NORMAL';
      reason = `Normal Price. The current price matches the 90-day average price of ₹${priceStats.average90Days.toLocaleString('en-IN')}.`;
    } else {
      quality = 'ABOVE_AVG';
      reason = `Above Recent Average. The current price is ₹${Math.abs(diffFromAvg).toLocaleString('en-IN')} higher than the 90-day average. Consider setting a price alert.`;
    }

    return {
      dealQuality: quality,
      verdictReason: reason,
      diffFromAverage: diffFromAvg,
      diffFromAllTimeLow: diffFromAllTimeLow,
      isAllTimeLow,
      hasEnoughHistory: true,
    };
  }
}
