import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;

// Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  kycStatus: string;
}

export interface Wallet {
  id: string;
  currency: string;
  balance: string;
}

export interface Recipient {
  id: string;
  firstName: string;
  lastName: string;
  bankName: string;
  accountNumber: string;
  country: string;
  currency: string;
}

export interface Transaction {
  id: string;
  sourceAmount: string;
  sourceCurrency: string;
  destinationAmount: string;
  destinationCurrency: string;
  exchangeRate: string;
  fee: string;
  status: 'PENDING' | 'PROCESSING' | 'SETTLED' | 'FAILED' | 'REVERSED';
  payoutReference: string;
  createdAt: string;
  settledAt: string | null;
  recipient: Recipient;
}

export interface Quote {
  from: string;
  to: string;
  sourceAmount: number;
  exchangeRate: number;
  feeAmount: number;
  destinationAmount: number;
}
