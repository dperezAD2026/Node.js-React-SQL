export const selectEtapasSql = `
SELECT
  CO.IdControlObra AS id,
  CO.Descripcion AS nombre,
  CO.Orden AS orden,
  CO.Categoria AS categoria,
  CO.MaxWip AS maxWip
FROM ControlObra CO
WHERE CO.Activo = 1
ORDER BY CO.Orden ASC;
`;
