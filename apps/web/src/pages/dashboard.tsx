import styles from '../styles/dashboard.module.css';

import { useAppData } from './shared';

export function DashboardPage(): JSX.Element {
  const { stats } = useAppData();

  return (
    <main className={styles.wrapper}>
      <h2>Dashboard</h2>
      <section className={styles.cards}>
        <article>
          <h3>Total</h3>
          <p>{stats?.total ?? 0}</p>
        </article>
        <article>
          <h3>Completadas</h3>
          <p>{stats?.completadas ?? 0}</p>
        </article>
        <article>
          <h3>Retrasadas</h3>
          <p>{stats?.retrasadas ?? 0}</p>
        </article>
        <article>
          <h3>Pendientes</h3>
          <p>{stats?.pendientes ?? 0}</p>
        </article>
      </section>
      <section className={styles.distribucion}>
        {(stats?.porEtapa ?? []).map((item) => (
          <div key={item.etapaId} className={styles.row}>
            <span>{item.etapaNombre}</span>
            <progress value={item.cantidad} max={stats?.total || 1} />
            <strong>{item.cantidad}</strong>
          </div>
        ))}
      </section>
    </main>
  );
}
