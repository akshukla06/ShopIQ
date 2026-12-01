'use client';

import React from 'react';
import { FreshnessStatus } from '@/lib/types';
import { Clock, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';

interface PriceBadgeProps {
  status: FreshnessStatus;
  lastCheckedAt?: string;
  showTimestamp?: boolean;
}

export const PriceBadge: React.FC<PriceBadgeProps> = ({ status, lastCheckedAt, showTimestamp = true }) => {
  let label = 'Live Price';
  let badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
  let Icon = CheckCircle2;

  if (status === 'LIVE') {
    label = 'LIVE / Checked <5m ago';
    badgeStyle = 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30';
    Icon = CheckCircle2;
  } else if (status === 'RECENT') {
    label = 'RECENT / Checked <30m ago';
    badgeStyle = 'bg-blue-500/10 text-blue-600 border-blue-500/20 dark:bg-blue-500/20 dark:text-blue-400 dark:border-blue-500/30';
    Icon = Clock;
  } else if (status === 'OLDER') {
    label = 'OLDER / Checked <6h ago';
    badgeStyle = 'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/30';
    Icon = AlertTriangle;
  } else if (status === 'STALE') {
    label = 'STALE / >6h ago';
    badgeStyle = 'bg-rose-500/10 text-rose-600 border-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400 dark:border-rose-500/30';
    Icon = AlertCircle;
  }

  // Calculate relative time string if provided
  let timeAgoStr = '';
  if (lastCheckedAt) {
    const diffMins = Math.floor((Date.now() - new Date(lastCheckedAt).getTime()) / 60000);
    if (diffMins < 1) timeAgoStr = 'Checked just now';
    else if (diffMins < 60) timeAgoStr = `Checked ${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
    else {
      const hours = Math.floor(diffMins / 60);
      timeAgoStr = `Checked ${hours} hr${hours > 1 ? 's' : ''} ago`;
    }
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${badgeStyle}`}>
      <Icon className="w-3.5 h-3.5 flex-shrink-0 animate-pulse" />
      <span>{showTimestamp && timeAgoStr ? timeAgoStr : label}</span>
    </div>
  );
};
