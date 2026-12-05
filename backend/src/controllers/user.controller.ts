import { Response } from 'express';
import {
  getAllUsers,
  toPublicUser,
  updateUserRole,
} from '../models/user.model';
import { AuthRequest, Role } from '../types/auth.types';

const VALID_ROLES: Role[] = ['ADMIN', 'MANAGER', 'USER'];

export const getAllUsersList = (_req: AuthRequest, res: Response): void => {
  const users = getAllUsers();
  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
};

export const changeUserRole = (req: AuthRequest, res: Response): void => {
  const id = String(req.params.id);
  const { role } = req.body as { role?: Role };

  if (!role || !VALID_ROLES.includes(role)) {
    res.status(400).json({
      success: false,
      message: `Invalid role. Allowed roles: ${VALID_ROLES.join(', ')}`,
    });
    return;
  }

  const updatedUser = updateUserRole(id, role);
  if (!updatedUser) {
    res.status(404).json({
      success: false,
      message: 'User not found.',
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: `User role updated to ${role}.`,
    data: toPublicUser(updatedUser),
  });
};

export const getManagerDashboard = (req: AuthRequest, res: Response): void => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Manager & Admin Dashboard.',
    accessedBy: req.user,
  });
};

export const getUserDashboard = (req: AuthRequest, res: Response): void => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the User Dashboard.',
    accessedBy: req.user,
  });
};
