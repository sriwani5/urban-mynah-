import { Request } from 'express';

export type Role = 'ADMIN' | 'MANAGER' | 'USER';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  createdAt: Date;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: Date;
}

export interface JwtPayload {
  id: string;
  email: string;
  role: Role;
  sessionId: string;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}
