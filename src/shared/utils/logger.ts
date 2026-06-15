import type { FastifyBaseLogger, FastifyServerOptions } from 'fastify';
import { env } from './env.js';

export function getFastifyLoggerConfig(): FastifyServerOptions['logger'] {
  if (env.NODE_ENV === 'development') {
    return {
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'HH:MM:ss',
          ignore: 'pid,hostname',
        },
      },
    };
  }

  return true;
}

export function createLogger(logger: FastifyBaseLogger) {
  return {
    info: (message: string, meta?: Record<string, unknown>) =>
      logger.info(meta ?? {}, message),
    warn: (message: string, meta?: Record<string, unknown>) =>
      logger.warn(meta ?? {}, message),
    error: (message: string, meta?: Record<string, unknown>) =>
      logger.error(meta ?? {}, message),
  };
}

export type Logger = ReturnType<typeof createLogger>;
