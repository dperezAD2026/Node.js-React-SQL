import { BusinessError } from '../../shared/errors.js';
import type { Casa, CasaFilters, CasaListResult, Etapa } from '../../shared/types.js';

import { calcularEstado, validarWipMovimiento } from './casas.rules.js';

type EtapasFinder = () => Promise<Etapa[]>;

interface CasasRepositoryPort {
  findAll(filters: CasaFilters): Promise<CasaListResult>;
  findById(id: number): Promise<Casa | null>;
  create(casa: Casa): Promise<number>;
  update(casa: Casa): Promise<void>;
  countByEtapa(etapaId: number): Promise<number>;
  registrarActividad(idObra: number, idEtapa: number, evento: string, usuario: string): Promise<void>;
}

export class CasasService {
  constructor(
    private readonly casasRepository: CasasRepositoryPort,
    private readonly etapasFinder: EtapasFinder
  ) {}

  async findAll(filters: CasaFilters): Promise<CasaListResult> {
    return this.casasRepository.findAll(filters);
  }

  async create(payload: Omit<Casa, 'id' | 'estado'>): Promise<Casa> {
    const etapas = await this.etapasFinder();
    const etapa = etapas.find((e) => e.id === payload.etapaId);

    if (!etapa) {
      throw new BusinessError('Etapa inválida.', 404);
    }

    const estado = calcularEstado(payload, etapa.nombre);
    const id = await this.casasRepository.create({
      ...payload,
      id: 0,
      estado
    });

    const created = await this.casasRepository.findById(id);
    if (!created) {
      throw new BusinessError('No se pudo crear la obra.', 500);
    }

    return created;
  }

  async update(id: number, payload: Omit<Casa, 'id' | 'estado'>): Promise<Casa> {
    const existing = await this.casasRepository.findById(id);
    if (!existing) {
      throw new BusinessError('Obra no encontrada.', 404);
    }

    const etapas = await this.etapasFinder();
    const etapa = etapas.find((e) => e.id === payload.etapaId);

    if (!etapa) {
      throw new BusinessError('Etapa inválida.', 404);
    }

    const updated: Casa = {
      ...payload,
      id,
      estado: calcularEstado(payload, etapa.nombre)
    };

    await this.casasRepository.update(updated);
    await this.casasRepository.registrarActividad(id, updated.etapaId, 'UPDATE', 'system');

    return updated;
  }

  async mover(id: number, etapaDestinoId: number): Promise<Casa> {
    const existing = await this.casasRepository.findById(id);
    if (!existing) {
      throw new BusinessError('Obra no encontrada.', 404);
    }

    const etapas = await this.etapasFinder();
    const origen = etapas.find((e) => e.id === existing.etapaId);
    const destino = etapas.find((e) => e.id === etapaDestinoId);

    if (!origen || !destino) {
      throw new BusinessError('Etapa inválida.', 404);
    }

    const enDestino = await this.casasRepository.countByEtapa(etapaDestinoId);
    const estaEnCola = existing.estado === 'Pendiente';

    validarWipMovimiento(origen, destino, enDestino, estaEnCola);

    const moved: Casa = {
      ...existing,
      etapaId: etapaDestinoId,
      estado: calcularEstado(existing, destino.nombre)
    };

    await this.casasRepository.update(moved);
    await this.casasRepository.registrarActividad(id, etapaDestinoId, 'MOVE', 'system');

    return moved;
  }

  async completar(id: number): Promise<Casa> {
    const existing = await this.casasRepository.findById(id);
    if (!existing) {
      throw new BusinessError('Obra no encontrada.', 404);
    }

    const etapas = await this.etapasFinder();
    const etapa = etapas.find((e) => e.id === existing.etapaId);

    if (!etapa) {
      throw new BusinessError('Etapa inválida.', 404);
    }

    const updated: Casa = {
      ...existing,
      avance: 100,
      fechaCompletado: new Date().toISOString(),
      estado: calcularEstado({ ...existing, avance: 100 }, etapa.nombre)
    };

    await this.casasRepository.update(updated);
    await this.casasRepository.registrarActividad(id, updated.etapaId, 'COMPLETE', 'system');

    return updated;
  }
}
