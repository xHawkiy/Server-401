import { pingDatabase } from '../../shared/config/prisma.js';

export interface HealthStatus {
  status: 'ok';
  uptime: number;
  timestamp: string;
  database: 'connected' | 'disconnected';
}

export async function getHealth(): Promise<HealthStatus> {
  const databaseConnected = await pingDatabase();

  return {
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    database: databaseConnected ? 'connected' : 'disconnected',
  };
}
