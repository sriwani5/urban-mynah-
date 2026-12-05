import { Router } from 'express';
import {
  changeUserRole,
  getAllUsersList,
  getManagerDashboard,
  getUserDashboard,
} from '../controllers/user.controller';
import { verifyToken } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/role.middleware';

const router = Router();

// Accessible by any logged-in user (USER, MANAGER, ADMIN)
router.get(
  '/dashboard',
  verifyToken,
  authorizeRoles('USER', 'MANAGER', 'ADMIN'),
  getUserDashboard
);

// Accessible by MANAGER and ADMIN only
router.get(
  '/manager',
  verifyToken,
  authorizeRoles('MANAGER', 'ADMIN'),
  getManagerDashboard
);

// Accessible by ADMIN only
router.get('/', verifyToken, authorizeRoles('ADMIN'), getAllUsersList);
router.patch('/:id/role', verifyToken, authorizeRoles('ADMIN'), changeUserRole);

export default router;
