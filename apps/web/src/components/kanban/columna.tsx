import { Draggable, Droppable } from '@hello-pangea/dnd';

import type { Casa, Etapa } from '../../types/domain';
import styles from '../../styles/kanban.module.css';

import { Tarjeta } from './tarjeta';

interface Props {
  etapa: Etapa;
  casas: Casa[];
  onSelectCasa: (casa: Casa) => void;
}

export function ColumnaKanban({ etapa, casas, onSelectCasa }: Props): JSX.Element {
  return (
    <Droppable droppableId={`etapa-${etapa.id}`}>
      {(dropProvided, dropSnapshot) => (
        <section
          ref={dropProvided.innerRef}
          {...dropProvided.droppableProps}
          className={`${styles.columna} ${dropSnapshot.isDraggingOver ? styles.columnaActiva : ''}`}
        >
          <header className={styles.columnaHeader}>
            <h3>{etapa.nombre}</h3>
            <span className={styles.wip}>
              {casas.length}/{etapa.maxWip ?? '-'}
            </span>
          </header>
          <div className={styles.listaTarjetas}>
            {casas.map((casa, index) => (
              <Draggable key={casa.id} draggableId={`casa-${casa.id}`} index={index}>
                {(dragProvided, dragSnapshot) => (
                  <div
                    ref={dragProvided.innerRef}
                    {...dragProvided.draggableProps}
                    {...dragProvided.dragHandleProps}
                  >
                    <Tarjeta casa={casa} onClick={onSelectCasa} isDragging={dragSnapshot.isDragging} />
                  </div>
                )}
              </Draggable>
            ))}
            {dropProvided.placeholder}
          </div>
        </section>
      )}
    </Droppable>
  );
}
