# Avance de Obra - Full Stack Standalone

Sistema web Kanban de Avance de Obra, standalone (sin Power Apps), con frontend React y backend Fastify conectado a Azure SQL.

## Stack
- Monorepo: npm workspaces (compatible con pnpm)
- Frontend: React + TypeScript + Vite + TanStack Query + dnd-kit + MSAL
- Backend: Node.js + TypeScript + Fastify + mssql + Zod
- Auth: Microsoft Entra ID (JWT validado en backend)
- Deploy: Azure Static Web Apps (frontend) + Azure App Service (backend)

## Estructura
- apps/web: interfaz Kanban, dashboard, lista, filtros, panel detalle
- apps/api: API REST, reglas negocio, SQL repositories
- docs: arquitectura, contrato API, mapeo SQL, checklist
- infra: configuracion y scripts Azure

## Reglas de negocio implementadas
- Freezer => estado Pendiente
- Avance 100 => Completado
- Fecha estimada vencida y no completado => Retrasado
- En otro caso => En proceso
- Si obra esta en cola, no puede avanzar a etapa superior
- Validacion WIP por etapa (maxWip)
- Recalculo de estado en cada update/move/completar

## API
- GET /api/etapas
- GET /api/casas
- GET /api/stats
- POST /api/casas
- PATCH /api/casas/:id
- PATCH /api/casas/:id/mover
- PATCH /api/casas/:id/completar

## Comandos
### Instalacion
1. Instalar Node 20+
2. Instalar dependencias:
   - npm install

### Desarrollo
- Backend: npm run dev:api
- Frontend: npm run dev:web
- Ambos: npm run dev

### Calidad
- Lint: npm run lint
- Typecheck: npm run typecheck
- Tests: npm run test
- Build total: npm run build

## Variables de entorno
Copiar .env.example a .env y completar:
- Frontend: VITE_API_BASE_URL, VITE_AZURE_CLIENT_ID, VITE_AZURE_TENANT_ID, VITE_AZURE_REDIRECT_URI
- Backend: PORT, API_CORS_ORIGIN, AZURE_TENANT_ID, AZURE_CLIENT_ID, AZURE_AUDIENCE
- SQL: SQL_SERVER, SQL_DATABASE, SQL_USER, SQL_PASSWORD, SQL_ENCRYPT, SQL_TRUST_CERT

## Azure deploy
1. Crear recursos:
   - Azure SQL (existente)
   - Azure App Service para backend
   - Azure Static Web Apps para frontend
2. Configurar app settings con variables de entorno.
3. Configurar CORS backend con dominio frontend.
4. Configurar Entra ID:
   - App registration frontend (SPA)
   - App registration backend (API)
   - Exponer scope/audience para API
5. Ejecutar script opcional:
   - ./infra/scripts/deploy-azure.ps1 -ResourceGroup rg-avance -WebAppName app-avance-api -StaticWebAppName app-avance-web
6. Configurar dominio custom + HTTPS:
   - Static Web App: Custom domains
   - App Service: Custom domains + TLS/SSL bindings

## CI/CD
- .github/workflows/ci.yml: lint + typecheck + test + build
- .github/workflows/deploy-web.yml: deploy frontend
- .github/workflows/deploy-api.yml: deploy backend

## Fases ejecutadas
- Fase 1: arquitectura y contrato API
- Fase 2: backend SQL con reglas de negocio
- Fase 3: frontend Kanban equivalente
- Fase 4: integracion CRUD frontend-backend
- Fase 5: autenticacion Entra ID y validacion JWT
- Fase 6: artefactos de despliegue Azure y documentacion

## Notas de produccion inicial
- Ajustar nombres exactos de columnas SQL segun entorno real.
- Endurecer autorizacion por rol con claims reales de Entra ID.
- Agregar observabilidad (App Insights) y rate limiting.
