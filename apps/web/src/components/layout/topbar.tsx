import { Link, NavLink } from 'react-router-dom';

import styles from '../../styles/topbar.module.css';

export function Topbar(): JSX.Element {
  return (
    <header className={styles.topbar}>
      <div className={styles.brandBlock}>
        <div className={styles.logo}>▦</div>
        <div>
          <Link to="/" className={styles.brand}>
            ConstruTrack
          </Link>
          <p className={styles.tagline}>Sistema de Seguimiento</p>
        </div>
      </div>
      <nav className={styles.nav}>
        <NavLink to="/" end>
          Tablero Kanban
        </NavLink>
        <NavLink to="/lista">Reportes</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </nav>
    </header>
  );
}
