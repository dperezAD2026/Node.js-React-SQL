import { env } from './config/env.js';
import { buildApp } from './app.js';

const app = buildApp();

const start = async (): Promise<void> => {
  await app.listen({
    host: '0.0.0.0',
    port: env.PORT
  });

  app.log.info(`API ejecutando en puerto ${env.PORT}`);
};

start().catch((error) => {
  app.log.error(error);
  process.exit(1);
});
