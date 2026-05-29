'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api, { Recipient, Quote, Wallet } from '@/lib/api';

export type Step = 'recipient' | 'amount' | 'confirm' | 'success';

/* Auto-pick best source wallet for a given recipient currency */
export function pickSourceWallet(recipientCurrency: string, wallets: Wallet[]): Wallet | null {
  if (recipientCurrency === 'GBP') {
    const funded = wallets.find(w => w.currency !== 'GBP' && Number(w.balance) > 0);
    return funded ?? wallets.find(w => w.currency !== 'GBP') ?? null;
  }
  return wallets.find(w => w.currency === 'GBP') ?? null;
}

/* Format exchange rate legibly regardless of direction */
export function formatRate(from: string, rate: number, to: string): string {
  if (rate < 0.01) {
    return `${Math.round(1 / rate).toLocaleString()} ${from} = 1 ${to}`;
  }
  return `1 ${from} = ${Number(rate.toFixed(4)).toLocaleString()} ${to}`;
}

export interface NewRecipientData {
  firstName: string;
  lastName: string;
  bankName: string;
  accountNumber: string;
  country: string;
  currency: string;
}

export function useSend() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [step, setStep]                           = useState<Step>('recipient');
  const [recipients, setRecipients]               = useState<Recipient[]>([]);
  const [selectedRecipient, setSelectedRecipient] = useState<Recipient | null>(null);
  const [wallets, setWallets]                     = useState<Wallet[]>([]);
  const [sourceWallet, setSourceWallet]           = useState<Wallet | null>(null);
  const [amount, setAmount]                       = useState('');
  const [quote, setQuote]                         = useState<Quote | null>(null);
  const [quoteLoading, setQuoteLoading]           = useState(false);
  const [sending, setSending]                     = useState(false);
  const [txRef, setTxRef]                         = useState('');
  const [showAddRecipient, setShowAddRecipient]   = useState(false);
  const [newRecipient, setNewRecipient]           = useState<NewRecipientData>({
    firstName: '', lastName: '', bankName: '', accountNumber: '', country: 'NG', currency: 'NGN',
  });

  useEffect(() => {
    if (!authLoading && !user) router.replace('/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    api.get('/recipients').then((r) => setRecipients(r.data));
    api.get('/wallets').then((r) => setWallets(r.data));
  }, [user]);

  function selectRecipient(r: Recipient) {
    setSelectedRecipient(r);
    const wallet = pickSourceWallet(r.currency, wallets);
    setSourceWallet(wallet);
    setAmount('');
    setQuote(null);
    setStep('amount');
  }

  async function fetchQuote(val: string) {
    if (!selectedRecipient || !sourceWallet || !val || isNaN(Number(val))) return;
    setQuoteLoading(true);
    try {
      const { data } = await api.get('/rates/quote', {
        params: { from: sourceWallet.currency, to: selectedRecipient.currency, amount: val },
      });
      setQuote(data);
    } catch {
      setQuote(null);
    } finally {
      setQuoteLoading(false);
    }
  }

  async function handleSend() {
    if (!selectedRecipient || !quote || !sourceWallet) return;
    setSending(true);
    try {
      const { data } = await api.post('/transactions', {
        recipientId: selectedRecipient.id,
        sourceAmount: Number(amount),
        sourceCurrency: sourceWallet.currency,
        stripePaymentIntentId: `pi_demo_${Date.now()}`,
      });
      setTxRef(data.payoutReference);
      setStep('success');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      alert(msg || 'Transfer failed. Check your balance.');
    } finally {
      setSending(false);
    }
  }

  async function addRecipient(data: NewRecipientData) {
    const { data: created } = await api.post('/recipients', data);
    setRecipients((prev) => [...prev, created]);
    setShowAddRecipient(false);
    setNewRecipient({ firstName: '', lastName: '', bankName: '', accountNumber: '', country: 'NG', currency: 'NGN' });
  }

  function resetSend() {
    setStep('recipient');
    setAmount('');
    setQuote(null);
    setSelectedRecipient(null);
    setSourceWallet(null);
  }

  return {
    user,
    authLoading,
    step,
    setStep,
    recipients,
    setRecipients,
    selectedRecipient,
    setSelectedRecipient,
    wallets,
    sourceWallet,
    setSourceWallet,
    amount,
    setAmount,
    quote,
    setQuote,
    quoteLoading,
    sending,
    txRef,
    showAddRecipient,
    setShowAddRecipient,
    newRecipient,
    setNewRecipient,
    selectRecipient,
    fetchQuote,
    handleSend,
    addRecipient,
    resetSend,
    router,
  };
}
