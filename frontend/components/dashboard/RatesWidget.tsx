import Link from 'next/link';
import { TrendingUp } from 'lucide-react';

const RATES = [
  { from: 'GBP', to: 'NGN', rate: '1,980', flag: '🇳🇬', trend: '+0.3%' },
  { from: 'GBP', to: 'GHS', rate: '18.50', flag: '🇬🇭', trend: '+0.1%' },
  { from: 'GBP', to: 'KES', rate: '168.00', flag: '🇰🇪', trend: '-0.2%' },
];

export default function RatesWidget() {
  return (
    <div className="bg-white border border-[#E8EBF0] rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-[#F0F2F5] flex items-center gap-2">
        <TrendingUp size={15} className="text-[#0067F5]" />
        <h2 className="text-sm font-semibold text-[#0D1B3E]">Live rates</h2>
        <span className="ml-auto text-xs text-[#8A94A6]">per 1 GBP</span>
      </div>
      <div className="divide-y divide-[#F0F2F5]">
        {RATES.map((r) => (
          <div key={r.to} className="flex items-center justify-between px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="text-lg">{r.flag}</span>
              <div>
                <p className="text-sm font-medium text-[#0D1B3E]">{r.to}</p>
                <p className="text-xs text-[#8A94A6]">{r.from} → {r.to}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-[#0D1B3E]">{r.rate}</p>
              <p className={`text-xs font-medium ${r.trend.startsWith('+') ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                {r.trend}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="px-5 py-3 border-t border-[#F0F2F5]">
        <Link href="/send">
          <button className="w-full text-sm font-semibold text-[#0067F5] hover:underline">
            Send at these rates →
          </button>
        </Link>
      </div>
    </div>
  );
}
