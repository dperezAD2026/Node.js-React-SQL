import type { FastifyInstance } from 'fastify';

import { env } from '../../config/env.js';
import { EstadisticasRepository } from './estadisticas.repository.js';
import { EstadisticasRepositoryMock } from './estadisticas.repository.mock.js';

export const estadisticasRoutes = async (app: FastifyInstance): Promise<void> => {
  const repository = env.USE_MOCK_DATA
    ? new EstadisticasRepositoryMock()
    : new EstadisticasRepository();

  app.get('/api/stats', async () => {
    return repository.getStats();
  });
};
