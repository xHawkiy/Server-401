import cors from '@fastify/cors';
import sensible from '@fastify/sensible';
import Fastify, { type FastifyInstance } from 'fastify';
import healthRoutes from './modules/health/health.routes.js';
import { AppError } from './shared/utils/AppError.js';
import { errorResponse } from './shared/utils/apiResponse.js';
import { getFastifyLoggerConfig } from './shared/utils/logger.js';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: getFastifyLoggerConfig(),
  });

  await app.register(cors, {
    origin: true,
  });

  await app.register(sensible);

  await app.register(healthRoutes, { prefix: '/health' });

  app.setErrorHandler((error: Error & { statusCode?: number }, _request, reply) => {
    if (error instanceof AppError) {
      return reply
        .status(error.statusCode)
        .send(errorResponse(error.message));
    }

    app.log.error(error);

    const statusCode = error.statusCode ?? 500;
    const message =
      statusCode >= 500 ? 'Internal server error' : error.message;

    return reply.status(statusCode).send(errorResponse(message));
  });

  return app;
}
