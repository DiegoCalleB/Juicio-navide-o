import { describe, expect, it } from 'vitest';
import {
  DEMO_KEEP_MESSAGES,
  DEMO_SESSIONS,
  DEMO_TRIM_THRESHOLD,
  DEMO_VISIBLE_MESSAGES,
  demoClientLabel,
  isDemoSession,
  sliceVisible,
  trimCount,
} from '@/lib/demo';

/**
 * Demo pública de doble vista: la sesión fija de la URL es la única llave de
 * entrada (una sesión inventada no debe resolver ningún portal) y la ventana
 * visible + el recorte son lo que impide que la sala acumule mensajes de
 * visitantes para siempre. Un fallo aquí abriría la demo a sesiones falsas o
 * dejaría crecer la sala sin fin.
 */
describe('isDemoSession — solo las sesiones de la lista existen', () => {
  it('acepta las sesiones conocidas', () => {
    for (const s of DEMO_SESSIONS) expect(isDemoSession(s)).toBe(true);
    expect(isDemoSession('portfolio')).toBe(true);
  });

  it('rechaza cualquier otra cosa, incluidas variantes tramposas', () => {
    for (const s of ['', 'Portfolio', 'PORTFOLIO', 'portfolio2', 'admin', '../portfolio', 'portfolio/..', 'demo']) {
      expect(isDemoSession(s)).toBe(false);
    }
  });
});

describe('demoClientLabel — la etiqueta del cliente nunca parece un token', () => {
  it('es legible y no cumple el formato de token de portal (43 caracteres)', () => {
    const label = demoClientLabel('portfolio');
    expect(label).toBe('demo-portfolio');
    expect(label).not.toMatch(/^[A-Za-z0-9_-]{43}$/);
  });
});

describe('sliceVisible — la ventana de la demo son los últimos mensajes', () => {
  it('con pocos mensajes los devuelve todos, en orden y sin mutar', () => {
    const items = [1, 2, 3];
    const out = sliceVisible(items);
    expect(out).toEqual([1, 2, 3]);
    expect(out).not.toBe(items);
    expect(items).toEqual([1, 2, 3]);
  });

  it('con más de la ventana, conserva exactamente los últimos', () => {
    const items = Array.from({ length: DEMO_VISIBLE_MESSAGES + 5 }, (_, i) => i);
    const out = sliceVisible(items);
    expect(out).toHaveLength(DEMO_VISIBLE_MESSAGES);
    expect(out[0]).toBe(5);
    expect(out[out.length - 1]).toBe(DEMO_VISIBLE_MESSAGES + 4);
  });

  it('respeta un máximo a medida', () => {
    expect(sliceVisible([1, 2, 3, 4], 2)).toEqual([3, 4]);
    expect(sliceVisible([], 2)).toEqual([]);
  });
});

describe('trimCount — el recorte solo actúa al pasar el umbral', () => {
  it('por debajo o en el umbral no se borra nada', () => {
    expect(trimCount(0)).toBe(0);
    expect(trimCount(DEMO_KEEP_MESSAGES)).toBe(0);
    expect(trimCount(DEMO_TRIM_THRESHOLD)).toBe(0);
  });

  it('por encima del umbral sobran los más antiguos hasta dejar los que se conservan', () => {
    expect(trimCount(DEMO_TRIM_THRESHOLD + 1)).toBe(DEMO_TRIM_THRESHOLD + 1 - DEMO_KEEP_MESSAGES);
    expect(trimCount(200)).toBe(200 - DEMO_KEEP_MESSAGES);
  });
});
