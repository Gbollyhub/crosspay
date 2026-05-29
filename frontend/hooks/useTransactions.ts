'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api, { Transaction } from '@/lib/api';

export interface TopUp {
  id: string;
  amount: string;
  currency: string;
  stripePaymentIntentId: string;
  createdAt: string;
  type: 'topup';
}

export interface TransactionWithType extends Transaction {
  type: 'transfer';
}

export type ActivityItem = TopUp | TransactionWithType;

const FILTER_OPTIONS = ['All', 'Top-ups', 'Transfers'] as const;
export type Filter = typeof FILTER_OPTIONS[number];

export { FILTER_OPTIONS };

export function formatGroupDate(dateStr: string) {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function groupByDate(items: ActivityItem[]): [string, ActivityItem[]][] {
  const groups: Record<string, ActivityItem[]> = {};
  for (const item of items) {
    const key = new Date(item.createdAt).toDateString();
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  }
  return Object.entries(groups).map(([, groupItems]) => [
    formatGroupDate(groupItems[0].createdAt),
    groupItems,
  ]);
}

export function useTransactions() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState<Filter>('All');
  const [selected, setSelected] = useState<ActivityItem | null>(null);

  useEffect(() => {
    if (!authLoading && !user) router.replace('/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    Promise.all([
      api.get('/transactions?limit=50'),
      api.get('/wallets/top-ups/history'),
    ]).then(([txRes, topUpRes]) => {
      const transfers: TransactionWithType[] = txRes.data.transactions.map(
        (t: Transaction) => ({ ...t, type: 'transfer' as const })
      );
      const topUps: TopUp[] = topUpRes.data.map(
        (t: Omit<TopUp, 'type'>) => ({ ...t, type: 'topup' as const })
      );
      const merged = [...transfers, ...topUps].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setActivity(merged);
    }).finally(() => setLoading(false));
  }, [user]);

  const filtered = activity.filter((item) => {
    if (filter === 'Top-ups') return item.type === 'topup';
    if (filter === 'Transfers') return item.type === 'transfer';
    return true;
  });

  const groups = groupByDate(filtered);

  return {
    user,
    authLoading,
    activity,
    loading,
    filter,
    setFilter,
    selected,
    setSelected,
    filtered,
    groups,
  };
}
