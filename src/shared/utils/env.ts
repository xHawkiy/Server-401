import { loadEnv } from './loadEnv.js';

loadEnv();

export interface Env {
  NODE_ENV: string;
  PORT: number;
  DATABASE_URL: string;
}

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const env: Env = {
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: Number(process.env.PORT ?? 9000),
  DATABASE_URL: requireEnv('DATABASE_URL'),
};
