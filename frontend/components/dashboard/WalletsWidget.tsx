import { Wallet } from '@/lib/api';
import { CURRENCY_FLAGS, CURRENCY_SYMBOLS } from '@/lib/constants';

interface Props {
  wallets: Wallet[];
  balanceHidden: boolean;
}

export default function WalletsWidget({ wallets, balanceHidden }: Props) {
  return (
    <div className="bg-white border border-[#E8EBF0] rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-[#F0F2F5]">
        <h2 className="text-sm font-semibold text-[#0D1B3E]">My wallets</h2>
      </div>
      <div className="divide-y divide-[#F0F2F5]">
        {wallets.map((w) => (
          <div key={w.id} className="flex items-center justify-between px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="text-lg">{CURRENCY_FLAGS[w.currency] ?? '💱'}</span>
              <p className="text-sm font-medium text-[#0D1B3E]">{w.currency}</p>
            </div>
            <p className="text-sm font-semibold text-[#0D1B3E]">
              {balanceHidden ? '••••' : `${CURRENCY_SYMBOLS[w.currency] ?? ''}${Number(w.balance).toFixed(2)}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
