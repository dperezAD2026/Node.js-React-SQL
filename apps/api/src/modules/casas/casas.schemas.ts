import { z } from 'zod';

export const casasQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(200).default(100),
  proyecto: z.string().optional(),
  modelo: z.string().optional(),
  vendedor: z.string().optional(),
  estado: z.enum(['Pendiente', 'En proceso', 'Retrasado', 'Completado']).optional(),
  search: z.string().optional()
});

export const casaPayloadSchema = z.object({
  lote: z.string().min(1),
  proyecto: z.string().min(1),
  modelo: z.string().min(1),
  comprador: z.string().nullable().optional(),
  vendedor: z.string().nullable().optional(),
  etapaId: z.number().int().positive(),
  avance: z.number().min(0).max(100),
  fechaInicio: z.string().datetime().nullable().optional(),
  fechaFinEsperada: z.string().datetime().nullable().optional(),
  fechaCompletado: z.string().datetime().nullable().optional(),
  observaciones: z.string().nullable().optional()
});

export const moverPayloadSchema = z.object({
  etapaDestinoId: z.number().int().positive()
});
