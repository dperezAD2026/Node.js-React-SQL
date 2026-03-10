import { getSqlPool } from '../../db/sql.js';
import { selectEtapasSql } from '../../db/queries/etapas.sql.js';
import type { Etapa } from '../../shared/types.js';

interface EtapaRow {
  id: number | string;
  nombre: string;
  orden: number | string;
  categoria: string;
  maxWip: number | string | null;
}

export class EtapasRepository {
  async findAll(): Promise<Etapa[]> {
    const pool = await getSqlPool();
    const result = await pool.request().query(selectEtapasSql);

    return (result.recordset as EtapaRow[]).map((row) => ({
      id: Number(row.id),
      nombre: String(row.nombre),
      orden: Number(row.orden),
      categoria: String(row.categoria),
      maxWip: row.maxWip == null ? null : Number(row.maxWip)
    }));
  }
}
