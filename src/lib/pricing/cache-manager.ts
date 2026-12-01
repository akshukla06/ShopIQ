import { FreshnessStatus } from '../types';

export class PriceCacheManager {
  /**
   * Section 13 Price Freshness Indicator Formatting
   */
  static getFreshnessInfo(lastCheckedIsoString: string): {
    status: FreshnessStatus;
    label: string;
    colorClass: string;
    icon: string;
  } {
    if (!lastCheckedIsoString) {
      return {
        status: 'UNKNOWN',
        label: 'Price unavailable',
        colorClass: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
        icon: '🔴',
      };
    }

    const diffMs = Date.now() - new Date(lastCheckedIsoString).getTime();
    const diffMins = Math.floor(diffMs / (60 * 1000));
    const diffHours = Math.floor(diffMs / (60 * 60 * 1000));

    if (diffMins < 15) {
      return {
        status: 'LIVE',
        label: diffMins <= 1 ? 'Updated 1 min ago' : `Updated ${diffMins} min ago`,
        colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        icon: '🟢',
      };
    }

    if (diffMins < 60) {
      return {
        status: 'RECENT',
        label: `Updated ${diffMins} min ago`,
        colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        icon: '🟢',
      };
    }

    if (diffHours < 3) {
      return {
        status: 'OLDER',
        label: `Updated ${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`,
        colorClass: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
        icon: '🟡',
      };
    }

    if (diffHours < 24) {
      return {
        status: 'STALE',
        label: `Updated ${diffHours} hours ago`,
        colorClass: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
        icon: '🟠',
      };
    }

    return {
      status: 'STALE',
      label: 'Price unavailable',
      colorClass: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
      icon: '🔴',
    };
  }

  /**
   * Check if price requires background refresh based on product priority
   */
  static needsRefresh(lastCheckedIsoString: string, isTrackedProduct = false): boolean {
    const diffMs = Date.now() - new Date(lastCheckedIsoString).getTime();
    const maxAgeMs = isTrackedProduct ? 15 * 60 * 1000 : 60 * 60 * 1000; // 15 mins for tracked, 1 hour for general
    return diffMs > maxAgeMs;
  }
}
