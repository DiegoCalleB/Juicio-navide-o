import { describe, expect, it } from 'vitest';
import { claveModoPanel, modoInicialPanel } from '@/lib/modo-panel';

/**
 * El modo con el que nace el compositor del panel de padres: «Con voz» por
 * defecto (decisión del dueño, 2-ene) y la elección guardada de la familia
 * manda sobre el defecto. Aquí se prueba la lógica pura de esa resolución.
 */

describe('modoInicialPanel — el modo al nacer el compositor', () => {
  it('sin elección guardada, nace «Con voz»', () => {
    expect(modoInicialPanel(null)).toBe('voice');
    expect(modoInicialPanel(undefined)).toBe('voice');
  });

  it('la elección guardada manda: quien eligió texto sigue naciendo en texto', () => {
    expect(modoInicialPanel('text')).toBe('text');
  });

  it('la elección guardada de voz también se respeta tal cual', () => {
    expect(modoInicialPanel('voice')).toBe('voice');
  });

  it('un valor que no se reconoce no bloquea el defecto', () => {
    expect(modoInicialPanel('')).toBe('voice');
    expect(modoInicialPanel('VOICE')).toBe('voice');
    expect(modoInicialPanel('texto')).toBe('voice');
  });
});

describe('claveModoPanel — la clave por portal', () => {
  it('sigue el patrón lm-…-<token> de la casa', () => {
    expect(claveModoPanel('abc123')).toBe('lm-modo-abc123');
  });

  it('cada portal tiene la suya: la elección no se cruza entre portales', () => {
    expect(claveModoPanel('uno')).not.toBe(claveModoPanel('dos'));
  });
});
