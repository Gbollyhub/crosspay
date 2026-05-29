import { Router, Request, Response } from 'express';
import Stripe from 'stripe';
import { z } from 'zod';
import { authenticate, AuthRequest } from '../middleware/auth';
import prisma from '../utils/prisma';

const router = Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-04-10' });

const intentSchema = z.object({
  amount: z.number().positive(),  // in pence (GBP minor units)
  currency: z.string().default('gbp'),
});

// Create a Stripe PaymentIntent — client uses the clientSecret to confirm payment
router.post('/create-payment-intent', authenticate, async (req: AuthRequest, res: Response) => {
  const parsed = intentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const { amount, currency } = parsed.data;

  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100), // convert to pence
    currency,
    metadata: { userId: req.userId! },
    automatic_payment_methods: { enabled: true },
  });

  res.json({ clientSecret: paymentIntent.client_secret, paymentIntentId: paymentIntent.id });
});

// Stripe webhook — confirms payment success and credits wallet
router.post(
  '/webhook',
  (_req: Request, _res: Response, next) => {
    next();
  },
  async (req: Request, res: Response) => {
    const sig = req.headers['stripe-signature'] as string;
    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch {
      res.status(400).send('Webhook signature verification failed');
      return;
    }

    if (event.type === 'payment_intent.succeeded') {
      const intent = event.data.object as Stripe.PaymentIntent;
      const userId = intent.metadata.userId;
      const amountInPounds = intent.amount / 100;

      await prisma.wallet.upsert({
        where: { userId_currency: { userId, currency: 'GBP' } },
        update: { balance: { increment: amountInPounds } },
        create: { userId, currency: 'GBP', balance: amountInPounds },
      });
    }

    res.json({ received: true });
  }
);

export default router;
