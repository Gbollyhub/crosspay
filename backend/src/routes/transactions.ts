import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import {
  createTransaction,
  listTransactions,
  getTransaction,
} from '../controllers/transactions.controller';

const router = Router();

router.use(authenticate);

router.get('/', listTransactions);
router.get('/:id', getTransaction);
router.post('/', createTransaction);

export default router;
