import { Router } from 'express';

import { authMiddleware } from '../utils/auth.js';
import {
  getActions,
  createAction,
  updateAction,
  deleteAction,
  getMyActions,
  createMyAction,
  updateMyAction,
  deleteMyAction,
  getBloomed,
} from '../controllers/tinyActionController.js';

const router = Router();
router.use(authMiddleware); 


router.get('/journeys/:journeyId/actions', getActions);
router.post('/journeys/:journeyId/actions', createAction);
router.put('/journeys/:journeyId/actions/:id', updateAction);
router.delete('/journeys/:journeyId/actions/:id', deleteAction);
router.get('/bloom', getBloomed); // becomes /api/bloom
router.get('/actions', getMyActions);
router.post('/actions', createMyAction);
router.put('/actions/:id', updateMyAction);
router.delete('/actions/:id', deleteMyAction);



export default router;