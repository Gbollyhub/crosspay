import { Currency } from '@prisma/client';
import prisma from '../utils/prisma';

// Hardcoded base rates (GBP as base). In production: poll Open Exchange Rates API.
const BASE_RATES: Record<string, number> = {
  'GBP_NGN': 1980.00,
  'GBP_GHS': 18.50,
  'GBP_KES': 168.00,
  'GBP_USD': 1.27,
  'GBP_GBP': 1.00,
  'NGN_GBP': 1 / 1980.00,
  'GHS_GBP': 1 / 18.50,
  'KES_GBP': 1 / 168.00,
  'USD_GBP': 1 / 1.27,
};

// CrossPay's fee per corridor (as a fraction, e.g. 0.015 = 1.5%)
const CORRIDOR_FEES: Record<string, number> = {
  'GBP_NGN': 0.015,
  'GBP_GHS': 0.015,
  'GBP_KES': 0.018,
  'GBP_USD': 0.010,
  default: 0.020,
};

function rateKey(from: Currency, to: Currency) {
  return `${from}_${to}`;
}

export function getBaseRate(from: Currency, to: Currency): number {
  if (from === to) return 1;
  const key = rateKey(from, to);
  const rate = BASE_RATES[key];
  if (!rate) throw new Error(`No rate available for ${from} → ${to}`);
  return rate;
}

export function getFeePercentage(from: Currency, to: Currency): number {
  return CORRIDOR_FEES[rateKey(from, to)] ?? CORRIDOR_FEES['default'];
}

export interface QuoteResult {
  exchangeRate: number;
  feePercentage: number;
  feeAmount: number;
  destinationAmount: number;
  totalDeducted: number;
}

export function calculateQuote(
  sourceAmount: number,
  from: Currency,
  to: Currency
): QuoteResult {
  const exchangeRate = getBaseRate(from, to);
  const feePercentage = getFeePercentage(from, to);
  const feeAmount = parseFloat((sourceAmount * feePercentage).toFixed(4));
  const amountAfterFee = sourceAmount - feeAmount;
  const destinationAmount = parseFloat((amountAfterFee * exchangeRate).toFixed(4));

  return {
    exchangeRate,
    feePercentage,
    feeAmount,
    destinationAmount,
    totalDeducted: sourceAmount,
  };
}

export async function saveRateSnapshot(from: Currency, to: Currency) {
  const rate = getBaseRate(from, to);
  const feePercentage = getFeePercentage(from, to);

  return prisma.exchangeRate.create({
    data: {
      fromCurrency: from,
      toCurrency: to,
      rate,
      feePercentage,
    },
  });
}
