import {
  insertActividadSql,
  insertCasaSql,
  selectCasaByIdSql,
  selectCasasPagedSql,
  updateCasaSql
} from '../../db/queries/casas.sql.js';
import { getSqlPool, sql } from '../../db/sql.js';
import type { Casa, CasaFilters, CasaListResult } from '../../shared/types.js';

const mapCasa = (row: Record<string, unknown>): Casa => ({
  id: Number(row.id),
  lote: String(row.lote),
  proyecto: String(row.proyecto),
  modelo: String(row.modelo),
  comprador: row.comprador as string | null,
  vendedor: row.vendedor as string | null,
  etapaId: Number(row.etapaId),
  estado: row.estado as Casa['estado'],
  avance: Number(row.avance),
  fechaInicio: row.fechaInicio ? new Date(String(row.fechaInicio)).toISOString() : null,
  fechaFinEsperada: row.fechaFinEsperada ? new Date(String(row.fechaFinEsperada)).toISOString() : null,
  fechaCompletado: row.fechaCompletado ? new Date(String(row.fechaCompletado)).toISOString() : null,
  observaciones: row.observaciones as string | null
});

export class CasasRepository {
  async findAll(filters: CasaFilters): Promise<CasaListResult> {
    const pool = await getSqlPool();
    const offset = (filters.page - 1) * filters.pageSize;

    const result = await pool
      .request()
      .input('offset', sql.Int, offset)
      .input('pageSize', sql.Int, filters.pageSize)
      .input('proyecto', sql.NVarChar, filters.proyecto ?? null)
      .input('modelo', sql.NVarChar, filters.modelo ?? null)
      .input('vendedor', sql.NVarChar, filters.vendedor ?? null)
      .input('estado', sql.NVarChar, filters.estado ?? null)
      .input('search', sql.NVarChar, filters.search ?? null)
      .query(selectCasasPagedSql);

    const items = result.recordset.map(mapCasa);
    const total = result.recordset.length ? Number(result.recordset[0].total) : 0;

    return { items, total };
  }

  async findById(id: number): Promise<Casa | null> {
    const pool = await getSqlPool();
    const result = await pool.request().input('id', sql.Int, id).query(selectCasaByIdSql);

    if (!result.recordset.length) {
      return null;
    }

    return mapCasa(result.recordset[0]);
  }

  async create(casa: Casa): Promise<number> {
    const pool = await getSqlPool();
    const result = await pool
      .request()
      .input('lote', sql.NVarChar, casa.lote)
      .input('proyecto', sql.NVarChar, casa.proyecto)
      .input('modelo', sql.NVarChar, casa.modelo)
      .input('comprador', sql.NVarChar, casa.comprador)
      .input('vendedor', sql.NVarChar, casa.vendedor)
      .input('etapaId', sql.Int, casa.etapaId)
      .input('estado', sql.NVarChar, casa.estado)
      .input('avance', sql.Decimal(5, 2), casa.avance)
      .input('fechaInicio', sql.DateTime2, casa.fechaInicio)
      .input('fechaFinEsperada', sql.DateTime2, casa.fechaFinEsperada)
      .input('fechaCompletado', sql.DateTime2, casa.fechaCompletado)
      .input('observaciones', sql.NVarChar, casa.observaciones)
      .query(insertCasaSql);

    return Number(result.recordset[0].id);
  }

  async update(casa: Casa): Promise<void> {
    const pool = await getSqlPool();
    await pool
      .request()
      .input('id', sql.Int, casa.id)
      .input('lote', sql.NVarChar, casa.lote)
      .input('proyecto', sql.NVarChar, casa.proyecto)
      .input('modelo', sql.NVarChar, casa.modelo)
      .input('comprador', sql.NVarChar, casa.comprador)
      .input('vendedor', sql.NVarChar, casa.vendedor)
      .input('etapaId', sql.Int, casa.etapaId)
      .input('estado', sql.NVarChar, casa.estado)
      .input('avance', sql.Decimal(5, 2), casa.avance)
      .input('fechaInicio', sql.DateTime2, casa.fechaInicio)
      .input('fechaFinEsperada', sql.DateTime2, casa.fechaFinEsperada)
      .input('fechaCompletado', sql.DateTime2, casa.fechaCompletado)
      .input('observaciones', sql.NVarChar, casa.observaciones)
      .query(updateCasaSql);
  }

  async countByEtapa(etapaId: number): Promise<number> {
    const pool = await getSqlPool();
    const result = await pool
      .request()
      .input('etapaId', sql.Int, etapaId)
      .query('SELECT COUNT(1) AS cantidad FROM ObrasAD WHERE IdEtapaActual = @etapaId');
    return Number(result.recordset[0].cantidad);
  }

  async registrarActividad(
    idObra: number,
    idEtapa: number,
    evento: string,
    usuario: string
  ): Promise<void> {
    const pool = await getSqlPool();
    await pool
      .request()
      .input('idObra', sql.Int, idObra)
      .input('idEtapa', sql.Int, idEtapa)
      .input('evento', sql.NVarChar, evento)
      .input('usuario', sql.NVarChar, usuario)
      .query(insertActividadSql);
  }
}
