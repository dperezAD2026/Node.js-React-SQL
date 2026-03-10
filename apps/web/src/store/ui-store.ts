import { create } from 'zustand';

import type { Casa, Filtros } from '../types/domain';

interface UIState {
  filtros: Filtros;
  selectedCasa: Casa | null;
  panelOpen: boolean;
  setFiltros: (filtros: Filtros) => void;
  selectCasa: (casa: Casa | null) => void;
  setPanelOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  filtros: {},
  selectedCasa: null,
  panelOpen: false,
  setFiltros: (filtros) => set({ filtros }),
  selectCasa: (selectedCasa) => set({ selectedCasa, panelOpen: !!selectedCasa }),
  setPanelOpen: (panelOpen) => set({ panelOpen })
}));
