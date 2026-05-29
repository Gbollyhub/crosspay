'use client';

import Link from 'next/link';
import { Send, ArrowDownLeft, ArrowUpRight, Eye, EyeOff } from 'lucide-react';

interface Props {
  balance: number;
  loading: boolean;
  balanceHidden: boolean;
  onToggleHidden: () => void;
}

export default function BalanceCard({ balance, loading, balanceHidden, onToggleHidden }: Props) {
  return (
    <div className="relative bg-gradient-to-br from-[#0D1B3E] via-[#1B2D6B] to-[#0055D4] rounded-3xl p-7 text-white overflow-hidden">
      <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/5 blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-32 h-32 rounded-full bg-[#0067F5]/20 blur-2xl pointer-events-none" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-1">
          <p className="text-white/60 text-sm font-medium">GBP Balance</p>
          <button onClick={onToggleHidden} className="text-white/40 hover:text-white transition-colors">
            {balanceHidden ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
        </div>
        <p className="text-5xl font-semibold tracking-tight mt-1">
          {loading ? '—' : balanceHidden ? '••••••' : `£${balance.toFixed(2)}`}
        </p>
        <div className="flex items-center gap-3 mt-6">
          <Link href="/send">
            <button className="flex items-center gap-2 bg-white text-[#0067F5] font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-white/90 transition-colors">
              <Send size={13} /> Send
            </button>
          </Link>
          <Link href="/top-up">
            <button className="flex items-center gap-2 bg-white/15 text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-white/25 transition-colors">
              <ArrowDownLeft size={13} /> Top up
            </button>
          </Link>
          <Link href="/transactions">
            <button className="flex items-center gap-2 bg-white/15 text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-white/25 transition-colors">
              <ArrowUpRight size={13} /> Activity
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
