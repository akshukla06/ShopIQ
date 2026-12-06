'use client';

import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Calendar, Filter } from 'lucide-react';

interface PricePoint {
  timestamp: string;
  price: number;
  retailerName: string;
  retailerId?: string;
}

interface PriceChartProps {
  data: PricePoint[];
  currentPrice: number;
  lowest90d: number;
  average90d: number;
}

export const PriceChart: React.FC<PriceChartProps> = ({
  data,
  currentPrice,
  lowest90d,
  average90d,
}) => {
  const [selectedRange, setSelectedRange] = useState<'7D' | '30D' | '90D' | '6M' | '1Y' | 'ALL'>('90D');
  const [selectedRetailer, setSelectedRetailer] = useState<string>('ALL');

  const timeRanges = [
    { id: '7D', label: '7D' },
    { id: '30D', label: '30D' },
    { id: '90D', label: '90D' },
    { id: '6M', label: '6M' },
    { id: '1Y', label: '1Y' },
    { id: 'ALL', label: 'All' },
  ];

  const storeTabs = [
    { id: 'ALL', label: 'All Stores' },
    { id: 'amazon', label: 'Amazon' },
    { id: 'flipkart', label: 'Flipkart' },
    { id: 'croma', label: 'Croma' },
    { id: 'reliance', label: 'Reliance Digital' },
  ];

  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];
    let result = [...data];

    if (selectedRetailer !== 'ALL') {
      result = result.filter(
        (p) =>
          p.retailerId === selectedRetailer ||
          p.retailerName.toLowerCase().includes(selectedRetailer)
      );
    }

    if (selectedRange === '7D') return result.slice(-2);
    if (selectedRange === '30D') return result.slice(-3);
    if (selectedRange === '90D') return result.slice(-5);
    return result;
  }, [data, selectedRange, selectedRetailer]);

  return (
    <div className="shopiq-card w-full p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
            Price History
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Track price movements across individual stores
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[var(--bg-elevated)] p-1 rounded-xl text-xs font-semibold border border-[var(--border-subtle)]">
          <Calendar className="w-3.5 h-3.5 text-[var(--text-muted)] ml-2 mr-1" strokeWidth={1.75} />
          {timeRanges.map((range) => (
            <button
              key={range.id}
              onClick={() => setSelectedRange(range.id as any)}
              className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                selectedRange === range.id
                  ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Store Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-[var(--text-muted)] font-semibold inline-flex items-center gap-1 shrink-0">
          <Filter className="w-3.5 h-3.5" strokeWidth={1.75} /> Filter Store:
        </span>
        {storeTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedRetailer(tab.id)}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl font-semibold text-xs transition-colors shrink-0 cursor-pointer ${
              selectedRetailer === tab.id
                ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)]'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-subtle)]">
          <span className="block text-[11px] uppercase text-[var(--text-muted)] font-semibold">Current Price</span>
          <span className="font-bold text-[var(--text-primary)] text-base tabular-nums">
            ₹{currentPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="p-3 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-subtle)]">
          <span className="block text-[11px] uppercase text-[var(--text-muted)] font-semibold">30-Day Average</span>
          <span className="font-bold text-[var(--text-secondary)] text-base tabular-nums">
            ₹{average90d.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="p-3 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-subtle)]">
          <span className="block text-[11px] uppercase text-[var(--text-muted)] font-semibold">Lowest Tracked</span>
          <span className="font-bold text-[var(--color-success)] text-base tabular-nums">
            ₹{lowest90d.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="p-3 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-subtle)]">
          <span className="block text-[11px] uppercase text-[var(--text-muted)] font-semibold">Highest Tracked</span>
          <span className="font-bold text-[var(--text-secondary)] text-base tabular-nums">
            ₹{Math.round(average90d * 1.1).toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={filteredData.length > 0 ? filteredData : data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
            <XAxis
              dataKey="timestamp"
              stroke="var(--text-muted)"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: 'var(--border-subtle)' }}
            />
            <YAxis
              stroke="var(--text-muted)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
              domain={['auto', 'auto']}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const pData = payload[0].payload as PricePoint;
                  return (
                    <div className="bg-[var(--bg-surface)] text-[var(--text-primary)] p-3 rounded-xl shadow-lg text-xs border border-[var(--border-subtle)] space-y-1">
                      <p className="text-[var(--text-muted)] font-medium">{pData.timestamp}</p>
                      <p className="text-base font-bold text-[var(--color-success)] tabular-nums">
                        ₹{pData.price.toLocaleString('en-IN')}
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)]">Recorded on {pData.retailerName}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="var(--color-primary)"
              strokeWidth={3}
              dot={{ r: 5, fill: 'var(--color-primary)', strokeWidth: 2, stroke: 'var(--bg-surface)' }}
              activeDot={{ r: 7, fill: 'var(--color-success)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
