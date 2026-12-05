import { Router } from 'express';
import {
  getProfile,
  login,
  logout,
  register,
} from '../controllers/auth.controller';
import { verifyToken } from '../middlewares/auth.middleware';

const router = Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes (requires valid JWT + active session)
router.get('/me', verifyToken, getProfile);
router.post('/logout', verifyToken, logout);

export default router;
