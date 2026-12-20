import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { PublicUser, Role } from '../types/auth.types';

export interface UserDocument extends Document {
  name: string;
  email: string;
  password: string;
  role: Role;
  createdAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ['ADMIN', 'MANAGER', 'USER'],
      default: 'USER',
    },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<UserDocument>('User', userSchema);

export const toPublicUser = (user: UserDocument): PublicUser => {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
};

export const seedDefaultAdmin = async (): Promise<void> => {
  const adminEmail = 'admin@urbanmynah.com';
  const existing = await UserModel.findOne({ email: adminEmail });
  if (!existing) {
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    await UserModel.create({
      name: 'Super Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'ADMIN',
    });
  }
};

export const findUserByEmail = async (
  email: string
): Promise<UserDocument | null> => {
  return UserModel.findOne({ email: email.toLowerCase().trim() });
};

export const findUserById = async (
  id: string
): Promise<UserDocument | null> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return UserModel.findById(id);
};

export const createUser = async (
  name: string,
  email: string,
  hashedPassword: string,
  role: Role = 'USER'
): Promise<UserDocument> => {
  return UserModel.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    role,
  });
};

export const getAllUsers = async (): Promise<PublicUser[]> => {
  const users = await UserModel.find().sort({ createdAt: -1 });
  return users.map(toPublicUser);
};

export const updateUserRole = async (
  id: string,
  role: Role
): Promise<UserDocument | null> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return UserModel.findByIdAndUpdate(id, { role }, { new: true });
};
