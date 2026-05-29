'use client';

import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { useDashboard } from '@/hooks/useDashboard';
import BalanceCard from '@/components/dashboard/BalanceCard';
import StatCards from '@/components/dashboard/StatCards';
import SendAgain from '@/components/dashboard/SendAgain';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import RatesWidget from '@/components/dashboard/RatesWidget';
import WalletsWidget from '@/components/dashboard/WalletsWidget';
import QuickLinks from '@/components/dashboard/QuickLinks';
import { Send } from 'lucide-react';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}

export default function DashboardPage() {
  const {
    user,
    authLoading,
    wallets,
    activity,
    recentRecipients,
    loading,
    balanceHidden,
    setBalanceHidden,
    balance,
    allTransfers,
    monthlySent,
    lastTopUp,
  } = useDashboard();

  if (authLoading || !user) return null;

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* Greeting */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#0D1B3E]">
              Good {getGreeting()}, {user.firstName} 👋
            </h1>
            <p className="text-[#8A94A6] text-sm mt-0.5">Here&apos;s your CrossPay overview</p>
          </div>
          <Link href="/send">
            <button className="hidden sm:flex items-center gap-2 bg-[#0067F5] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#0055D4] transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95">
              <Send size={14} /> Send money
            </button>
          </Link>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Left column (2/3) */}
          <div className="lg:col-span-2 space-y-6">
            <BalanceCard
              balance={balance}
              loading={loading}
              balanceHidden={balanceHidden}
              onToggleHidden={() => setBalanceHidden(h => !h)}
            />
            <StatCards
              loading={loading}
              balanceHidden={balanceHidden}
              monthlySent={monthlySent}
              transferCount={allTransfers.length}
              lastTopUp={lastTopUp}
            />
            {recentRecipients.length > 0 && <SendAgain recipients={recentRecipients} />}
            <ActivityFeed
              activity={activity}
              loading={loading}
              balanceHidden={balanceHidden}
            />
          </div>

          {/* Right column (1/3) */}
          <div className="space-y-5">
            <RatesWidget />
            {wallets.length > 0 && <WalletsWidget wallets={wallets} balanceHidden={balanceHidden} />}
            <QuickLinks />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
