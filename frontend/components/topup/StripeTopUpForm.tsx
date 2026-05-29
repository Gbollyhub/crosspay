'use client';

import { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import Button from '@/components/ui/Button';
import api from '@/lib/api';
import { SupportedCurrency, CURRENCY_CONFIG } from '@/hooks/useTopUp';
import { Lock } from 'lucide-react';

interface Props {
  currency: SupportedCurrency;
  onSuccess: (amount: string) => void;
}

export default function StripeTopUpForm({ currency, onSuccess }: Props) {
  const stripe = useStripe();
  const elements = useElements();
  const cfg = CURRENCY_CONFIG[currency];

  const [amount, setAmount]             = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [paymentIntentId, setPaymentIntentId] = useState('');
  const [step, setStep]                 = useState<'amount' | 'payment'>('amount');
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState('');
  const [cardReady, setCardReady]       = useState(false);

  async function handleAmountSubmit(e: React.FormEvent) {
    e.preventDefault();
    const val = Number(amount);
    if (!val || val < cfg.min) { setError(`Minimum is ${cfg.symbol}${cfg.min}`); return; }
    if (val > cfg.max) { setError(`Maximum is ${cfg.symbol}${cfg.max.toLocaleString()}`); return; }
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/stripe/create-payment-intent', {
        amount: val,
        currency: currency.toLowerCase(),
      });
      setClientSecret(data.clientSecret);
      setPaymentIntentId(data.paymentIntentId);
      setStep('payment');
    } catch {
      setError('Could not initialise payment. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handlePayment(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements || !clientSecret) return;
    setError('');
    setLoading(true);
    const card = elements.getElement(CardElement);
    if (!card) return;
    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card },
    });
    if (stripeError) { setError(stripeError.message ?? 'Payment failed'); setLoading(false); return; }
    if (paymentIntent?.status === 'succeeded') {
      await api.post('/wallets/top-up', { amount: Number(amount), currency, stripePaymentIntentId: paymentIntentId });
      onSuccess(amount);
    }
    setLoading(false);
  }

  const cardElementOptions = {
    style: {
      base: { fontSize: '15px', color: '#0D1421', fontFamily: 'system-ui, sans-serif', '::placeholder': { color: '#9CA3AF' } },
      invalid: { color: '#DC2626' },
    },
  };

  return (
    <>
      {step === 'amount' && (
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
          <form onSubmit={handleAmountSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#0D1421] mb-1.5">Or enter custom amount</label>
              <div className="flex items-center border border-[#E8EBF0] bg-[#F7F8FA] rounded-xl px-4 focus-within:border-[#0067F5] focus-within:bg-white transition-colors">
                <span className="text-xl font-semibold text-[#0067F5] mr-2 shrink-0">{cfg.symbol}</span>
                <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
                  className="flex-1 bg-transparent py-3 text-2xl font-semibold text-[#0D1421] focus:outline-none"
                  placeholder="0" min={cfg.min} max={cfg.max}
                />
              </div>
            </div>
            {error && <p className="text-[#DC2626] text-sm">{error}</p>}
            <Button type="submit" fullWidth size="lg" disabled={loading || !amount}>
              {loading ? 'Setting up payment…' : `Continue with ${cfg.symbol}${amount || '0'}`}
            </Button>
          </form>
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
            <Lock size={12} /> Payments secured by Stripe
          </div>
        </div>
      )}

      {step === 'payment' && (
        <div className="space-y-6">
          <div>
            <button onClick={() => setStep('amount')} className="text-sm text-gray-400 hover:text-gray-600 mb-3">← Back</button>
            <h2 className="text-xl font-semibold text-[#0D1421]">Enter card details</h2>
            <p className="text-gray-500 text-sm mt-1">
              Adding <span className="font-semibold text-[#0D1421]">{cfg.symbol}{amount}</span> to your {currency} wallet
            </p>
          </div>
          <div className="bg-[#EEF1F8] border border-[#A7F3D0] rounded-xl px-4 py-3">
            <p className="text-xs font-semibold text-[#0067F5] mb-1">Test mode — use these details</p>
            <p className="text-xs text-[#0055D4] font-mono">4242 4242 4242 4242 · 12/34 · 123</p>
          </div>
          <form onSubmit={handlePayment} className="space-y-4">
            <div className="bg-white border border-[#E8EBF0] rounded-xl px-4 py-4">
              <CardElement options={cardElementOptions} onChange={(e) => setCardReady(e.complete)} />
            </div>
            {error && <p className="text-[#DC2626] text-sm">{error}</p>}
            <Button type="submit" fullWidth size="lg" disabled={loading || !stripe || !cardReady}>
              {loading ? 'Processing…' : `Pay ${cfg.symbol}${amount}`}
            </Button>
          </form>
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
            <Lock size={12} /> 256-bit SSL encryption · Powered by Stripe
          </div>
        </div>
      )}
    </>
  );
}
