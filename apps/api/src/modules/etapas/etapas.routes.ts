import type { FastifyInstance } from 'fastify';

import { env } from '../../config/env.js';
import { EtapasRepository } from './etapas.repository.js';
import { EtapasRepositoryMock } from './etapas.repository.mock.js';

export const etapasRoutes = async (app: FastifyInstance): Promise<void> => {
  const repository = env.USE_MOCK_DATA ? new EtapasRepositoryMock() : new EtapasRepository();

  app.get('/api/etapas', async () => {
    return repository.findAll();
  });
};
