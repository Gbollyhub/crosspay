import { Response } from 'express';
import { z } from 'zod';
import { Currency } from '@prisma/client';
import { AuthRequest } from '../middleware/auth';
import prisma from '../utils/prisma';

const recipientSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  bankName: z.string().min(1),
  accountNumber: z.string().min(5),
  country: z.string().length(2), // ISO 3166-1 alpha-2
  currency: z.nativeEnum(Currency),
});

export async function listRecipients(req: AuthRequest, res: Response) {
  const recipients = await prisma.recipient.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: 'desc' },
  });
  res.json(recipients);
}

export async function createRecipient(req: AuthRequest, res: Response) {
  const parsed = recipientSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const recipient = await prisma.recipient.create({
    data: { userId: req.userId!, ...parsed.data },
  });
  res.status(201).json(recipient);
}

export async function deleteRecipient(req: AuthRequest, res: Response) {
  const existing = await prisma.recipient.findFirst({
    where: { id: req.params.id, userId: req.userId },
  });

  if (!existing) {
    res.status(404).json({ error: 'Recipient not found' });
    return;
  }

  await prisma.recipient.delete({ where: { id: req.params.id } });
  res.status(204).send();
}
