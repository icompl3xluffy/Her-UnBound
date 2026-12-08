import { Router } from 'express';
import { authMiddleware } from '../utils/auth.js';
import { register, login, getMe } from '../controllers/userController.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authMiddleware, getMe);

export default router;