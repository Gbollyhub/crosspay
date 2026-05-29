'use client';

import { useState } from 'react';
import Link from 'next/link';
import PublicNav from '@/components/PublicNav';

const CATEGORIES = [
  {
    icon: '🚀',
    color: 'bg-blue-50 border-blue-100',
    iconBg: 'bg-[#EEF4FF]',
    title: 'Getting Started',
    desc: 'Create your account, verify your identity, and send your first transfer.',
    count: 8,
  },
  {
    icon: '💸',
    color: 'bg-green-50 border-green-100',
    iconBg: 'bg-green-100',
    title: 'Sending Money',
    desc: 'How transfers work, delivery times, supported banks, and recipient details.',
    count: 12,
  },
  {
    icon: '💳',
    color: 'bg-purple-50 border-purple-100',
    iconBg: 'bg-purple-100',
    title: 'Topping Up',
    desc: 'Adding funds to your CrossPay wallet using your debit or credit card.',
    count: 6,
  },
  {
    icon: '📊',
    color: 'bg-yellow-50 border-yellow-100',
    iconBg: 'bg-yellow-100',
    title: 'Fees & Rates',
    desc: 'Our fee structure, how exchange rates work, and how we compare to banks.',
    count: 7,
  },
  {
    icon: '🔒',
    color: 'bg-red-50 border-red-100',
    iconBg: 'bg-red-100',
    title: 'Account & Security',
    desc: 'Passwords, two-factor authentication, account limits, and keeping safe.',
    count: 10,
  },
  {
    icon: '📋',
    color: 'bg-indigo-50 border-indigo-100',
    iconBg: 'bg-indigo-100',
    title: 'Compliance & ID',
    desc: 'Why we ask for ID, what documents we accept, and how verification works.',
    count: 5,
  },
];

