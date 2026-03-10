# Contrato API

## GET /api/etapas
Response 200
```json
[
  {
    "id": 1,
    "nombre": "Freezer",
    "orden": 1,
    "categoria": "Preconstruccion",
    "maxWip": 20
  }
]
```

## GET /api/casas?page=1&pageSize=100&proyecto=&modelo=&vendedor=&estado=&search=
Response 200
```json
{
  "items": [
    {
      "id": 101,
      "lote": "A-12",
      "proyecto": "Portal Norte",
      "modelo": "M1",
      "comprador": "Cliente Demo",
      "vendedor": "Vendedor 1",
      "etapaId": 2,
      "estado": "En proceso",
      "avance": 45,
      "fechaInicio": "2026-03-01T12:00:00.000Z",
      "fechaFinEsperada": "2026-05-15T12:00:00.000Z",
      "fechaCompletado": null,
      "observaciones": null
    }
  ],
  "total": 1234
}
```

## GET /api/stats
Response 200
```json
{
  "total": 1234,
  "completadas": 320,
  "retrasadas": 75,
  "pendientes": 120,
  "porEtapa": [
    { "etapaId": 1, "etapaNombre": "Freezer", "cantidad": 90 }
  ]
}
```

## POST /api/casas
Request
```json
{
  "lote": "A-13",
  "proyecto": "Portal Norte",
  "modelo": "M2",
  "comprador": null,
  "vendedor": "Vendedor 2",
  "etapaId": 1,
  "avance": 0,
  "fechaInicio": null,
  "fechaFinEsperada": "2026-06-01T12:00:00.000Z",
  "fechaCompletado": null,
  "observaciones": "Nueva obra"
}
```

## PATCH /api/casas/:id
Request igual a POST.

## PATCH /api/casas/:id/mover
Request
```json
{
  "etapaDestinoId": 3
}
```

## PATCH /api/casas/:id/completar
Sin body. Fuerza avance 100 y recalcula estado.
