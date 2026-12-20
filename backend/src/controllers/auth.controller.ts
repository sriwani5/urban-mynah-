import { Request, Response } from 'express';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import { createSession, removeSession } from '../models/session.model';
import {
  createUser,
  findUserByEmail,
  findUserById,
  toPublicUser,
} from '../models/user.model';
import { AuthRequest, JwtPayload } from '../types/auth.types';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({
        success: false,
        message: 'Name, email, and password are required.',
      });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
      return;
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await createUser(name, email, hashedPassword, 'USER');

    res.status(201).json({
      success: true,
      message: 'User registered successfully.',
      data: toPublicUser(newUser),
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Internal server error during registration.',
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
      return;
    }

    const user = await findUserByEmail(email);
    if (!user) {
      res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
      return;
    }

    const sessionId = crypto.randomUUID();
    await createSession(sessionId, String(user._id));

    const payload: JwtPayload = {
      id: String(user._id),
      email: user.email,
      role: user.role,
      sessionId,
    };

    const signOptions: SignOptions = {
      expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
    };

    const token = jwt.sign(payload, env.jwtSecret, signOptions);

    res.status(200).json({
      success: true,
      message: 'Login successful.',
      token,
      data: toPublicUser(user),
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Internal server error during login.',
    });
  }
};

export const getProfile = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Unauthorized.',
      });
      return;
    }

    const user = await findUserById(req.user.id);
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found.',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: toPublicUser(user),
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

export const logout = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (req.user?.sessionId) {
      await removeSession(req.user.sessionId);
    }

    res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Internal server error during logout.',
    });
  }
};
