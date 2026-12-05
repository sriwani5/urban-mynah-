export interface UserSession {
  sessionId: string;
  userId: string;
  createdAt: Date;
}

// Active login sessions stored in memory (allows real server-side logout)
const activeSessions: UserSession[] = [];

export const createSession = (sessionId: string, userId: string): void => {
  activeSessions.push({
    sessionId,
    userId,
    createdAt: new Date(),
  });
};

export const isSessionActive = (sessionId: string): boolean => {
  return activeSessions.some((s) => s.sessionId === sessionId);
};

export const removeSession = (sessionId: string): void => {
  const index = activeSessions.findIndex((s) => s.sessionId === sessionId);
  if (index !== -1) {
    activeSessions.splice(index, 1);
  }
};
