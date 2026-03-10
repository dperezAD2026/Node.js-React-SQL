-- Script de soporte minimo para validar columnas requeridas
-- Ejecutar en entorno de pruebas antes de produccion

IF COL_LENGTH('ControlObra', 'MaxWip') IS NULL
BEGIN
  ALTER TABLE ControlObra ADD MaxWip INT NULL;
END

IF COL_LENGTH('ControlObra', 'Activo') IS NULL
BEGIN
  ALTER TABLE ControlObra ADD Activo BIT NOT NULL CONSTRAINT DF_ControlObra_Activo DEFAULT(1);
END

IF COL_LENGTH('ActividadObra', 'Usuario') IS NULL
BEGIN
  ALTER TABLE ActividadObra ADD Usuario NVARCHAR(200) NULL;
END

IF COL_LENGTH('ActividadObra', 'FechaEvento') IS NULL
BEGIN
  ALTER TABLE ActividadObra ADD FechaEvento DATETIME2 NULL;
END

IF NOT EXISTS (
  SELECT 1
  FROM sys.indexes
  WHERE name = 'IX_ObrasAD_IdEtapaActual' AND object_id = OBJECT_ID('ObrasAD')
)
BEGIN
  CREATE INDEX IX_ObrasAD_IdEtapaActual ON ObrasAD(IdEtapaActual);
END
