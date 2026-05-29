'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { SupportedCurrency, CURRENCY_CONFIG } from '@/hooks/useTopUp';

interface Props {
  currency: SupportedCurrency;
}

export default function FlutterwaveForm({ currency }: Props) {
  const cfg = CURRENCY_CONFIG[currency];
  const [amount, setAmount] = useState('');

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-[#0D1421] mb-3">Quick amounts</p>
        <div className="grid grid-cols-4 gap-2">
          {cfg.quickAmounts.map((a) => (
            <button key={a} type="button" onClick={() => setAmount(String(a))}
              className={['py-2.5 rounded-xl text-sm font-semibold border transition-all',
                amount === String(a)
                  ? 'bg-[#0067F5] text-white border-[#0067F5]'
                  : 'bg-white text-[#0D1421] border-[#E8EBF0] hover:border-[#0067F5]',
              ].join(' ')}
            >
              {cfg.symbol}{a.toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0D1421] mb-1.5">Or enter custom amount</label>
        <div className="flex items-center border border-[#E8EBF0] bg-[#F7F8FA] rounded-xl px-4 focus-within:border-[#0067F5] focus-within:bg-white transition-colors">
          <span className="text-xl font-semibold text-[#0067F5] mr-2 shrink-0">{cfg.symbol}</span>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
            className="flex-1 bg-transparent py-3 text-2xl font-semibold text-[#0D1421] focus:outline-none"
            placeholder="0"
          />
        </div>
      </div>

      <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🦋</span>
          <p className="font-semibold text-[#92400E] text-sm">Flutterwave integration coming soon</p>
        </div>
        <p className="text-xs text-[#92400E] leading-relaxed">
          {currency} top-ups are processed via Flutterwave — supporting bank transfers, mobile money, and card payments across Africa.
          This integration is in progress. In the meantime, contact support to manually fund your {currency} wallet.
        </p>
        <div className="grid grid-cols-2 gap-2 text-xs text-[#92400E]">
          {['🏦 Bank transfer', '📱 Mobile money', '💳 Card payment', '🔄 USSD'].map((m) => (
            <div key={m} className="flex items-center gap-1.5">
              <span>{m}</span>
            </div>
          ))}
        </div>
      </div>

      <Button fullWidth size="lg" disabled>
        Pay with Flutterwave (coming soon)
      </Button>

      <p className="text-center text-xs text-gray-400">
        Need your {currency} wallet funded now? Email{' '}
        <a href="mailto:support@crosspay.io" className="text-[#0067F5] underline">support@crosspay.io</a>
      </p>
    </div>
  );
}
