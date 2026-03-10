export type EstadoCasa = 'Pendiente' | 'En proceso' | 'Retrasado' | 'Completado';

export interface Etapa {
  id: number;
  nombre: string;
  orden: number;
  categoria: string;
  maxWip: number | null;
}

export interface Casa {
  id: number;
  lote: string;
  proyecto: string;
  modelo: string;
  comprador: string | null;
  vendedor: string | null;
  etapaId: number;
  estado: EstadoCasa;
  avance: number;
  fechaInicio: string | null;
  fechaFinEsperada: string | null;
  fechaCompletado: string | null;
  observaciones: string | null;
}

export interface CasaFilters {
  page: number;
  pageSize: number;
  proyecto?: string;
  modelo?: string;
  vendedor?: string;
  estado?: EstadoCasa;
  search?: string;
}

export interface CasaListResult {
  items: Casa[];
  total: number;
}

export interface Stats {
  total: number;
  completadas: number;
  retrasadas: number;
  pendientes: number;
  porEtapa: Array<{ etapaId: number; etapaNombre: string; cantidad: number }>;
}
