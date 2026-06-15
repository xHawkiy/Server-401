import { buildApp } from './app.js';
import {
  connectPrisma,
  disconnectPrisma,
  pingDatabase,
} from './shared/config/prisma.js';
import { env } from './shared/utils/env.js';
import { loadEnv } from './shared/utils/loadEnv.js';

loadEnv();

async function start(): Promise<void> {
  await connectPrisma();

  const databaseConnected = await pingDatabase();
  if (!databaseConnected) {
    console.error('Database connection failed. Check DATABASE_URL in .env.development');
    await disconnectPrisma();
    process.exit(1);
  }

  console.log('Database Connected!!');

  const app = await buildApp();

  const shutdown = async (signal: string) => {
    app.log.info(`Received ${signal}, shutting down...`);
    await app.close();
    await disconnectPrisma();
    process.exit(0);
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));

  try {
    await app.listen({
      port: env.PORT,
      host: '0.0.0.0',
      listenTextResolver: () => '',
    });
    console.log(`Code-401 Server running on the port ${env.PORT}`);
  } catch (error) {
    app.log.error(error);
    await disconnectPrisma();
    process.exit(1);
  }
}

start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
