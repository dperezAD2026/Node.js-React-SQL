export const selectCasasPagedSql = `
WITH Base AS (
  SELECT
    OA.IdObra AS id,
    OA.Lote AS lote,
    OA.Proyecto AS proyecto,
    OA.Modelo AS modelo,
    OA.Comprador AS comprador,
    OA.Vendedor AS vendedor,
    OA.IdEtapaActual AS etapaId,
    OA.Estado AS estado,
    OA.Avance AS avance,
    OA.FechaInicio AS fechaInicio,
    OA.FechaFinEsperada AS fechaFinEsperada,
    OA.FechaCompletado AS fechaCompletado,
    OA.Observaciones AS observaciones,
    COUNT(1) OVER() AS total
  FROM ObrasAD OA
  WHERE
    (@proyecto IS NULL OR OA.Proyecto = @proyecto) AND
    (@modelo IS NULL OR OA.Modelo = @modelo) AND
    (@vendedor IS NULL OR OA.Vendedor = @vendedor) AND
    (@estado IS NULL OR OA.Estado = @estado) AND
    (
      @search IS NULL OR
      OA.Lote LIKE CONCAT('%', @search, '%') OR
      OA.IdObra LIKE CONCAT('%', @search, '%')
    )
)
SELECT
  id,
  lote,
  proyecto,
  modelo,
  comprador,
  vendedor,
  etapaId,
  estado,
  avance,
  fechaInicio,
  fechaFinEsperada,
  fechaCompletado,
  observaciones,
  total
FROM Base
ORDER BY id DESC
OFFSET @offset ROWS
FETCH NEXT @pageSize ROWS ONLY;
`;

export const insertCasaSql = `
INSERT INTO ObrasAD (
  Lote,
  Proyecto,
  Modelo,
  Comprador,
  Vendedor,
  IdEtapaActual,
  Estado,
  Avance,
  FechaInicio,
  FechaFinEsperada,
  FechaCompletado,
  Observaciones
)
OUTPUT INSERTED.IdObra AS id
VALUES (
  @lote,
  @proyecto,
  @modelo,
  @comprador,
  @vendedor,
  @etapaId,
  @estado,
  @avance,
  @fechaInicio,
  @fechaFinEsperada,
  @fechaCompletado,
  @observaciones
);
`;

export const updateCasaSql = `
UPDATE ObrasAD
SET
  Lote = @lote,
  Proyecto = @proyecto,
  Modelo = @modelo,
  Comprador = @comprador,
  Vendedor = @vendedor,
  IdEtapaActual = @etapaId,
  Estado = @estado,
  Avance = @avance,
  FechaInicio = @fechaInicio,
  FechaFinEsperada = @fechaFinEsperada,
  FechaCompletado = @fechaCompletado,
  Observaciones = @observaciones
WHERE IdObra = @id;
`;

export const selectCasaByIdSql = `
SELECT
  OA.IdObra AS id,
  OA.Lote AS lote,
  OA.Proyecto AS proyecto,
  OA.Modelo AS modelo,
  OA.Comprador AS comprador,
  OA.Vendedor AS vendedor,
  OA.IdEtapaActual AS etapaId,
  OA.Estado AS estado,
  OA.Avance AS avance,
  OA.FechaInicio AS fechaInicio,
  OA.FechaFinEsperada AS fechaFinEsperada,
  OA.FechaCompletado AS fechaCompletado,
  OA.Observaciones AS observaciones
FROM ObrasAD OA
WHERE OA.IdObra = @id;
`;

export const insertActividadSql = `
INSERT INTO ActividadObra (
  IdObra,
  IdEtapa,
  Evento,
  FechaEvento,
  Usuario
)
VALUES (
  @idObra,
  @idEtapa,
  @evento,
  SYSUTCDATETIME(),
  @usuario
);
`;
