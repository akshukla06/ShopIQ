'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Breadcrumbs } from '@/components/shop/Breadcrumbs';
import { PageMasthead } from '@/components/shop/PageMasthead';
import { TrendingNowStrip } from '@/components/shop/TrendingNowStrip';
import { AIMessage } from '@/lib/types';
import {
  Sparkles,
  Send,
  Bot,
  ArrowRight,
  Mic,
  TrendingDown,
  Scale,
  ShieldCheck,
} from 'lucide-react';

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      content:
        'Hi! I am ShopIQ AI, your personal shopping assistant. Ask me anything like "Find best laptop under ₹70k", "Compare iPhone 15 vs Samsung S24", or "Best noise cancelling headphones". I query live prices across 17 Indian stores to give transparent, unbiased advice.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const quickPromptCards = [
    { title: 'Best laptop under 70k', desc: 'for coding & multitasking' },
    { title: 'Compare iPhone 15', desc: 'vs Samsung S24 Ultra' },
    { title: 'Best headphones under 5k', desc: 'with active noise cancellation' },
    { title: 'Find smart TV', desc: 'for 4K living room setup' },
  ];

  const popularSearches = [
    'iPhone 15',
    'MacBook Air M2',
    'Gaming Laptop',
    'Sony Headphones',
    'Samsung S24',
    '55 inch TV',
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
    <SiteLayout>
      <section className="section-pad">
        <div className="container-main space-y-8">
          <Breadcrumbs items={[{ label: 'AI Shopper' }]} />

          <PageMasthead
            index="07"
            eyebrow="BUYING DESK"
            title="Ask the ShopIQ Buying Guide"
            description="Describe what you need and your budget — query live offers across Amazon, Flipkart, Myntra, Croma & more with direct store comparisons."
          />

          {/* Horizontal Scrollable Quick Prompt Chips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickPromptCards.map((card) => (
              <button
                key={card.title}
                onClick={() => handleSendMessage(`${card.title} ${card.desc}`)}
                className="shopiq-card shopiq-card-hover p-4 text-left group cursor-pointer"
              >
                <div className="font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--color-primary)] mb-1 transition-colors">
                  {card.title}
                </div>
                <div className="text-xs text-[var(--text-muted)]">{card.desc}</div>
              </button>
            ))}
          </div>

          {/* Conversation Thread */}
          <div className="shopiq-card p-5 sm:p-6 space-y-6">
            <div className="space-y-4">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div key={msg.id} className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
                    {!isUser && (
                      <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] text-[var(--text-on-primary)] flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="w-4 h-4" strokeWidth={1.75} />
                      </div>
                    )}

                    <div className={`max-w-2xl space-y-2 ${isUser ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                          isUser
                            ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)] font-medium'
                            : 'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
                        }`}
                      >
                        {msg.content}
                      </div>

                      {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          {msg.recommendedProducts.map((p) => (
                            <div key={p.id} className="shopiq-card p-3.5 space-y-3">
                              <div className="flex items-center gap-3">
                                <img
                                  src={p.primaryImage}
                                  alt={p.title}
                                  className="w-12 h-12 object-contain rounded-xl bg-[var(--bg-image-frame)] border border-[var(--border-subtle)] p-1"
                                />
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-bold text-xs text-[var(--text-primary)] truncate">{p.title}</h4>
                                  <p className="text-xs font-bold text-[var(--color-success)] tabular-nums">
                                    ₹{p.lowestPrice.toLocaleString('en-IN')} ({p.lowestPriceRetailer.toUpperCase()})
                                  </p>
                                </div>
                              </div>
                              <Link href={`/product/${p.id}`} className="btn-secondary w-full text-xs">
                                <span>View Deal &amp; All Stores</span>
                                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                              </Link>
                            </div>
                          ))}
                        </div>
                      )}

                      <span className="text-[11px] text-[var(--text-muted)] block px-1">{msg.timestamp}</span>
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex gap-3 items-center text-xs text-[var(--text-muted)]">
                  <Bot className="w-4 h-4 text-[var(--color-primary)] animate-spin" strokeWidth={1.75} />
                  <span>Searching multi-store price database...</span>
                </div>
              )}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="pt-2 border-t border-[var(--border-subtle)]"
            >
              <div className="bh-search-box relative flex items-center p-1.5 gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask about products, compare, or get recommendations..."
                  className="w-full min-h-[44px] pl-3 pr-24 bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none"
                />

                <div className="absolute right-1.5 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={simulateVoiceInput}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                      isRecording
                        ? 'animate-pulse text-[var(--color-error)] bg-[var(--color-error-soft)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--color-primary)]'
                    }`}
                    title="Voice Input"
                    aria-label="Voice Input"
                  >
                    <Mic className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || loading}
                    className="btn-primary px-3.5"
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </form>

            {/* Popular Queries */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar text-xs pb-1">
              <span className="text-[var(--text-muted)] font-bold uppercase tracking-wider shrink-0">Popular:</span>
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => handleSendMessage(`Tell me about ${term}`)}
                  className="min-h-[36px] px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--color-primary)] text-[var(--text-secondary)] hover:text-[var(--color-primary)] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* 4 AI Capabilities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'AI Recommendations', desc: 'Products tailored for you', icon: Sparkles },
              { title: 'Real-time Comparison', desc: 'Across multiple stores', icon: Scale },
              { title: 'Price Tracking', desc: 'Get notified on price drops', icon: TrendingDown },
              { title: 'Honest Reviews', desc: 'Make better decisions', icon: ShieldCheck },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="shopiq-card p-5 space-y-1.5">
                  <Icon className="w-5 h-5 text-[var(--color-primary)] mb-1" strokeWidth={1.75} />
                  <h4 className="font-bold text-sm text-[var(--text-primary)]">{feature.title}</h4>
                  <p className="text-xs text-[var(--text-muted)]">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TrendingNowStrip
        query="laptop"
        eyebrow="TOP AI PICKS"
        title="Trending Laptops & Gadgets"
        actionHref="/category/laptops"
      />
    </SiteLayout>
  );
}
