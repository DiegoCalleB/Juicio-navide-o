import { describe, expect, it } from 'vitest';
import { SEGUIDORES_VERIFICADOS, formaStatsPublicas, ultimosSeguidores, type FilaSeguidores } from '@/lib/publicStats';

/**
 * Cifras públicas (/api/stats-public): la elección de la fila vigente de cada red
 * y la forma del JSON que consume el portfolio. Un fallo aquí enseñaría cifras
 * viejas o huecos en una web que no es la nuestra: se fija con tests.
 */
describe('ultimosSeguidores — manda la fila más reciente de cada red', () => {
  const filas: FilaSeguidores[] = [
    { day: '2026-12-26', platform: 'tiktok', followers: 519 },
    { day: '2026-12-28', platform: 'instagram', followers: 103 },
    { day: '2026-12-27', platform: 'instagram', followers: 95 },
    { day: '2026-12-28', platform: 'tiktok', followers: 843 },
  ];

  it('elige el día mayor por plataforma, venga en el orden que venga', () => {
    const r = ultimosSeguidores(filas);
    expect(r.tiktok).toBe(843);
    expect(r.instagram).toBe(103);
    expect(r.actualizadoEl).toBe('2026-12-28');
  });

  it('ignora plataformas ajenas y filas sin conteo', () => {
    const r = ultimosSeguidores([
      { day: '2026-12-29', platform: 'youtube', followers: 9999 },
      { day: '2026-12-29', platform: 'tiktok', followers: null },
      ...filas,
    ]);
    expect(r.tiktok).toBe(843);
    expect(r.actualizadoEl).toBe('2026-12-28');
  });

  it('sin filas cae al último conteo verificado, nunca a un hueco', () => {
    expect(ultimosSeguidores([])).toEqual(SEGUIDORES_VERIFICADOS);
  });

  it('si falta una red, esa cae al respaldo y la marca sale de la que sí está', () => {
    const r = ultimosSeguidores([{ day: '2026-12-29', platform: 'instagram', followers: 110 }]);
    expect(r.instagram).toBe(110);
    expect(r.tiktok).toBe(SEGUIDORES_VERIFICADOS.tiktok);
    expect(r.actualizadoEl).toBe('2026-12-29');
  });
});

describe('formaStatsPublicas — la forma pública del JSON', () => {
  it('expone los contadores, las redes y las dos marcas de tiempo, sin campos de más', () => {
    const r = formaStatsPublicas(
      { portales: 681, familias: 395, peques: 515 },
      { tiktok: 843, instagram: 103, actualizadoEl: '2026-12-28' },
      new Date('2026-12-29T00:00:00.000Z'),
    );
    expect(r).toEqual({
      portales: 681,
      familias: 395,
      peques: 515,
      tiktok: 843,
      instagram: 103,
      redesActualizadoEl: '2026-12-28',
      generadoEl: '2026-12-29T00:00:00.000Z',
    });
  });
});

describe('SEGUIDORES_VERIFICADOS — el respaldo es el conteo verificado del 28-dic-2026', () => {
  it('TikTok 843, Instagram 103, día 2026-12-28', () => {
    expect(SEGUIDORES_VERIFICADOS).toEqual({ tiktok: 843, instagram: 103, actualizadoEl: '2026-12-28' });
  });
});