const FAQS = [
  {
    q: 'How long does a transfer take?',
    a: 'Most transfers arrive in under 1 minute. In rare cases (overnight bank processing windows) it can take up to a few hours. You will always be notified when your transfer is delivered.',
  },
  {
    q: 'What are CrossPay\'s fees?',
    a: 'We charge a flat 1.5% fee on transfers to Nigeria and Ghana, and 1.8% to Kenya. There are no hidden charges — you always see the exact fee and recipient amount before you confirm. We\'re typically 50-60% cheaper than high-street banks.',
  },
  {
    q: 'Which countries can I send to?',
    a: 'Currently we support transfers from the UK (GBP) to Nigeria (NGN), Ghana (GHS), and Kenya (KES). We\'re actively working on adding more corridors — follow us for updates.',
  },
  {
    q: 'How do I add money to my CrossPay wallet?',
    a: 'Go to the Top Up section in your dashboard and enter the amount you want to add. We\'ll charge your saved debit card via our secure Stripe integration. Funds appear in your wallet within seconds.',
  },
  {
    q: 'Is my money safe?',
    a: 'Yes. We use bank-grade 256-bit encryption and all card payments are processed through Stripe, a PCI DSS Level 1 certified provider. CrossPay is a demo portfolio project — funds are simulated using sandbox environments.',
  },
  {
    q: 'What happens if my transfer fails?',
    a: 'Failed transfers are automatically refunded to your CrossPay wallet within minutes. You will receive a notification with the reason. Common causes include incorrect account numbers or bank downtime.',
  },
  {
    q: 'Can I cancel a transfer once it\'s sent?',
    a: 'Transfers are processed immediately and cannot be cancelled once confirmed. Please double-check the recipient details before confirming. If funds are sent to the wrong account, contact us immediately at support@crosspay.io.',
  },
  {
    q: 'How do I verify my identity?',
    a: 'For amounts under £500/month, no ID is required. For higher volumes, we may ask for a photo ID (passport or driving licence) and a selfie. This is a regulatory requirement and usually takes under 5 minutes.',
  },
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [query, setQuery] = useState('');

  const filtered = FAQS.filter(
    (f) => !query || f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-white font-[var(--font-exo2)]">
      <PublicNav />

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="bg-[#0D1B3E] pt-20 pb-24 px-4 sm:px-6 relative">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#0067F5]/20 blur-3xl translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#0067F5]/10 blur-3xl -translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10 space-y-7">
          <h1 className="text-4xl sm:text-6xl font-semibold text-white leading-tight tracking-tight">
            How can we help?
          </h1>
          <p className="text-white/60 text-lg">
            Browse our help articles, search for answers, or reach our team directly.
          </p>
          <div className="relative max-w-xl mx-auto">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help articles..."
              className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-2xl pl-12 pr-5 py-4 text-sm focus:outline-none focus:border-[#0067F5] focus:bg-white/15 transition-all"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {['Transfer times', 'Fees', 'Account limits', 'Refunds', 'Verification'].map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag.toLowerCase())}
                className="bg-white/10 border border-white/20 text-white/70 text-xs font-medium px-4 py-1.5 rounded-full hover:bg-white/20 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#0067F5] text-sm font-semibold uppercase tracking-widest mb-3">Browse by topic</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#0D1B3E]">Help categories</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className={`rounded-3xl p-7 border cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all duration-200 ${cat.color}`}
              >
                <div className={`w-14 h-14 ${cat.iconBg} rounded-2xl flex items-center justify-center text-3xl mb-5`}>
                  {cat.icon}
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-[#0D1B3E] text-lg mb-2">{cat.title}</h3>
                    <p className="text-[#8A94A6] text-sm leading-relaxed">{cat.desc}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-[#0067F5] font-semibold">
                  <span>{cat.count} articles</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────── */}
      <section id="faq" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#F7F9FF]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#0067F5] text-sm font-semibold uppercase tracking-widest mb-3">Frequently asked</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#0D1B3E]">Popular questions</h2>
          </div>

          {query && filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-[#0D1B3E] font-semibold text-lg">No results for &ldquo;{query}&rdquo;</p>
              <p className="text-[#8A94A6] text-sm mt-2">Try a different search term or browse categories above.</p>
              <button onClick={() => setQuery('')} className="mt-4 text-sm text-[#0067F5] font-semibold hover:underline">
                Clear search
              </button>
            </div>
          )}

          <div className="space-y-3">
            {filtered.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                >
                  <span className="font-semibold text-[#0D1B3E]">{faq.q}</span>
                  <span className={`text-xl text-[#0067F5] transition-transform duration-200 shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <div className="h-px bg-[#E2E8F0] mb-4" />
                    <p className="text-[#8A94A6] leading-relaxed text-sm">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ───────────────────────────────────── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#0067F5] text-sm font-semibold uppercase tracking-widest mb-3">Still need help?</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#0D1B3E]">Talk to our team</h2>
            <p className="text-[#8A94A6] text-lg mt-4 max-w-xl mx-auto">
              We typically respond within a few hours. For urgent issues, use Live Chat.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: '💬',
                bg: 'bg-[#EEF4FF]',
                title: 'Live Chat',
                desc: 'Chat with a real person right now. Available Mon–Fri, 9am–6pm GMT.',
                cta: 'Start chat',
                href: '/coming-soon',
              },
              {
                icon: '📧',
                bg: 'bg-green-50',
                title: 'Email support',
                desc: 'Send us a message at support@crosspay.io. We reply within 24 hours.',
                cta: 'Send email',
                href: 'mailto:support@crosspay.io',
              },
              {
                icon: '📱',
                bg: 'bg-yellow-50',
                title: 'WhatsApp',
                desc: 'Message us on WhatsApp for quick answers to simple questions.',
                cta: 'Message us',
                href: '/coming-soon',
              },
            ].map((c) => (
              <div key={c.title} className="rounded-3xl p-7 border border-[#E2E8F0] text-center hover:border-[#0067F5] hover:shadow-md transition-all">
                <div className={`w-14 h-14 ${c.bg} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5`}>
                  {c.icon}
                </div>
                <h3 className="font-semibold text-[#0D1B3E] text-lg mb-2">{c.title}</h3>
                <p className="text-[#8A94A6] text-sm leading-relaxed mb-5">{c.desc}</p>
                <Link href={c.href}>
                  <button className="w-full border border-[#0067F5] text-[#0067F5] font-semibold py-3 rounded-2xl hover:bg-[#EEF4FF] transition-colors text-sm">
                    {c.cta}
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="py-16 px-6 bg-[#F7F9FF] border-t border-[#E2E8F0]">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D1B3E]">Not yet a CrossPay user?</h2>
          <p className="text-[#8A94A6]">Sign up in under 2 minutes and send your first transfer today.</p>
          <Link href="/register">
            <button className="bg-[#0067F5] text-white font-semibold px-10 py-4 rounded-2xl hover:bg-[#0055D4] transition-all hover:shadow-xl hover:shadow-blue-200 active:scale-95">
              Get started for free ↗
            </button>
          </Link>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────── */}
      <footer className="bg-white border-t border-[#E2E8F0] py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#8A94A6]">© {new Date().getFullYear()} CrossPay. All rights reserved. Demo portfolio project.</p>
          <div className="flex gap-5 text-xs text-[#8A94A6]">
            <Link href="/about" className="hover:text-[#0067F5] transition-colors">About</Link>
            <Link href="/coming-soon" className="hover:text-[#0067F5] transition-colors">Privacy</Link>
            <Link href="/coming-soon" className="hover:text-[#0067F5] transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
