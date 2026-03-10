import { DragDropContext, type DropResult } from '@hello-pangea/dnd';
import { useMemo } from 'react';

import { ColumnaKanban } from '../components/kanban/columna';
import { PanelDetalle } from '../components/kanban/panel-detalle';
import { useAppData } from '../pages/shared';
import { useUIStore } from '../store/ui-store';
import styles from '../styles/kanban.module.css';

export function KanbanPage(): JSX.Element {
  const {
    etapas,
    casas,
    grouped,
    guardarCasa,
    completarCasa,
    moverCasa,
    refresh,
    isLoading,
    mutationLoading,
    etapasError,
    casasError,
    statsError
  } = useAppData();

  const panelOpen = useUIStore((s) => s.panelOpen);
  const selectedCasa = useUIStore((s) => s.selectedCasa);
  const setPanelOpen = useUIStore((s) => s.setPanelOpen);
  const selectCasa = useUIStore((s) => s.selectCasa);

  const categorias = useMemo(() => {
    return Array.from(new Set(etapas.map((e) => e.categoria)));
  }, [etapas]);

  const pendientes = casas.filter((c) => c.estado === 'Pendiente').length;
  const enProceso = casas.filter((c) => c.estado === 'En proceso').length;
  const retrasadas = casas.filter((c) => c.estado === 'Retrasado').length;
  const completadas = casas.filter((c) => c.estado === 'Completado').length;

  const onDragEnd = async (result: DropResult): Promise<void> => {
    const { destination, source, draggableId } = result;

    if (!destination) {
      return;
    }

    if (destination.droppableId === source.droppableId) {
      return;
    }

    const etapaDestinoId = Number(destination.droppableId.replace('etapa-', ''));
    const casaId = Number(draggableId.replace('casa-', ''));

    if (Number.isNaN(etapaDestinoId) || Number.isNaN(casaId)) {
      return;
    }

    await moverCasa(casaId, etapaDestinoId);
  };

  return (
    <main className={styles.wrapper}>
      <section className={styles.hero}>
        <div>
          <h1>Tablero de Construcción</h1>
          <p>Seguimiento de avance por etapas</p>
        </div>
        <div className={styles.actions}>
          <button className={styles.sync} onClick={() => refresh()}>
            Sincronizar
          </button>
          <button className={styles.create} onClick={() => setPanelOpen(true)}>
            + Registrar Casa
          </button>
        </div>
      </section>

      <section className={styles.kpis}>
        <article>
          <span>Total Casas</span>
          <strong>{casas.length}</strong>
        </article>
        <article>
          <span>En Proceso</span>
          <strong>{enProceso}</strong>
        </article>
        <article>
          <span>Retrasadas</span>
          <strong>{retrasadas}</strong>
        </article>
        <article>
          <span>Completadas</span>
          <strong>{completadas}</strong>
        </article>
        <article>
          <span>Pendientes</span>
          <strong>{pendientes}</strong>
        </article>
      </section>

      {(isLoading || mutationLoading) && <p className={styles.loading}>Cargando...</p>}
      {(etapasError || casasError || statsError) && (
        <p className={styles.error}>
          Error API: {[etapasError, casasError, statsError].filter(Boolean).join(' | ')}
        </p>
      )}

      <section className={styles.boardViewport}>
        <DragDropContext onDragEnd={onDragEnd}>
          <div className={styles.categoriesRail}>
            {categorias.map((categoria) => {
              const cols = etapas.filter((e) => e.categoria === categoria);

              return (
                <section key={categoria} className={styles.categorySection}>
                  <div className={styles.categoryHeader}>
                    <h2>{categoria.toUpperCase()}</h2>
                    <span>({cols.length} etapas)</span>
                  </div>
                  <div className={styles.grid}>
                    {cols.map((etapa) => (
                      <ColumnaKanban
                        key={etapa.id}
                        etapa={etapa}
                        casas={grouped[etapa.id] ?? []}
                        onSelectCasa={selectCasa}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </DragDropContext>

        <footer className={styles.footer}>Total registros cargados: {casas.length}</footer>
      </section>

      {panelOpen && (
        <PanelDetalle
          etapas={etapas}
          casa={selectedCasa}
          onClose={() => {
            setPanelOpen(false);
            selectCasa(null);
          }}
          onSave={guardarCasa}
          onCompletar={completarCasa}
        />
      )}
    </main>
  );
}
