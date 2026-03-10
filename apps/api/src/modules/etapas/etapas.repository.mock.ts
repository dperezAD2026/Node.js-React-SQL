import type { Etapa } from '../../shared/types.js';
import { mockEtapas } from '../mock/mock-store.js';

export class EtapasRepositoryMock {
  async findAll(): Promise<Etapa[]> {
    return [...mockEtapas].sort((a, b) => a.orden - b.orden);
  }
}
