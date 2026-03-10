import { getSqlPool } from '../../db/sql.js';
import type { Stats } from '../../shared/types.js';

interface EtapaStatsRow {
  etapaId: number | string;
  etapaNombre: string;
  cantidad: number | string;
}

export class EstadisticasRepository {
  async getStats(): Promise<Stats> {
    const pool = await getSqlPool();

    const resumen = await pool.request().query(`
      SELECT
        COUNT(1) AS total,
        SUM(CASE WHEN Estado = 'Completado' THEN 1 ELSE 0 END) AS completadas,
        SUM(CASE WHEN Estado = 'Retrasado' THEN 1 ELSE 0 END) AS retrasadas,
        SUM(CASE WHEN Estado = 'Pendiente' THEN 1 ELSE 0 END) AS pendientes
      FROM ObrasAD
    `);

    const porEtapa = await pool.request().query(`
      SELECT
        CO.IdControlObra AS etapaId,
        CO.Descripcion AS etapaNombre,
        COUNT(OA.IdObra) AS cantidad
      FROM ControlObra CO
      LEFT JOIN ObrasAD OA ON OA.IdEtapaActual = CO.IdControlObra
      WHERE CO.Activo = 1
      GROUP BY CO.IdControlObra, CO.Descripcion
      ORDER BY CO.IdControlObra ASC
    `);

    return {
      total: Number(resumen.recordset[0].total ?? 0),
      completadas: Number(resumen.recordset[0].completadas ?? 0),
      retrasadas: Number(resumen.recordset[0].retrasadas ?? 0),
      pendientes: Number(resumen.recordset[0].pendientes ?? 0),
      porEtapa: (porEtapa.recordset as EtapaStatsRow[]).map((r) => ({
        etapaId: Number(r.etapaId),
        etapaNombre: String(r.etapaNombre),
        cantidad: Number(r.cantidad)
      }))
    };
  }
}
