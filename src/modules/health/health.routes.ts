import type { FastifyPluginAsync } from 'fastify';
import { successResponse } from '../../shared/utils/apiResponse.js';
import { getHealth } from './health.service.js';

const healthRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/', async (_request, reply) => {
    const health = await getHealth();
    const statusCode = health.database === 'connected' ? 200 : 503;

    return reply.status(statusCode).send(successResponse(health));
  });
};

export default healthRoutes;
