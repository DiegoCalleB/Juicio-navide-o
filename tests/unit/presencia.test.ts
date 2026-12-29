import { describe, expect, it } from 'vitest';
import { estadoPresencia } from '@/lib/presencia';

describe('estadoPresencia (V10: la presencia distingue los tres estados)', () => {
  it('abierto manda sobre todo lo demás', () => {
    expect(estadoPresencia({ online: true, openedAt: '2026-12-29T10:00:00Z', visitedAt: '2026-12-29T09:00:00Z' })).toBe('abierto');
    expect(estadoPresencia({ online: false, openedAt: '2026-12-29T10:00:00Z' })).toBe('abierto');
  });

  it('dentro y sin abrir: está en el portal ahora', () => {
    expect(estadoPresencia({ online: true, visitedAt: '2026-12-29T09:00:00Z' })).toBe('dentro-sin-abrir');
    expect(estadoPresencia({ online: true })).toBe('dentro-sin-abrir');
  });

  it('entró y se fue sin abrir: queda la hora de la visita', () => {
    expect(estadoPresencia({ online: false, visitedAt: '2026-12-29T09:00:00Z' })).toBe('entro-sin-abrir');
  });

  it('sin visita ni apertura: aún no ha llegado', () => {
    expect(estadoPresencia({ online: false })).toBe('sin-llegar');
  });
});
