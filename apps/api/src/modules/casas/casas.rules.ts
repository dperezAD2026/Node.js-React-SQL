import { BusinessError } from '../../shared/errors.js';
import type { Casa, EstadoCasa, Etapa } from '../../shared/types.js';

export const calcularEstado = (casa: Pick<Casa, 'avance' | 'fechaFinEsperada'>, etapaNombre: string): EstadoCasa => {
  if (etapaNombre.toLowerCase() === 'freezer') {
    return 'Pendiente';
  }

  if (casa.avance >= 100) {
    return 'Completado';
  }

  if (casa.fechaFinEsperada) {
    const vencida = new Date(casa.fechaFinEsperada).getTime() < Date.now();
    if (vencida) {
      return 'Retrasado';
    }
  }

  return 'En proceso';
};

export const validarWipMovimiento = (
  origen: Etapa,
  destino: Etapa,
  casasEnDestino: number,
  estaEnCola: boolean
): void => {
  if (estaEnCola && destino.orden > origen.orden) {
    throw new BusinessError('La obra en cola no puede avanzar a una etapa superior.', 409);
  }

  if (destino.maxWip != null && casasEnDestino >= destino.maxWip) {
    throw new BusinessError('La etapa de destino excede el WIP permitido.', 409);
  }
};
