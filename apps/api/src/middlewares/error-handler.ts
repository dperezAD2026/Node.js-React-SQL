import type { FastifyInstance } from 'fastify';
import { ZodError } from 'zod';

import { BusinessError } from '../shared/errors.js';

export const registerErrorHandler = (app: FastifyInstance): void => {
  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof ZodError) {
      reply.code(400).send({
        message: 'Solicitud inválida.',
        issues: error.issues
      });
      return;
    }

    if (error instanceof BusinessError) {
      reply.code(error.statusCode).send({ message: error.message });
      return;
    }

    if (
      typeof error === 'object' &&
      error !== null &&
      'statusCode' in error &&
      typeof (error as { statusCode: number }).statusCode === 'number' &&
      (error as { statusCode: number }).statusCode < 500
    ) {
      const typed = error as { statusCode: number; message?: string };
      reply.code(typed.statusCode).send({ message: typed.message ?? 'Solicitud inválida.' });
      return;
    }

    app.log.error(error);
    reply.code(500).send({ message: 'Error interno del servidor.' });
  });
};
