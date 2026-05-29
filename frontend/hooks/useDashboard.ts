'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api, { Wallet, Transaction, Recipient } from '@/lib/api';

export interface TopUp {
  id: string;
  amount: string;
  currency: string;
  stripePaymentIntentId: string;
  createdAt: string;
  type: 'topup';
}

export interface TransferItem extends Transaction {
  type: 'transfer';
}

export type ActivityItem = TopUp | TransferItem;

export function useDashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [wallets, setWallets]                   = useState<Wallet[]>([]);
  const [activity, setActivity]                 = useState<ActivityItem[]>([]);
  const [recentRecipients, setRecentRecipients] = useState<Recipient[]>([]);
  const [loading, setLoading]                   = useState(true);
  const [balanceHidden, setBalanceHidden]       = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.replace('/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      api.get('/wallets'),
      api.get('/transactions?limit=20'),
      api.get('/recipients'),
      api.get('/wallets/top-ups/history'),
    ]).then(([wRes, tRes, rRes, tuRes]) => {
      setWallets(wRes.data);
      const transfers: TransferItem[] = tRes.data.transactions.map(
        (t: Transaction) => ({ ...t, type: 'transfer' as const })
      );
      const topUps: TopUp[] = tuRes.data.map(
        (t: Omit<TopUp, 'type'>) => ({ ...t, type: 'topup' as const })
      );
      const merged = [...transfers, ...topUps]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 6);
      setActivity(merged);
      setRecentRecipients(rRes.data.slice(0, 4));
    }).finally(() => setLoading(false));
  }, [user]);

  const gbpWallet    = wallets.find((w) => w.currency === 'GBP');
  const balance      = Number(gbpWallet?.balance ?? 0);
  const allTransfers = activity.filter((a): a is TransferItem => a.type === 'transfer');
  const allTopUps    = activity.filter((a): a is TopUp => a.type === 'topup');

  const now = new Date();
  const monthlySent = allTransfers
    .filter((t) => {
      const d = new Date(t.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
        && (t.status === 'SETTLED' || t.status === 'PROCESSING');
    })
    .reduce((sum, t) => sum + Number(t.sourceAmount), 0);

  const lastTopUp = allTopUps[0];

  return {
    user,
    authLoading,
    wallets,
    activity,
    recentRecipients,
    loading,
    balanceHidden,
    setBalanceHidden,
    gbpWallet,
    balance,
    allTransfers,
    allTopUps,
    monthlySent,
    lastTopUp,
  };
}
