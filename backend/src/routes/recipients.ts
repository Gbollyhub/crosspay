import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import {
  listRecipients,
  createRecipient,
  deleteRecipient,
} from '../controllers/recipients.controller';

const router = Router();

router.use(authenticate);

router.get('/', listRecipients);
router.post('/', createRecipient);
router.delete('/:id', deleteRecipient);

export default router;
