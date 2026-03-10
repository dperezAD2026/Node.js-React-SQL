import { useMemo, useState } from 'react';

import type { Casa, Etapa } from '../../types/domain';
import styles from '../../styles/panel.module.css';

interface Props {
  etapas: Etapa[];
  casa: Casa | null;
  onClose: () => void;
  onSave: (payload: Omit<Casa, 'id' | 'estado'>, id?: number) => Promise<void>;
  onCompletar: (id: number) => Promise<void>;
}

const emptyCasa: Omit<Casa, 'id' | 'estado'> = {
  lote: '',
  proyecto: '',
  modelo: '',
  comprador: null,
  vendedor: null,
  etapaId: 0,
  avance: 0,
  fechaInicio: null,
  fechaFinEsperada: null,
  fechaCompletado: null,
  observaciones: null
};

export function PanelDetalle({ etapas, casa, onClose, onSave, onCompletar }: Props): JSX.Element {
  const [working, setWorking] = useState(false);

  const [form, setForm] = useState<Omit<Casa, 'id' | 'estado'>>(
    casa
      ? {
          lote: casa.lote,
          proyecto: casa.proyecto,
          modelo: casa.modelo,
          comprador: casa.comprador,
          vendedor: casa.vendedor,
          etapaId: casa.etapaId,
          avance: casa.avance,
          fechaInicio: casa.fechaInicio,
          fechaFinEsperada: casa.fechaFinEsperada,
          fechaCompletado: casa.fechaCompletado,
          observaciones: casa.observaciones
        }
      : { ...emptyCasa, etapaId: etapas[0]?.id ?? 0 }
  );

  const title = useMemo(() => (casa ? `Editar ${casa.lote}` : 'Nueva obra'), [casa]);

  return (
    <aside className={styles.panel}>
      <header className={styles.header}>
        <h3>{title}</h3>
        <button onClick={onClose}>Cerrar</button>
      </header>

      <label>Lote</label>
      <input value={form.lote} onChange={(e) => setForm({ ...form, lote: e.target.value })} />

      <label>Proyecto</label>
      <input value={form.proyecto} onChange={(e) => setForm({ ...form, proyecto: e.target.value })} />

      <label>Modelo</label>
      <input value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} />

      <label>Comprador</label>
      <input
        value={form.comprador ?? ''}
        onChange={(e) => setForm({ ...form, comprador: e.target.value || null })}
      />

      <label>Vendedor</label>
      <input
        value={form.vendedor ?? ''}
        onChange={(e) => setForm({ ...form, vendedor: e.target.value || null })}
      />

      <label>Etapa</label>
      <select
        value={form.etapaId}
        onChange={(e) => setForm({ ...form, etapaId: Number(e.target.value) })}
      >
        {etapas.map((etapa) => (
          <option key={etapa.id} value={etapa.id}>
            {etapa.nombre}
          </option>
        ))}
      </select>

      <label>Avance</label>
      <input
        type="number"
        min={0}
        max={100}
        value={form.avance}
        onChange={(e) => setForm({ ...form, avance: Number(e.target.value) })}
      />

      <label>Fecha fin esperada</label>
      <input
        type="datetime-local"
        value={form.fechaFinEsperada ? form.fechaFinEsperada.slice(0, 16) : ''}
        onChange={(e) =>
          setForm({
            ...form,
            fechaFinEsperada: e.target.value ? new Date(e.target.value).toISOString() : null
          })
        }
      />

      <label>Observaciones</label>
      <textarea
        rows={4}
        value={form.observaciones ?? ''}
        onChange={(e) => setForm({ ...form, observaciones: e.target.value || null })}
      />

      <div className={styles.actions}>
        <button
          disabled={working}
          onClick={async () => {
            setWorking(true);
            await onSave(form, casa?.id);
            setWorking(false);
          }}
        >
          Guardar
        </button>
        {casa && (
          <button
            disabled={working}
            onClick={async () => {
              setWorking(true);
              await onCompletar(casa.id);
              setWorking(false);
            }}
          >
            Completar
          </button>
        )}
      </div>
    </aside>
  );
}
