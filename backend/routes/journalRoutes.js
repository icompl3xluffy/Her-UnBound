import { Router } from 'express';
import { authMiddleware } from '../utils/auth.js';
import {
  getEntries,
  getEntry,
  createEntry,
  updateEntry,
  deleteEntry,
} from '../controllers/journalController.js';

const router = Router();
router.use(authMiddleware);

router.get('/', getEntries);
router.post('/', createEntry);
router.get('/:id', getEntry);
router.put('/:id', updateEntry);
router.delete('/:id', deleteEntry);

export default router;