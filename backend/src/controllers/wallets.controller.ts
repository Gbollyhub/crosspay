import { Response } from 'express';
import { z } from 'zod';
import { Currency } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';
import prisma from '../utils/prisma';

const topUpSchema = z.object({
  amount: z.number().positive(),
  currency: z.nativeEnum(Currency),
  stripePaymentIntentId: z.string(),
});

export async function getWallets(req: AuthRequest, res: Response) {
  const wallets = await prisma.wallet.findMany({
    where: { userId: req.userId },
    orderBy: { currency: 'asc' },
  });
  res.json(wallets);
}

export async function topUpWallet(req: AuthRequest, res: Response) {
  const parsed = topUpSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { amount, currency, stripePaymentIntentId } = parsed.data;

  // In production: verify the payment intent with Stripe before crediting
  // Here we trust the client has gone through the Stripe payment flow

  const wallet = await prisma.$transaction(async (tx) => {
    let w = await tx.wallet.findUnique({
      where: { userId_currency: { userId: req.userId!, currency } },
    });

    if (!w) {
      w = await tx.wallet.create({
        data: { userId: req.userId!, currency, balance: 0 },
      });
    }

    const updated = await tx.wallet.update({
      where: { id: w.id },
      data: { balance: { increment: amount } },
    });

    await tx.walletTopUp.create({
      data: {
        userId: req.userId!,
        walletId: w.id,
        amount,
        currency,
        stripePaymentIntentId,
      },
    });

    return updated;
  });

  res.json({ wallet, stripePaymentIntentId });
}

export async function getTopUps(req: AuthRequest, res: Response) {
  const topUps = await prisma.walletTopUp.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: 'desc' },
  });
  res.json(topUps);
}

export async function getWalletById(req: AuthRequest, res: Response) {
  const wallet = await prisma.wallet.findFirst({
    where: { id: req.params.id, userId: req.userId },
  });

  if (!wallet) {
    res.status(404).json({ error: 'Wallet not found' });
    return;
  }

  res.json(wallet);
}
