'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export type SupportedCurrency = 'GBP' | 'NGN' | 'GHS' | 'KES';

export const CURRENCY_CONFIG: Record<SupportedCurrency, {
  symbol: string; flag: string; label: string;
  min: number; max: number;
  quickAmounts: number[];
  provider: 'stripe' | 'flutterwave';
  note: string;
}> = {
  GBP: {
    symbol: '£',    flag: '🇬🇧', label: 'British Pound',
    min: 5,         max: 10000,
    quickAmounts: [50, 100, 200, 500],
    provider: 'stripe',
    note: 'Collected via Stripe · Funds your GBP wallet instantly',
  },
  NGN: {
    symbol: '₦',    flag: '🇳🇬', label: 'Nigerian Naira',
    min: 1000,      max: 10000000,
    quickAmounts: [5000, 10000, 25000, 50000],
    provider: 'flutterwave',
    note: 'Collected via Flutterwave · Funds your NGN wallet',
  },
  GHS: {
    symbol: '₵',    flag: '🇬🇭', label: 'Ghanaian Cedi',
    min: 10,        max: 50000,
    quickAmounts: [50, 100, 200, 500],
    provider: 'flutterwave',
    note: 'Collected via Flutterwave · Funds your GHS wallet',
  },
  KES: {
    symbol: 'KSh',  flag: '🇰🇪', label: 'Kenyan Shilling',
    min: 100,       max: 1000000,
    quickAmounts: [1000, 2000, 5000, 10000],
    provider: 'flutterwave',
    note: 'Collected via Flutterwave · Funds your KES wallet',
  },
};

export function useTopUp() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [selectedCurrency, setSelectedCurrency] = useState<SupportedCurrency>('GBP');
  const [successAmount, setSuccessAmount]       = useState('');

  useEffect(() => {
    if (!authLoading && !user) router.replace('/login');
  }, [user, authLoading, router]);

  return {
    user,
    authLoading,
    selectedCurrency,
    setSelectedCurrency,
    successAmount,
    setSuccessAmount,
    router,
  };
}
