import type { Casa, CasaFilters, CasaListResult } from '../../shared/types.js';
import { mockCasas, nextMockId } from '../mock/mock-store.js';

export class CasasRepositoryMock {
  async findAll(filters: CasaFilters): Promise<CasaListResult> {
    let rows = [...mockCasas];

    if (filters.proyecto) rows = rows.filter((c) => c.proyecto === filters.proyecto);
    if (filters.modelo) rows = rows.filter((c) => c.modelo === filters.modelo);
    if (filters.vendedor) rows = rows.filter((c) => c.vendedor === filters.vendedor);
    if (filters.estado) rows = rows.filter((c) => c.estado === filters.estado);
    if (filters.search) {
      const s = filters.search.toLowerCase();
      rows = rows.filter((c) => c.lote.toLowerCase().includes(s) || String(c.id).includes(s));
    }

    const total = rows.length;
    const offset = (filters.page - 1) * filters.pageSize;
    const items = rows.slice(offset, offset + filters.pageSize);

    return { items, total };
  }

  async findById(id: number): Promise<Casa | null> {
    return mockCasas.find((c) => c.id === id) ?? null;
  }

  async create(casa: Casa): Promise<number> {
    const id = nextMockId();
    mockCasas.unshift({ ...casa, id });
    return id;
  }

  async update(casa: Casa): Promise<void> {
    const idx = mockCasas.findIndex((c) => c.id === casa.id);
    if (idx >= 0) mockCasas[idx] = casa;
  }

  async countByEtapa(etapaId: number): Promise<number> {
    return mockCasas.filter((c) => c.etapaId === etapaId).length;
  }

  async registrarActividad(): Promise<void> {
    return;
  }
}
