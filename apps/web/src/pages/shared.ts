import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';

import { ApiClient } from '../lib/api-client';
import { msalInstance } from '../lib/auth';
import { useUIStore } from '../store/ui-store';
import type { Casa, Etapa } from '../types/domain';

export function useApiClient(): ApiClient {
  const account = msalInstance?.getActiveAccount() ?? null;
  return useMemo(() => new ApiClient(msalInstance, account), [account]);
}

export function useAppData() {
  const api = useApiClient();
  const filtros = useUIStore((s) => s.filtros);
  const queryClient = useQueryClient();

  const etapasQuery = useQuery({
    queryKey: ['etapas'],
    queryFn: () => api.getEtapas(),
    staleTime: 60_000
  });

  const casasQuery = useQuery({
    queryKey: ['casas', filtros],
    queryFn: () => api.getCasas(filtros, 1, 200)
  });

  const statsQuery = useQuery({
    queryKey: ['stats'],
    queryFn: () => api.getStats(),
    staleTime: 30_000
  });

  const saveMutation = useMutation({
    mutationFn: async ({ payload, id }: { payload: Omit<Casa, 'id' | 'estado'>; id?: number }) =>
      id ? api.updateCasa(id, payload) : api.createCasa(payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['casas'] }),
        queryClient.invalidateQueries({ queryKey: ['stats'] })
      ]);
    }
  });

  const moverMutation = useMutation({
    mutationFn: async ({ id, etapaDestinoId }: { id: number; etapaDestinoId: number }) =>
      api.moverCasa(id, etapaDestinoId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['casas'] }),
        queryClient.invalidateQueries({ queryKey: ['stats'] })
      ]);
    }
  });

  const completarMutation = useMutation({
    mutationFn: async (id: number) => api.completarCasa(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['casas'] }),
        queryClient.invalidateQueries({ queryKey: ['stats'] })
      ]);
    }
  });

  const casas = casasQuery.data?.items ?? [];
  const etapas = etapasQuery.data ?? ([] as Etapa[]);

  const grouped = useMemo(() => {
    return casas.reduce<Record<number, Casa[]>>((acc, casa) => {
      acc[casa.etapaId] = acc[casa.etapaId] ? [...acc[casa.etapaId], casa] : [casa];
      return acc;
    }, {});
  }, [casas]);

  return {
    etapas,
    casas,
    grouped,
    stats: statsQuery.data,
    etapasError: etapasQuery.error instanceof Error ? etapasQuery.error.message : null,
    casasError: casasQuery.error instanceof Error ? casasQuery.error.message : null,
    statsError: statsQuery.error instanceof Error ? statsQuery.error.message : null,
    isLoading: casasQuery.isLoading || etapasQuery.isLoading,
    mutationLoading: saveMutation.isPending || moverMutation.isPending || completarMutation.isPending,
    guardarCasa: async (payload: Omit<Casa, 'id' | 'estado'>, id?: number) => {
      await saveMutation.mutateAsync({ payload, id });
    },
    moverCasa: async (id: number, etapaDestinoId: number) => {
      await moverMutation.mutateAsync({ id, etapaDestinoId });
    },
    completarCasa: async (id: number) => {
      await completarMutation.mutateAsync(id);
    },
    refresh: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['casas'] }),
        queryClient.invalidateQueries({ queryKey: ['stats'] }),
        queryClient.invalidateQueries({ queryKey: ['etapas'] })
      ]);
    }
  };
}
