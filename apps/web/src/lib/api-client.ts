import type { AccountInfo, PublicClientApplication } from '@azure/msal-browser';

import type { Casa, CasaListResponse, Etapa, Filtros, Stats } from '../types/domain';

const API_BASE =
  typeof import.meta.env.VITE_API_BASE_URL === 'string' &&
  import.meta.env.VITE_API_BASE_URL.length > 0
    ? import.meta.env.VITE_API_BASE_URL
    : 'http://localhost:4000';

const buildQuery = (filtros: Filtros, page = 1, pageSize = 100): string => {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (filtros.proyecto) params.set('proyecto', filtros.proyecto);
  if (filtros.modelo) params.set('modelo', filtros.modelo);
  if (filtros.vendedor) params.set('vendedor', filtros.vendedor);
  if (filtros.estado) params.set('estado', filtros.estado);
  if (filtros.search) params.set('search', filtros.search);
  return params.toString();
};

export class ApiClient {
  constructor(
    private readonly msal: PublicClientApplication | null,
    private readonly account: AccountInfo | null
  ) {}

  private async token(): Promise<string | null> {
    if (!this.account || !this.msal) {
      return null;
    }

    const result = await this.msal.acquireTokenSilent({
      account: this.account,
      scopes: [import.meta.env.VITE_AZURE_CLIENT_ID]
    });

    return result.accessToken;
  }

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    const accessToken = await this.token();
    const response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...(init?.headers ?? {})
      }
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => ({}))) as { message?: string };
      throw new Error(payload.message ?? 'Error de API');
    }

    return response.json() as Promise<T>;
  }

  getEtapas(): Promise<Etapa[]> {
    return this.request<Etapa[]>('/api/etapas');
  }

  getCasas(filtros: Filtros, page = 1, pageSize = 100): Promise<CasaListResponse> {
    return this.request<CasaListResponse>(`/api/casas?${buildQuery(filtros, page, pageSize)}`);
  }

  getStats(): Promise<Stats> {
    return this.request<Stats>('/api/stats');
  }

  createCasa(payload: Omit<Casa, 'id' | 'estado'>): Promise<Casa> {
    return this.request<Casa>('/api/casas', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  updateCasa(id: number, payload: Omit<Casa, 'id' | 'estado'>): Promise<Casa> {
    return this.request<Casa>(`/api/casas/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    });
  }

  moverCasa(id: number, etapaDestinoId: number): Promise<Casa> {
    return this.request<Casa>(`/api/casas/${id}/mover`, {
      method: 'PATCH',
      body: JSON.stringify({ etapaDestinoId })
    });
  }

  completarCasa(id: number): Promise<Casa> {
    return this.request<Casa>(`/api/casas/${id}/completar`, {
      method: 'PATCH'
    });
  }
}
