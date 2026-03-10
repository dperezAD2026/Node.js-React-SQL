import cors from '@fastify/cors';
import sensible from '@fastify/sensible';
import Fastify from 'fastify';

import { env } from './config/env.js';
import { authMiddleware } from './middlewares/auth.js';
import { registerErrorHandler } from './middlewares/error-handler.js';
import { casasRoutes } from './modules/casas/casas.routes.js';
import { etapasRoutes } from './modules/etapas/etapas.routes.js';
import { estadisticasRoutes } from './modules/estadisticas/estadisticas.routes.js';

export const buildApp = () => {
  const app = Fastify({
    logger: {
      level: env.NODE_ENV === 'development' ? 'info' : 'warn',
      transport:
        env.NODE_ENV === 'development'
          ? {
              target: 'pino-pretty',
              options: {
                colorize: true
              }
            }
          : undefined
    }
  });

  app.register(sensible);
  app.register(cors, {
    origin: env.API_CORS_ORIGIN,
    credentials: true
  });

  app.addHook('onRequest', async (request, reply) => {
    if (request.url.startsWith('/health')) {
      return;
    }

    await authMiddleware(request, reply);
  });

  app.get('/health', async () => ({ ok: true }));

  app.register(etapasRoutes);
  app.register(casasRoutes);
  app.register(estadisticasRoutes);

  registerErrorHandler(app);

  return app;
};
