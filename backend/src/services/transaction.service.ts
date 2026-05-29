import { Currency, TransactionStatus } from '@prisma/client';
import prisma from '../utils/prisma';
import { calculateQuote } from './exchangeRate.service';
import { v4 as uuidv4 } from 'uuid';

export interface InitiateTransferParams {
  senderId: string;
  recipientId: string;
  sourceAmount: number;
  sourceCurrency: Currency;
  stripePaymentIntentId: string;
}

/**
 * Settlement model:
 * 1. Debit sender's source-currency wallet
 * 2. Credit CrossPay's internal source-currency account (we "hold" the incoming funds)
 * 3. Debit CrossPay's internal destination-currency account (simulates local payout)
 * 4. Mark transaction settled (in reality: trigger Flutterwave payout here)
 *
 * This mirrors how Wise/WorldRemit operate: they net positions across corridors
 * and only move money across borders in bulk.
 */
export async function initiateTransfer(params: InitiateTransferParams) {
  const { senderId, recipientId, sourceAmount, sourceCurrency, stripePaymentIntentId } = params;

  const recipient = await prisma.recipient.findFirst({
    where: { id: recipientId, userId: senderId },
  });
  if (!recipient) throw new Error('Recipient not found');

  const destinationCurrency = recipient.currency;
  const quote = calculateQuote(sourceAmount, sourceCurrency, destinationCurrency);

  const sourceWallet = await prisma.wallet.findUnique({
    where: { userId_currency: { userId: senderId, currency: sourceCurrency } },
  });
  if (!sourceWallet) throw new Error('Source wallet not found');
  if (Number(sourceWallet.balance) < sourceAmount) {
    throw new Error('Insufficient wallet balance');
  }

  const transaction = await prisma.$transaction(async (tx) => {
    // 1. Debit sender wallet
    await tx.wallet.update({
      where: { id: sourceWallet.id },
      data: { balance: { decrement: sourceAmount } },
    });

    // 2. Credit CrossPay's GBP internal account
    await tx.internalAccount.upsert({
      where: { currency: sourceCurrency },
      update: { balance: { increment: sourceAmount } },
      create: { currency: sourceCurrency, balance: sourceAmount },
    });

    // 3. Debit CrossPay's NGN/GHS/KES internal account (simulated payout)
    await tx.internalAccount.upsert({
      where: { currency: destinationCurrency },
      update: { balance: { decrement: quote.destinationAmount } },
      create: { currency: destinationCurrency, balance: -quote.destinationAmount },
    });

    // 4. Create the transaction record
    const newTx = await tx.transaction.create({
      data: {
        senderId,
        recipientId,
        sourceWalletId: sourceWallet.id,
        sourceAmount,
        sourceCurrency,
        destinationAmount: quote.destinationAmount,
        destinationCurrency,
        exchangeRate: quote.exchangeRate,
        fee: quote.feeAmount,
        status: TransactionStatus.PROCESSING,
        stripePaymentIntentId,
        payoutReference: `CPX-${uuidv4().slice(0, 8).toUpperCase()}`,
      },
      include: { recipient: true },
    });

    return newTx;
  });

  // Simulate async settlement (in production: queue a Flutterwave payout job)
  setTimeout(() => settleTransaction(transaction.id), 3000);

  return transaction;
}

export async function settleTransaction(transactionId: string) {
  await prisma.transaction.update({
    where: { id: transactionId },
    data: {
      status: TransactionStatus.SETTLED,
      settledAt: new Date(),
    },
  });
}

export async function getTransactions(userId: string, page = 1, limit = 20) {
  const skip = (page - 1) * limit;
  const [transactions, total] = await Promise.all([
    prisma.transaction.findMany({
      where: { senderId: userId },
      include: { recipient: true },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.transaction.count({ where: { senderId: userId } }),
  ]);

  return { transactions, total, page, limit, pages: Math.ceil(total / limit) };
}

export async function getTransactionById(transactionId: string, userId: string) {
  const tx = await prisma.transaction.findFirst({
    where: { id: transactionId, senderId: userId },
    include: { recipient: true, sourceWallet: true },
  });
  if (!tx) throw new Error('Transaction not found');
  return tx;
}
