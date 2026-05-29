import { Response } from 'express';
import { z } from 'zod';
import { Currency } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';
import {
  initiateTransfer,
  getTransactions,
  getTransactionById,
} from '../services/transaction.service';

const initiateSchema = z.object({
  recipientId: z.string().uuid(),
  sourceAmount: z.number().positive(),
  sourceCurrency: z.nativeEnum(Currency),
  stripePaymentIntentId: z.string(),
});

export async function createTransaction(req: AuthRequest, res: Response) {
  const parsed = initiateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  try {
    const transaction = await initiateTransfer({
      senderId: req.userId!,
      ...parsed.data,
    });
    res.status(201).json(transaction);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Transfer failed';
    res.status(422).json({ error: message });
  }
}

export async function listTransactions(req: AuthRequest, res: Response) {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const result = await getTransactions(req.userId!, page, limit);
  res.json(result);
}

export async function getTransaction(req: AuthRequest, res: Response) {
  try {
    const tx = await getTransactionById(req.params.id, req.userId!);
    res.json(tx);
  } catch {
    res.status(404).json({ error: 'Transaction not found' });
  }
}
