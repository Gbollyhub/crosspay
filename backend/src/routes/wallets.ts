import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { getWallets, topUpWallet, getWalletById, getTopUps } from '../controllers/wallets.controller';

const router = Router();

router.use(authenticate);

router.get('/', getWallets);
router.get('/:id', getWalletById);
router.post('/top-up', topUpWallet);
router.get('/top-ups/history', getTopUps);

export default router;
