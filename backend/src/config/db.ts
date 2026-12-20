import mongoose from 'mongoose';
import { env } from './env';

export const connectDB = async (uri?: string): Promise<void> => {
  const targetUri = uri || env.mongoUri;
  await mongoose.connect(targetUri);
  console.log('Connected to MongoDB');
};
