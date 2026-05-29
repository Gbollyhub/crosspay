'use client';

import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import AppLayout from '@/components/AppLayout';
import Button from '@/components/ui/Button';
import { useTopUp, CURRENCY_CONFIG } from '@/hooks/useTopUp';
import CurrencyPicker from '@/components/topup/CurrencyPicker';
import StripeTopUpForm from '@/components/topup/StripeTopUpForm';
import FlutterwaveForm from '@/components/topup/FlutterwaveForm';
import { CheckCircle } from 'lucide-react';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function TopUpPage() {
  const {
    user,
    authLoading,
    selectedCurrency,
    setSelectedCurrency,
    successAmount,
    setSuccessAmount,
    router,
  } = useTopUp();

  if (authLoading || !user) return null;

  const cfg = CURRENCY_CONFIG[selectedCurrency];

  if (successAmount) {
    return (
      <AppLayout>
        <main className="max-w-md mx-auto px-4 sm:px-6 py-8">
          <div className="text-center py-12 space-y-5">
            <div className="w-20 h-20 bg-[#ECFDF5] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle size={40} className="text-[#16A34A]" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-[#0D1421]">Wallet topped up!</h1>
              <p className="text-gray-500 text-sm mt-2">
                <span className="font-semibold text-[#0D1421]">{cfg.symbol}{successAmount}</span> added to your {selectedCurrency} wallet.
              </p>
            </div>
            <div className="flex flex-col gap-3 pt-4">
              <Button fullWidth onClick={() => router.push('/send')}>Send money now</Button>
              <Button fullWidth variant="secondary" onClick={() => router.push('/dashboard')}>Back to dashboard</Button>
            </div>
          </div>
        </main>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <main className="max-w-md mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D1421]">Top up your wallet</h1>
          <p className="text-gray-500 text-sm mt-1">Add funds to send money internationally</p>
        </div>

        <CurrencyPicker selected={selectedCurrency} onChange={setSelectedCurrency} />

        {/* Provider note */}
        <div className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium ${
          cfg.provider === 'stripe'
            ? 'bg-[#EEF4FF] text-[#0067F5]'
            : 'bg-[#FFFBEB] text-[#92400E]'
        }`}>
          <span>{cfg.provider === 'stripe' ? '💳' : '🦋'}</span>
          {cfg.note}
        </div>

        {cfg.provider === 'stripe' ? (
          <Elements stripe={stripePromise}>
            <StripeTopUpForm currency={selectedCurrency} onSuccess={setSuccessAmount} />
          </Elements>
        ) : (
          <FlutterwaveForm currency={selectedCurrency} />
        )}
      </main>
    </AppLayout>
  );
}
