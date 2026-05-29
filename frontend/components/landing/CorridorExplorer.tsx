'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const RATES: Record<string, { rate: number; flag: string; symbol: string; fee: number; country: string; banks: string[]; image: string }> = {
  NGN: { rate: 1980,  flag: '🇳🇬', symbol: '₦',   fee: 0.015, country: 'Nigeria', image: '/lagos.jpg',  banks: ['GTBank','Zenith','Access','UBA','Fidelity'] },
  GHS: { rate: 18.50, flag: '🇬🇭', symbol: '₵',   fee: 0.015, country: 'Ghana',   image: '/ghana.jpg',  banks: ['GCB','Ecobank','Stanbic','Cal Bank'] },
  KES: { rate: 168,   flag: '🇰🇪', symbol: 'KSh', fee: 0.018, country: 'Kenya',   image: '/kenya.jpg',  banks: ['KCB','Equity','M-Pesa','Cooperative'] },
};

export default function CorridorExplorer() {
  const [activeCorridor, setActiveCorridor] = useState('NGN');

  return (
    <section id="corridors" className="py-16 sm:py-28 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="lg:w-5/12 space-y-6">
            <p className="text-[#0067F5] text-sm font-bold uppercase tracking-widest">Our corridors</p>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#0D1B3E] leading-tight">
              How would you<br />like to send?
            </h2>
            <p className="text-[#8A94A6] text-lg leading-relaxed">
              All your cross-border transfer needs in one app.
              Choose your corridor and send to any bank account.
            </p>
            <div className="flex gap-3">
              {Object.entries(RATES).map(([code, r]) => (
                <button
                  key={code}
                  onClick={() => setActiveCorridor(code)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeCorridor === code
                      ? 'bg-[#0067F5] text-white shadow-lg shadow-blue-200'
                      : 'bg-[#F7F9FF] text-[#8A94A6] border border-[#E2E8F0] hover:border-[#0067F5]'
                  }`}
                >
                  <span>{r.flag}</span> {code}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:w-7/12">
            {Object.entries(RATES).map(([code, r]) => (
              activeCorridor === code && (
                <div key={code} className="animate-scale-in bg-[#F7F9FF] rounded-3xl overflow-hidden border border-[#E2E8F0]">
                  <div className="relative w-full h-44">
                    <Image src={r.image} alt={r.country} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <span className="text-3xl">{r.flag}</span>
                      <div>
                        <p className="text-white font-black text-xl leading-none">{r.country}</p>
                        <p className="text-white/70 text-sm">GBP → {code}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <p className="text-sm text-[#8A94A6] font-medium">Today&apos;s rate</p>
                      <div className="text-right">
                        <p className="text-2xl font-black text-[#0067F5]">{r.rate.toLocaleString()} {code}</p>
                        <p className="text-[#8A94A6] text-xs">per 1 GBP</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {[
                        { label: 'Rate', value: `1 GBP = ${r.rate.toLocaleString()} ${code}` },
                        { label: 'Fee', value: `${(r.fee * 100).toFixed(1)}%` },
                        { label: 'Delivery', value: '< 1 min' },
                      ].map((item) => (
                        <div key={item.label} className="bg-white rounded-2xl p-4 text-center border border-[#E2E8F0]">
                          <p className="text-xs text-[#8A94A6] mb-1">{item.label}</p>
                          <p className="text-sm font-bold text-[#0D1B3E]">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mb-6">
                      <p className="text-sm font-semibold text-[#0D1B3E] mb-3">Supported banks</p>
                      <div className="flex flex-wrap gap-2">
                        {r.banks.map((b) => (
                          <span key={b} className="bg-white border border-[#E2E8F0] rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0D1B3E]">
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link href="/register">
                      <button className="w-full bg-[#0067F5] text-white font-bold py-3.5 rounded-2xl hover:bg-[#0055D4] transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95">
                        Send to {r.country} now →
                      </button>
                    </Link>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
