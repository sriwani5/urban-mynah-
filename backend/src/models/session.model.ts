import mongoose, { Document, Schema } from 'mongoose';

export interface SessionDocument extends Document {
  sessionId: string;
  userId: string;
  createdAt: Date;
}

const sessionSchema = new Schema<SessionDocument>({
  sessionId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: '1d' },
});

export const SessionModel = mongoose.model<SessionDocument>(
  'Session',
  sessionSchema
);

export const createSession = async (
  sessionId: string,
  userId: string
): Promise<void> => {
  await SessionModel.create({ sessionId, userId });
};

export const isSessionActive = async (sessionId: string): Promise<boolean> => {
  const session = await SessionModel.findOne({ sessionId });
  return Boolean(session);
};

export const removeSession = async (sessionId: string): Promise<void> => {
  await SessionModel.deleteOne({ sessionId });
};
