import { useState } from 'react';

import { useUIStore } from '../../store/ui-store';
import type { EstadoCasa } from '../../types/domain';
import styles from '../../styles/filtros.module.css';

const estados: EstadoCasa[] = ['Pendiente', 'En proceso', 'Retrasado', 'Completado'];

export function FiltrosBar(): JSX.Element {
  const filtros = useUIStore((s) => s.filtros);
  const setFiltros = useUIStore((s) => s.setFiltros);
  const [local, setLocal] = useState(filtros);

  return (
    <section className={styles.filtros}>
      <strong className={styles.label}>Filtros:</strong>
      <input
        placeholder="Buscar lote u obra"
        value={local.search ?? ''}
        onChange={(e) => setLocal((prev) => ({ ...prev, search: e.target.value || undefined }))}
      />
      <input
        placeholder="Proyecto"
        value={local.proyecto ?? ''}
        onChange={(e) => setLocal((prev) => ({ ...prev, proyecto: e.target.value || undefined }))}
      />
      <input
        placeholder="Modelo"
        value={local.modelo ?? ''}
        onChange={(e) => setLocal((prev) => ({ ...prev, modelo: e.target.value || undefined }))}
      />
      <input
        placeholder="Vendedor"
        value={local.vendedor ?? ''}
        onChange={(e) => setLocal((prev) => ({ ...prev, vendedor: e.target.value || undefined }))}
      />
      <select
        value={local.estado ?? ''}
        onChange={(e) =>
          setLocal((prev) => ({
            ...prev,
            estado: (e.target.value || undefined) as EstadoCasa | undefined
          }))
        }
      >
        <option value="">Todos</option>
        {estados.map((estado) => (
          <option key={estado} value={estado}>
            {estado}
          </option>
        ))}
      </select>
      <button className={styles.apply} onClick={() => setFiltros(local)}>
        Aplicar
      </button>
      <button
        className={styles.clear}
        onClick={() => {
          setLocal({});
          setFiltros({});
        }}
      >
        Limpiar
      </button>
    </section>
  );
}
