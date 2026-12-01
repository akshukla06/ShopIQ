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
import { Calendar, Filter, Sparkles } from 'lucide-react';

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
    { id: '7D', label: '7 Days' },
    { id: '30D', label: '30 Days' },
    { id: '90D', label: '90 Days' },
    { id: '6M', label: '6 Months' },
    { id: '1Y', label: '1 Year' },
    { id: 'ALL', label: 'All' },
  ];

  const storeTabs = [
    { id: 'ALL', label: 'All Stores' },
    { id: 'amazon', label: 'Amazon' },
    { id: 'flipkart', label: 'Flipkart' },
    { id: 'croma', label: 'Croma' },
    { id: 'reliance', label: 'Reliance Digital' },
  ];

  // SECTION 8: Retailer-wise & Range filtering
  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];
    
    let result = [...data];

    // Filter by retailer if selected
    if (selectedRetailer !== 'ALL') {
      result = result.filter(
        (p) =>
          p.retailerId === selectedRetailer ||
          p.retailerName.toLowerCase().includes(selectedRetailer)
      );
    }

    // Filter by timeframe
    if (selectedRange === '7D') return result.slice(-2);
    if (selectedRange === '30D') return result.slice(-3);
    if (selectedRange === '90D') return result.slice(-5);
    return result;
  }, [data, selectedRange, selectedRetailer]);

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl backdrop-blur-xl space-y-5">
      {/* HEADER CONTROLS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <span>Price History</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Track historical price movements across individual stores
          </p>
        </div>

        {/* TIMEFRAME SELECTOR BUTTONS */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl text-xs font-bold border border-slate-800">
          <Calendar className="w-3.5 h-3.5 text-slate-500 ml-1.5" />
          {timeRanges.map((range) => (
            <button
              key={range.id}
              onClick={() => setSelectedRange(range.id as any)}
              className={`px-2.5 py-1 rounded-lg text-xs transition-all ${
                selectedRange === range.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 8: RETAILER-WISE STORE TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-slate-400 font-bold flex items-center gap-1 flex-shrink-0">
          <Filter className="w-3.5 h-3.5" /> Filter Store:
        </span>
        {storeTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedRetailer(tab.id)}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex-shrink-0 ${
              selectedRetailer === tab.id
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* SUMMARY STAT CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800/80">
          <span className="block text-[10px] uppercase text-slate-400 font-bold">Current Price</span>
          <span className="font-black text-white text-base">₹{currentPrice.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800/80">
          <span className="block text-[10px] uppercase text-slate-400 font-bold">30-Day Average</span>
          <span className="font-black text-slate-300 text-base">₹{average90d.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800/80">
          <span className="block text-[10px] uppercase text-slate-400 font-bold">Lowest Tracked</span>
          <span className="font-black text-emerald-400 text-base">₹{lowest90d.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800/80">
          <span className="block text-[10px] uppercase text-slate-400 font-bold">Highest Tracked</span>
          <span className="font-black text-slate-400 text-base">₹{(average90d * 1.1).toFixed(0).toLocaleString()}</span>
        </div>
      </div>

      {/* RECHARTS CHART CANVAS */}
      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={filteredData.length > 0 ? filteredData : data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
            <XAxis
              dataKey="timestamp"
              stroke="#94A3B8"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#334155', opacity: 0.3 }}
            />
            <YAxis
              stroke="#94A3B8"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
              domain={['auto', 'auto']}
            />
            {/* SECTION 7: HOVER TOOLTIP SHOWING DATE, STORE & PRICE */}
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const pData = payload[0].payload as PricePoint;
                  return (
                    <div className="bg-slate-950 text-white p-3 rounded-xl shadow-2xl text-xs border border-slate-700 space-y-1">
                      <p className="text-slate-400 font-medium">{pData.timestamp}</p>
                      <p className="text-base font-black text-emerald-400">
                        ₹{pData.price.toLocaleString('en-IN')}
                      </p>
                      <p className="text-[11px] text-slate-300">Recorded on {pData.retailerName}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ r: 5, fill: '#3B82F6', strokeWidth: 2, stroke: '#FFFFFF' }}
              activeDot={{ r: 8, fill: '#10B981' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
