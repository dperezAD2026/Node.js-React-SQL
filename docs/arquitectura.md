# Arquitectura Avance de Obra

## Vista general
- Monorepo con pnpm workspaces.
- apps/web: SPA React + TypeScript + Vite.
- apps/api: API REST Fastify + TypeScript.
- Azure SQL como fuente de verdad (ObrasAD, ControlObra, ActividadObra).
- Autenticacion Microsoft Entra ID con JWT validado en backend.

## Flujo
1. Usuario inicia sesion en frontend con MSAL.
2. Frontend obtiene access token y llama API.
3. API valida JWT (issuer, audience, firma JWKS).
4. API aplica reglas de negocio (estado/WIP) en servidor.
5. API persiste en Azure SQL y responde al frontend.

## Modulos backend
- etapas: catalogo de columnas Kanban.
- casas: CRUD, mover etapa, completar y reglas negocio.
- estadisticas: metricas dashboard.

## Principios aplicados
- Tipado fuerte compartido por dominio en cada app.
- Reglas centrales en backend.
- Manejo de errores centralizado.
- Paginacion para volumen alto.
