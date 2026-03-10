import { beforeEach, describe, expect, it, vi } from 'vitest';

import { buildApp } from '../src/app.js';

vi.mock('../src/config/env.js', () => ({
  env: {
    NODE_ENV: 'test',
    PORT: 4000,
    API_CORS_ORIGIN: '*',
    AUTH_DISABLED: true,
    AZURE_TENANT_ID: 'common',
    AZURE_CLIENT_ID: 'x',
    AZURE_AUDIENCE: 'x',
    SQL_SERVER: 'x',
    SQL_DATABASE: 'x',
    SQL_USER: 'x',
    SQL_PASSWORD: 'x',
    SQL_ENCRYPT: true,
    SQL_TRUST_CERT: false
  }
}));

vi.mock('../src/modules/etapas/etapas.repository.js', () => {
  return {
    EtapasRepository: class {
      async findAll() {
        return [
          { id: 1, nombre: 'Freezer', orden: 1, categoria: 'Pre', maxWip: 10 },
          { id: 2, nombre: 'Estructura', orden: 2, categoria: 'Obra', maxWip: 10 }
        ];
      }
    }
  };
});

vi.mock('../src/modules/casas/casas.repository.js', () => {
  const store = new Map<number, any>();
  store.set(1, {
    id: 1,
    lote: 'A1',
    proyecto: 'P',
    modelo: 'M',
    comprador: null,
    vendedor: null,
    etapaId: 1,
    estado: 'Pendiente',
    avance: 50,
    fechaInicio: null,
    fechaFinEsperada: null,
    fechaCompletado: null,
    observaciones: null
  });

  return {
    CasasRepository: class {
      async findAll() {
        return { items: Array.from(store.values()), total: store.size };
      }
      async findById(id: number) {
        return store.get(id) ?? null;
      }
      async create(payload: any) {
        store.set(2, { ...payload, id: 2 });
        return 2;
      }
      async update(payload: any) {
        store.set(payload.id, payload);
      }
      async countByEtapa() {
        return 1;
      }
      async registrarActividad() {
        return;
      }
    }
  };
});

describe('casas routes', () => {
  const app = buildApp();

  beforeEach(async () => {
    await app.ready();
  });

  it('mueve casa de etapa', async () => {
    const response = await app.inject({
      method: 'PATCH',
      url: '/api/casas/1/mover',
      payload: {
        etapaDestinoId: 1
      }
    });

    expect(response.statusCode).toBe(200);
  });

  it('completa casa', async () => {
    const response = await app.inject({
      method: 'PATCH',
      url: '/api/casas/1/completar'
    });

    expect(response.statusCode).toBe(200);
    const payload = response.json();
    expect(payload.avance).toBe(100);
  });
});
