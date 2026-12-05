import bcrypt from 'bcryptjs';
import { PublicUser, Role, User } from '../types/auth.types';

// In-memory user store for Stage 1 (can be replaced with MongoDB/PostgreSQL in Stage 2)
const users: User[] = [];

// Seed one default admin account for testing RBAC routes right away
const seedDefaultAdmin = (): void => {
  const adminEmail = 'admin@urbanmynah.com';
  const exists = users.some((u) => u.email === adminEmail);

  if (!exists) {
    const hashedPassword = bcrypt.hashSync('Admin@123', 10);
    users.push({
      id: '1',
      name: 'Super Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'ADMIN',
      createdAt: new Date(),
    });
  }
};

seedDefaultAdmin();

export const toPublicUser = (user: User): PublicUser => {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
};

export const findUserByEmail = (email: string): User | undefined => {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
};

export const findUserById = (id: string): User | undefined => {
  return users.find((u) => u.id === id);
};

export const createUser = (
  name: string,
  email: string,
  hashedPassword: string,
  role: Role = 'USER'
): User => {
  const newUser: User = {
    id: String(users.length + 1),
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    role,
    createdAt: new Date(),
  };

  users.push(newUser);
  return newUser;
};

export const getAllUsers = (): PublicUser[] => {
  return users.map(toPublicUser);
};

export const updateUserRole = (id: string, role: Role): User | undefined => {
  const user = findUserById(id);
  if (!user) {
    return undefined;
  }

  user.role = role;
  return user;
};
