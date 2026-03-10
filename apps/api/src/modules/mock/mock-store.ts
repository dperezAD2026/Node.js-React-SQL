import type { Casa, Etapa } from '../../shared/types.js';

export const mockEtapas: Etapa[] = [
  { id: 1, nombre: 'Freezer', orden: 1, categoria: 'Preconstruccion', maxWip: 30 },
  { id: 2, nombre: 'Cimentacion', orden: 2, categoria: 'Obra Gris', maxWip: 20 },
  { id: 3, nombre: 'Estructura', orden: 3, categoria: 'Obra Gris', maxWip: 20 },
  { id: 4, nombre: 'Acabados', orden: 4, categoria: 'Obra Blanca', maxWip: 25 },
  { id: 5, nombre: 'Entrega', orden: 5, categoria: 'Cierre', maxWip: null }
];

const proyectos = ['Portal Norte', 'Vista Sur', 'Altos del Valle', 'Bosque Real'];
const modelos = ['M1', 'M2', 'M3', 'M4', 'M5'];
const vendedores = ['Vendedor 1', 'Vendedor 2', 'Vendedor 3', 'Vendedor 4'];
const tareas = [
  'Pendiente aprobacion de planos',
  'Esperando llegada de materiales',
  'Coordinar cuadrilla de concreto',
  'Validar instalacion electrica',
  'Reprogramar visita de inspeccion',
  'Ajustar cronograma de acabados',
  'Confirmar firma de cliente',
  'Liberar frente de trabajo'
];

const estadoPorEtapa = (etapaId: number, avance: number, fechaFinEsperada: string | null): Casa['estado'] => {
  if (etapaId === 1) return 'Pendiente';
  if (avance >= 100) return 'Completado';
  if (fechaFinEsperada && new Date(fechaFinEsperada).getTime() < Date.now()) return 'Retrasado';
  return 'En proceso';
};

const buildMockCasa = (index: number): Casa => {
  const id = 100 + index;
  const etapaId = ((index - 1) % mockEtapas.length) + 1;
  const avanceBase = etapaId === 1 ? 0 : Math.min(98, etapaId * 18 + (index % 17));

  const startOffsetDays = 10 + index;
  const finishOffsetDays = (index % 3 === 0 ? -1 : 1) * (6 + (index % 25));

  const fechaInicio = new Date(Date.now() - startOffsetDays * 86400000).toISOString();
  const fechaFinEsperada = new Date(Date.now() + finishOffsetDays * 86400000).toISOString();

  const avance = etapaId === 5 && index % 4 === 0 ? 100 : avanceBase;
  const estado = estadoPorEtapa(etapaId, avance, fechaFinEsperada);

  return {
    id,
    lote: `${String.fromCharCode(64 + ((index % 5) + 1))}-${100 + index}`,
    proyecto: proyectos[index % proyectos.length],
    modelo: modelos[index % modelos.length],
    comprador: index % 6 === 0 ? null : `Cliente ${index}`,
    vendedor: vendedores[index % vendedores.length],
    etapaId,
    estado,
    avance,
    fechaInicio,
    fechaFinEsperada,
    fechaCompletado: avance >= 100 ? new Date(Date.now() - 86400000).toISOString() : null,
    observaciones: tareas[index % tareas.length]
  };
};

export const mockCasas: Casa[] = Array.from({ length: 100 }, (_, i) => buildMockCasa(i + 1));

export let mockNextId = 1000;

export const nextMockId = (): number => {
  mockNextId += 1;
  return mockNextId;
};
