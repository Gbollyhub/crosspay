import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { Currency } from '@prisma/client';
import { calculateQuote } from '../services/exchangeRate.service';

const router = Router();

const quoteSchema = z.object({
  from: z.nativeEnum(Currency),
  to: z.nativeEnum(Currency),
  amount: z.coerce.number().positive(),
});

router.get('/quote', (req: Request, res: Response) => {
  const parsed = quoteSchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { from, to, amount } = parsed.data;

  try {
    const quote = calculateQuote(amount, from, to);
    res.json({ from, to, sourceAmount: amount, ...quote });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Rate unavailable';
    res.status(422).json({ error: message });
  }
});

export default router;
