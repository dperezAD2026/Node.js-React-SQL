import { describe, expect, it } from 'vitest';

import { calcularEstado, validarWipMovimiento } from '../src/modules/casas/casas.rules.js';

describe('casas.rules', () => {
  it('marca Freezer como Pendiente', () => {
    expect(calcularEstado({ avance: 30, fechaFinEsperada: null }, 'Freezer')).toBe('Pendiente');
  });

  it('marca avance 100 como Completado', () => {
    expect(calcularEstado({ avance: 100, fechaFinEsperada: null }, 'Acabados')).toBe('Completado');
  });

  it('marca vencido como Retrasado', () => {
    expect(
      calcularEstado(
        { avance: 80, fechaFinEsperada: new Date(Date.now() - 86_400_000).toISOString() },
        'Acabados'
      )
    ).toBe('Retrasado');
  });

  it('lanza error si está en cola y quiere subir etapa', () => {
    expect(() =>
      validarWipMovimiento(
        { id: 1, nombre: 'A', orden: 1, categoria: 'X', maxWip: 5 },
        { id: 2, nombre: 'B', orden: 2, categoria: 'X', maxWip: 5 },
        1,
        true
      )
    ).toThrow(/cola/);
  });
});
