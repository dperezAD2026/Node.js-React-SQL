import type { FastifyInstance } from 'fastify';

import { env } from '../../config/env.js';
import type { Casa } from '../../shared/types.js';
import { EtapasRepository } from '../etapas/etapas.repository.js';
import { EtapasRepositoryMock } from '../etapas/etapas.repository.mock.js';

import { casaPayloadSchema, casasQuerySchema, moverPayloadSchema } from './casas.schemas.js';
import { CasasRepository } from './casas.repository.js';
import { CasasRepositoryMock } from './casas.repository.mock.js';
import { CasasService } from './casas.service.js';

export const casasRoutes = async (app: FastifyInstance): Promise<void> => {
  const casasRepository = env.USE_MOCK_DATA ? new CasasRepositoryMock() : new CasasRepository();
  const etapasRepository = env.USE_MOCK_DATA ? new EtapasRepositoryMock() : new EtapasRepository();
  const service = new CasasService(casasRepository, () => etapasRepository.findAll());

  app.get('/api/casas', async (request) => {
    const query = casasQuerySchema.parse(request.query);
    return service.findAll(query);
  });

  app.post('/api/casas', async (request, reply) => {
    const payload = casaPayloadSchema.parse(request.body) as Omit<Casa, 'id' | 'estado'>;
    const created = await service.create(payload);
    return reply.code(201).send(created);
  });

  app.patch('/api/casas/:id', async (request) => {
    const id = Number((request.params as { id: string }).id);
    const payload = casaPayloadSchema.parse(request.body) as Omit<Casa, 'id' | 'estado'>;
    return service.update(id, payload);
  });

  app.patch('/api/casas/:id/mover', async (request) => {
    const id = Number((request.params as { id: string }).id);
    const payload = moverPayloadSchema.parse(request.body);
    return service.mover(id, payload.etapaDestinoId);
  });

  app.patch('/api/casas/:id/completar', async (request) => {
    const id = Number((request.params as { id: string }).id);
    return service.completar(id);
  });
};
