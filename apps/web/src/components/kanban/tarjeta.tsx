import type { Casa } from '../../types/domain';
import styles from '../../styles/kanban.module.css';

interface Props {
  casa: Casa;
  onClick: (casa: Casa) => void;
  isDragging?: boolean;
}

export function Tarjeta({ casa, onClick, isDragging = false }: Props): JSX.Element {

  return (
    <article
      className={`${styles.tarjeta} ${isDragging ? styles.tarjetaDragging : ''}`}
      onClick={() => {
        if (!isDragging) {
          onClick(casa);
        }
      }}
    >
      <div className={styles.tarjetaTop}>
        <h4>{casa.lote}</h4>
        <span className={`${styles.estadoChip} ${styles[casa.estado.replace(' ', '')]}`}>
          {casa.estado}
        </span>
      </div>
      <p className={styles.subtle}>{casa.modelo}</p>
      <p className={styles.subtle}>{casa.proyecto}</p>
      <p className={styles.subtle}>{casa.vendedor ?? 'Sin vendedor'}</p>
      <div className={styles.avanceRow}>
        <span>Avance</span>
        <strong>{casa.avance}%</strong>
      </div>
      <div className={styles.avanceBar}>
        <span style={{ width: `${Math.max(0, Math.min(100, casa.avance))}%` }} />
      </div>
    </article>
  );
}
