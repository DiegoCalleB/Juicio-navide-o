import { describe, expect, it } from 'vitest';
import { conectadosAhora, historialDesde, idValido } from '@/lib/presence';

// En las pruebas unitarias no hay SUPABASE_SECRET_KEY: simula una base de datos inaccesible.
describe('presencia: degrada sin romper /metricas', () => {
  it('historialDesde devuelve lista vacía si no hay acceso a la base de datos', async () => {
    await expect(historialDesde('2026-01-01T00:00:00Z')).resolves.toEqual([]);
  });
  it('conectadosAhora devuelve 0 si no hay acceso a la base de datos', async () => {
    await expect(conectadosAhora()).resolves.toBe(0);
  });
  it('idValido solo acepta identificadores aleatorios de 12 a 40 caracteres a-z0-9', () => {
    expect(idValido('abcdef123456')).toBe(true);
    expect(idValido('ABCDEF123456')).toBe(false);
    expect(idValido('corto')).toBe(false);
    expect(idValido('a'.repeat(41))).toBe(false);
    expect(idValido(undefined)).toBe(false);
  });
});
