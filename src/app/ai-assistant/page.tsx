'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AIMessage, Product } from '@/lib/types';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  CheckCircle2, 
  ArrowRight,
  Mic,
  Home,
  Compass,
  Tag,
  TrendingDown,
  Scale,
  Bookmark,
  Settings,
  ShieldCheck,
  Search,
  ChevronRight,
  Crown,
  Heart,
  Bell
} from 'lucide-react';

export default function AIAssistantPage() {
  const router = useRouter();
  const pathname = usePathname();

  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      content: 'Hi! I am ShopIQ AI, your personal shopping assistant. Ask me anything like "Find best laptop under ₹70k", "Compare iPhone 15 vs Samsung S24", or "Best noise cancelling headphones". I query live prices across 14 Indian stores to give transparent, unbiased advice.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const sidebarLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Explore', href: '/search', icon: Compass },
    { name: 'Deals', href: '/price-drops', icon: Tag },
    { name: 'Price Tracker', href: '/url-analyzer', icon: TrendingDown },
    { name: 'Compare', href: '/compare', icon: Scale },
    { name: 'AI Assistant', href: '/ai-assistant', icon: Sparkles, active: true },
    { name: 'Watchlist', href: '/watchlist', icon: Bookmark },
    { name: 'Settings', href: '/admin', icon: Settings },
  ];

  const quickPromptCards = [
    { title: 'Best laptop under 70k', desc: 'for coding & multitasking' },
    { title: 'Compare iPhone 15', desc: 'vs Samsung S24 Ultra' },
    { title: 'Best headphones under 5k', desc: 'with active noise cancellation' },
    { title: 'Find smart TV', desc: 'for 4K living room setup' },
  ];

  const popularSearches = [
    'iPhone 15', 'MacBook Air M2', 'Gaming Laptop', 'Sony Headphones', 'Samsung S24', '55 inch TV'
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = textToSend || inputMessage;
    if (!queryText.trim() || loading) return;

    const userMsg: AIMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: queryText }),
      });
      const data = await res.json();

      const aiMsg: AIMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        content: data.message || 'I searched our multi-store database and found these top matches for you.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedProducts: data.recommendedProducts || [],
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'assistant',
          content: 'Sorry, I encountered an issue querying the live store database. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const simulateVoiceInput = () => {
    setIsRecording(true);
    setTimeout(() => {
      setInputMessage('Best laptop under 70k for coding');
      setIsRecording(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
      {/* LEFT DARK SIDEBAR NAVIGATION (Matching Reference UI Frame 4) */}
      <aside className="w-64 bg-slate-900/90 border-r border-slate-800 p-5 flex flex-col justify-between hidden md:flex flex-shrink-0">
        <div className="space-y-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/30">
              S
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-white">
              Shop<span className="text-blue-400">IQ</span>
            </span>
          </Link>

          {/* Navigation Links List */}
          <nav className="space-y-1">
            {sidebarLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    item.active
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Upgrade to Pro Card Widget */}
        <div className="p-4 rounded-2xl bg-gradient-to-tr from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/30 space-y-2 relative overflow-hidden">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-extrabold">
            <Crown className="w-4 h-4" />
            <span>Upgrade to Pro</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-snug">
            Get advanced price alerts, unlimited AI recommendations and deep price insights.
          </p>
          <button className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-xs rounded-xl shadow-md transition-all">
            Upgrade Now
          </button>
        </div>
      </aside>

      {/* MAIN AI ASSISTANT CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header Bar */}
        <header className="h-16 border-b border-slate-800 px-6 flex items-center justify-between bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              <span>ShopIQ AI Assistant</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-900">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-900">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 p-0.5">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-xs font-bold text-white">
                AS
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 max-w-5xl mx-auto w-full space-y-8 flex-1">
          {/* HERO COSMIC AI BANNER (Matching Reference UI Frame 4) */}
          <div className="relative rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/40 p-8 shadow-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3 z-10 max-w-xl">
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Hi, how can I help you shop today?
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Ask anything, get real product suggestions, compare prices and find the best deals across Amazon, Flipkart, Myntra, Croma, and more.
              </p>
            </div>

            {/* 3D Robot Mascot Illustration */}
            <div className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center flex-shrink-0">
              <div className="w-full h-full rounded-3xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 p-1 shadow-2xl animate-pulse">
                <div className="w-full h-full rounded-[22px] bg-slate-950 flex flex-col items-center justify-center text-5xl">
                  🤖
                </div>
              </div>
            </div>
          </div>

          {/* QUICK PROMPT CARDS (Grid of 4) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {quickPromptCards.map((card) => (
              <button
                key={card.title}
                onClick={() => handleSendMessage(`${card.title} ${card.desc}`)}
                className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900 transition-all text-left group shadow-sm"
              >
                <div className="font-extrabold text-xs text-white group-hover:text-blue-400 mb-0.5">
                  {card.title}
                </div>
                <div className="text-[11px] text-slate-400">{card.desc}</div>
              </button>
            ))}
          </div>

          {/* AI CONVERSATION THREAD */}
          <div className="space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
                  {!isUser && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-md mt-1">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-2xl space-y-3 ${isUser ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? 'bg-blue-600 text-white rounded-tr-xs font-semibold shadow-md'
                          : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-xs shadow-md'
                      }`}
                    >
                      {msg.content}
                    </div>

                    {/* Product Recommendations Grid in Chat */}
                    {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {msg.recommendedProducts.map((p) => (
                          <div key={p.id} className="p-3.5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2 shadow-md">
                            <div className="flex items-center gap-3">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={p.primaryImage} alt={p.title} className="w-12 h-12 object-contain rounded-xl bg-slate-950 p-1" />
                              <div className="flex-1 min-w-0">
                                <h4 className="font-bold text-xs text-white truncate">{p.title}</h4>
                                <p className="text-[11px] font-black text-emerald-400">
                                  ₹{p.lowestPrice.toLocaleString('en-IN')} ({p.lowestPriceRetailer.toUpperCase()})
                                </p>
                              </div>
                            </div>
                            <Link
                              href={`/product/${p.id}`}
                              className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] rounded-xl text-center block transition-colors border border-slate-700"
                            >
                              View Deal &amp; All Stores
                            </Link>
                          </div>
                        ))}
                      </div>
                    )}

                    <span className="text-[10px] text-slate-500 block px-1">{msg.timestamp}</span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-3 items-center text-xs text-slate-400">
                <Bot className="w-4 h-4 text-blue-400 animate-spin" />
                <span>Searching multi-store price database...</span>
              </div>
            )}
          </div>

          {/* LARGE INPUT BAR WITH MIC & SEND BUTTON */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="relative pt-2"
          >
            <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-2xl p-2 shadow-2xl">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about products, compare, or get recommendations..."
                className="w-full pl-4 pr-24 py-3 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
              />

              <div className="absolute right-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={simulateVoiceInput}
                  className={`p-2 rounded-xl text-slate-400 hover:text-blue-400 transition-colors ${
                    isRecording ? 'animate-pulse text-rose-500 bg-rose-500/20' : ''
                  }`}
                  title="Voice Input"
                >
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  disabled={!inputMessage.trim() || loading}
                  className="p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl disabled:opacity-40 transition-all shadow-md"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>

          {/* POPULAR SEARCHES BAR */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-extrabold uppercase">Popular Searches:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => handleSendMessage(`Tell me about ${term}`)}
                className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-slate-300 font-medium transition-all"
              >
                {term}
              </button>
            ))}
          </div>

          {/* 4 FEATURE CARDS AT BOTTOM OF AI HUB */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800">
            {[
              { title: 'AI Recommendations', desc: 'Products tailored for you', icon: Sparkles },
              { title: 'Real-time Comparison', desc: 'Across multiple stores', icon: Scale },
              { title: 'Price Tracking', desc: 'Get notified on price drops', icon: TrendingDown },
              { title: 'Honest Reviews', desc: 'Make better decisions', icon: ShieldCheck },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                  <Icon className="w-5 h-5 text-blue-400 mb-1" />
                  <h4 className="font-bold text-xs text-white">{feature.title}</h4>
                  <p className="text-[11px] text-slate-400">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
