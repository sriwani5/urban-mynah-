import app from './app';
import { connectDB } from './config/db';
import { env } from './config/env';
import { seedDefaultAdmin } from './models/user.model';

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    await seedDefaultAdmin();
    app.listen(env.port, () => {
      console.log(`Server is running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
