'use client';

import { useState } from 'react';
import Link from 'next/link';

const RATES: Record<string, { rate: number; flag: string; symbol: string; fee: number; country: string; banks: string[]; image: string }> = {
  NGN: { rate: 1980,  flag: '🇳🇬', symbol: '₦',   fee: 0.015, country: 'Nigeria', image: '/lagos.jpg',  banks: ['GTBank','Zenith','Access','UBA','Fidelity'] },
  GHS: { rate: 18.50, flag: '🇬🇭', symbol: '₵',   fee: 0.015, country: 'Ghana',   image: '/ghana.jpg',  banks: ['GCB','Ecobank','Stanbic','Cal Bank'] },
  KES: { rate: 168,   flag: '🇰🇪', symbol: 'KSh', fee: 0.018, country: 'Kenya',   image: '/kenya.jpg',  banks: ['KCB','Equity','M-Pesa','Cooperative'] },
};

const CURRENCY_SYMBOLS: Record<string, string> = {
  GBP: '£', NGN: '₦', GHS: '₵', KES: 'KSh',
};

export default function RateCalculator() {
  const [amount, setAmount] = useState('100');
  const [africanCurrency, setAfricanCurrency] = useState('NGN');
  const [direction, setDirection] = useState<'uk-to-africa' | 'africa-to-uk'>('uk-to-africa');

  const r = RATES[africanCurrency];
  const num = parseFloat(amount) || 0;

  const fromCurrency = direction === 'uk-to-africa' ? 'GBP' : africanCurrency;
  const toCurrency   = direction === 'uk-to-africa' ? africanCurrency : 'GBP';
  const fromSymbol   = CURRENCY_SYMBOLS[fromCurrency];
  const toSymbol     = CURRENCY_SYMBOLS[toCurrency];

  let fee: number, toAmount: string, rateLabel: string;
  if (direction === 'uk-to-africa') {
    fee = num * r.fee;
    toAmount = ((num - fee) * r.rate).toLocaleString('en-GB', { maximumFractionDigits: 0 });
    rateLabel = `1 GBP = ${r.rate.toLocaleString()} ${africanCurrency}`;
  } else {
    fee = num * r.fee;
    const gbpReceived = (num - fee) / r.rate;
    toAmount = gbpReceived.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    rateLabel = `${r.rate.toLocaleString()} ${africanCurrency} = 1 GBP`;
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] p-6 w-full max-w-md">
      <div className="flex gap-1 bg-[#F7F9FF] rounded-xl p-1 mb-5">
        <button
          onClick={() => { setDirection('uk-to-africa'); setAmount('100'); }}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
            direction === 'uk-to-africa'
              ? 'bg-white text-[#0067F5] shadow-sm'
              : 'text-[#8A94A6] hover:text-[#0D1B3E]'
          }`}
        >
          🇬🇧 UK → Africa
        </button>
        <button
          onClick={() => { setDirection('africa-to-uk'); setAmount('50000'); }}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
            direction === 'africa-to-uk'
              ? 'bg-white text-[#0067F5] shadow-sm'
              : 'text-[#8A94A6] hover:text-[#0D1B3E]'
          }`}
        >
          Africa → 🇬🇧 UK
        </button>
      </div>

      <div className="space-y-3">
        <div className="bg-[#F7F9FF] rounded-2xl px-5 py-4 border border-[#E2E8F0]">
          <p className="text-xs text-[#8A94A6] mb-1">You send</p>
          <div className="flex items-center gap-3">
            {direction === 'uk-to-africa' ? (
              <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-1.5 border border-[#E2E8F0] shrink-0">
                <span className="text-base">🇬🇧</span>
                <span className="text-sm font-semibold text-[#0D1B3E]">GBP</span>
              </div>
            ) : (
              <select
                value={africanCurrency}
                onChange={(e) => setAfricanCurrency(e.target.value)}
                className="bg-white rounded-xl px-3 py-1.5 border border-[#E2E8F0] text-sm font-semibold text-[#0D1B3E] focus:outline-none cursor-pointer shrink-0"
              >
                {Object.entries(RATES).map(([code, v]) => (
                  <option key={code} value={code}>{v.flag} {code}</option>
                ))}
              </select>
            )}
            <div className="flex items-center gap-1 flex-1 justify-end">
              <span className="text-lg font-semibold text-[#8A94A6]">{fromSymbol}</span>
              <input
                type="number" value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="min-w-0 w-32 text-right text-xl font-semibold text-[#0D1B3E] bg-transparent focus:outline-none"
                min="1"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-2 py-1">
          <div className="flex-1 h-px bg-[#E2E8F0]" />
          <div className="mx-3 flex items-center gap-2 bg-[#EEF4FF] rounded-full px-3 py-1">
            <span className="text-xs text-[#0067F5] font-semibold">{rateLabel}</span>
            <span className="text-xs text-green-500 font-semibold">⚡ &lt; 1 min</span>
          </div>
          <div className="flex-1 h-px bg-[#E2E8F0]" />
        </div>

        <div className="bg-[#F7F9FF] rounded-2xl px-5 py-4 border border-[#E2E8F0]">
          <p className="text-xs text-[#8A94A6] mb-1">Recipient gets</p>
          <div className="flex items-center gap-3">
            {direction === 'uk-to-africa' ? (
              <select
                value={africanCurrency}
                onChange={(e) => setAfricanCurrency(e.target.value)}
                className="bg-white rounded-xl px-3 py-1.5 border border-[#E2E8F0] text-sm font-semibold text-[#0D1B3E] focus:outline-none cursor-pointer shrink-0"
              >
                {Object.entries(RATES).map(([code, v]) => (
                  <option key={code} value={code}>{v.flag} {code}</option>
                ))}
              </select>
            ) : (
              <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-1.5 border border-[#E2E8F0] shrink-0">
                <span className="text-base">🇬🇧</span>
                <span className="text-sm font-semibold text-[#0D1B3E]">GBP</span>
              </div>
            )}
            <span className="min-w-0 flex-1 text-right text-xl font-semibold text-[#0067F5] truncate">
              {toSymbol}{toAmount}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { label: 'Transfer fee', value: `${fromSymbol}${fee.toFixed(direction === 'uk-to-africa' ? 2 : 0)}` },
            { label: 'Rate',         value: `${(r.fee * 100).toFixed(1)}%` },
            { label: 'You save',     value: '~60%' },
          ].map((item) => (
            <div key={item.label} className="bg-[#F7F9FF] rounded-xl py-2">
              <p className="text-xs text-[#8A94A6]">{item.label}</p>
              <p className="text-sm font-semibold text-[#0D1B3E]">{item.value}</p>
            </div>
          ))}
        </div>

        <Link href="/register">
          <button className="w-full bg-[#0067F5] text-white font-semibold py-4 rounded-2xl hover:bg-[#0055D4] transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95 text-base">
            Send money now →
          </button>
        </Link>
      </div>

      <p className="text-center text-xs text-[#8A94A6] mt-3">
        🔒 Bank-grade security · No hidden fees · Free to sign up
      </p>
    </div>
  );
}
