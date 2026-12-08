import { Router } from 'express';
import { authMiddleware } from '../utils/auth.js';
import {
  getJourneys,
  getJourney,
  createJourney,
  updateJourney,
  deleteJourney,
} from '../controllers/journeyController.js';

const router = Router();
router.use(authMiddleware);

router.get('/', getJourneys);
router.post('/', createJourney);
router.get('/:id', getJourney);
router.put('/:id', updateJourney);
router.delete('/:id', deleteJourney);

export default router;