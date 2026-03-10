import type { Stats } from '../../shared/types.js';
import { mockCasas, mockEtapas } from '../mock/mock-store.js';

export class EstadisticasRepositoryMock {
  async getStats(): Promise<Stats> {
    const total = mockCasas.length;
    const completadas = mockCasas.filter((c) => c.estado === 'Completado').length;
    const retrasadas = mockCasas.filter((c) => c.estado === 'Retrasado').length;
    const pendientes = mockCasas.filter((c) => c.estado === 'Pendiente').length;

    return {
      total,
      completadas,
      retrasadas,
      pendientes,
      porEtapa: mockEtapas.map((e) => ({
        etapaId: e.id,
        etapaNombre: e.nombre,
        cantidad: mockCasas.filter((c) => c.etapaId === e.id).length
      }))
    };
  }
}
