import { useMemo } from 'react';

import { useAppData } from './shared';
import styles from '../styles/lista.module.css';

export function ListaPage(): JSX.Element {
  const { etapas, grouped, isLoading } = useAppData();

  const rows = useMemo(() => {
    return etapas.flatMap((etapa) => (grouped[etapa.id] ?? []).map((casa) => ({ etapa, casa })));
  }, [etapas, grouped]);

  return (
    <main className={styles.wrapper}>
      <h2>Vista Lista</h2>
      {isLoading && <p>Cargando...</p>}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Etapa</th>
            <th>Lote</th>
            <th>Proyecto</th>
            <th>Modelo</th>
            <th>Estado</th>
            <th>Avance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ etapa, casa }) => (
            <tr key={casa.id}>
              <td>{etapa.nombre}</td>
              <td>{casa.lote}</td>
              <td>{casa.proyecto}</td>
              <td>{casa.modelo}</td>
              <td>{casa.estado}</td>
              <td>{casa.avance}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
