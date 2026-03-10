# Mapeo SQL a dominio

## Tabla ControlObra -> Etapa
- IdControlObra -> Etapa.id
- Descripcion -> Etapa.nombre
- Orden -> Etapa.orden
- Categoria -> Etapa.categoria
- MaxWip -> Etapa.maxWip

## Tabla ObrasAD -> Casa
- IdObra -> Casa.id
- Lote -> Casa.lote
- Proyecto -> Casa.proyecto
- Modelo -> Casa.modelo
- Comprador -> Casa.comprador
- Vendedor -> Casa.vendedor
- IdEtapaActual -> Casa.etapaId
- Estado -> Casa.estado
- Avance -> Casa.avance
- FechaInicio -> Casa.fechaInicio
- FechaFinEsperada -> Casa.fechaFinEsperada
- FechaCompletado -> Casa.fechaCompletado
- Observaciones -> Casa.observaciones

## Tabla ActividadObra
- IdObra -> actividad por casa
- IdEtapa -> etapa vinculada
- Evento -> UPDATE/MOVE/COMPLETE
- FechaEvento -> timestamp UTC
- Usuario -> actor
