import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client.js';
import pg from 'pg';
import { loadEnv } from '../utils/loadEnv.js';

loadEnv();

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  pool: pg.Pool | undefined;
};

function createPoolConfig(): pg.PoolConfig {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set');
  }

  const url = new URL(connectionString);
  const sslMode = url.searchParams.get('sslmode');

  if (sslMode) {
    // pg v8 treats sslmode=require as verify-full, which fails on Aiven/managed
    // Postgres certs. Strip sslmode and configure SSL explicitly for Node.
    url.searchParams.delete('sslmode');

    return {
      connectionString: url.toString(),
      ssl: { rejectUnauthorized: false },
    };
  }

  return { connectionString };
}

function createPrismaClient(): PrismaClient {
  const pool =
    globalForPrisma.pool ?? new pg.Pool(createPoolConfig());

  const adapter = new PrismaPg(pool);
  const client = new PrismaClient({ adapter });

  if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.pool = pool;
  }

  return client;
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export async function connectPrisma(): Promise<void> {
  await prisma.$connect();
}

export async function disconnectPrisma(): Promise<void> {
  await prisma.$disconnect();
  if (globalForPrisma.pool) {
    await globalForPrisma.pool.end();
    globalForPrisma.pool = undefined;
  }
}

export async function pingDatabase(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') {
      console.error(
        'Database ping failed:',
        error instanceof Error ? error.message : error,
      );
    }
    return false;
  }
}
