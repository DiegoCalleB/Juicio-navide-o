import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { frasesApertura } from '@/lib/frases-apertura';
import type { CharacterId } from '@/lib/characters';

// El catálogo se lee como texto (como hace eventos.test.ts con CHARACTER_IDS):
// importar lib/characters en tiempo de ejecución arrastraría media app.
const charactersRaw = readFileSync(fileURLToPath(new URL('../../lib/characters.ts', import.meta.url)), 'utf8');
const CHARACTER_IDS = [...charactersRaw.match(/export const CHARACTER_IDS = \[([^\]]*)\]/)![1]!.matchAll(/'([a-z0-9_]+)'/g)].map((x) => x[1]!) as CharacterId[];

/**
 * Las frases de apertura del panel de padres (dolor P2: la página en blanco
 * que deja el KPI «portal creado → primer mensaje» en el 39 %): selección por
 * personaje de la sala, orden de temporada (en fase 'reyes' abre la de camino
 * de los Reyes) y el nombre del peque interpolado solo si se conoce — sin
 * nombre, la frase queda limpia y jamás se pinta un marcador sin resolver.
 */
describe('frasesApertura — selección por personaje', () => {
  it('un rey solo habla en su nombre, no en el de los otros dos', () => {
    const melchor = frasesApertura('melchor', 'Emma', 'reyes');
    expect(melchor.some((f) => f.includes('Soy el rey Melchor'))).toBe(true);
    expect(melchor.some((f) => f.includes('Soy Gaspar'))).toBe(false);
    expect(melchor.some((f) => f.includes('Soy Baltasar'))).toBe(false);
    const gaspar = frasesApertura('gaspar', 'Emma', 'reyes');
    expect(gaspar.some((f) => f.includes('Soy el rey Gaspar'))).toBe(true);
    const baltasar = frasesApertura('baltasar', 'Emma', 'reyes');
    expect(baltasar.some((f) => f.includes('Soy el rey Baltasar'))).toBe(true);
  });

  it('la sala de los tres juntos habla en plural y nombra a los tres', () => {
    const juntos = frasesApertura('reyes_magos', 'Emma', 'reyes');
    expect(juntos.some((f) => f.includes('Somos Melchor, Gaspar y Baltasar'))).toBe(true);
  });

  it('cada familia tiene su voz: Noel, Ratoncito, elfo y regionales', () => {
    expect(frasesApertura('papa_noel', 'Emma', 'noel').some((f) => f.includes('Papá Noel'))).toBe(true);
    expect(frasesApertura('raton_perez', 'Emma', 'raton').some((f) => f.includes('Ratoncito Pérez'))).toBe(true);
    expect(frasesApertura('duende_chispa', 'Emma', 'elf').some((f) => f.includes('Chispa'))).toBe(true);
    expect(frasesApertura('olentzero', 'Emma', 'noel').some((f) => f.includes('Olentzero'))).toBe(true);
    expect(frasesApertura('tio_nadal', 'Emma', 'noel').some((f) => f.includes('Tió de Nadal'))).toBe(true);
    expect(frasesApertura('apalpador', 'Emma', 'noel').some((f) => f.includes('Apalpador'))).toBe(true);
  });

  it('un personaje sin lista propia cae a la genérica, sin nombrar a otro', () => {
    for (const id of ['befana', 'san_nicolas', 'tooth_fairy'] as CharacterId[]) {
      const frases = frasesApertura(id, 'Emma', 'raton');
      expect(frases.length).toBeGreaterThanOrEqual(3);
      expect(frases.every((f) => !f.includes('Papá Noel') && !f.includes('Ratoncito') && !f.includes('Chispa'))).toBe(true);
    }
  });

  it('todos los personajes del catálogo tienen entre 3 y 4 frases que caben en el compositor', () => {
    for (const id of CHARACTER_IDS) {
      const frases = frasesApertura(id, 'Emma', 'reyes');
      expect(frases.length, id).toBeGreaterThanOrEqual(3);
      expect(frases.length, id).toBeLessThanOrEqual(4);
      for (const f of frases) {
        expect(f.length, `${id}: ${f}`).toBeLessThanOrEqual(300);
        expect(f.trim().length, id).toBeGreaterThan(0);
      }
    }
  });
});

describe('frasesApertura — orden de temporada', () => {
  it('en fase reyes, la frase de camino de los Reyes abre la lista', () => {
    expect(frasesApertura('melchor', 'Emma', 'reyes')[0]).toContain('ya voy de camino');
    expect(frasesApertura('reyes_magos', 'Emma', 'reyes')[0]).toContain('ya estamos de camino');
  });

  it('fuera de la fase de Reyes, abre el saludo de presentación', () => {
    expect(frasesApertura('melchor', 'Emma', 'raton')[0]).toContain('uno de los tres Reyes Magos');
    expect(frasesApertura('papa_noel', 'Emma', 'noel')[0]).toContain('Polo Norte');
  });

  it('el orden no pierde ni duplica frases: es el mismo conjunto', () => {
    const enReyes = [...frasesApertura('gaspar', 'Emma', 'reyes')].sort();
    const enRaton = [...frasesApertura('gaspar', 'Emma', 'raton')].sort();
    expect(enReyes).toEqual(enRaton);
  });
});

describe('frasesApertura — el nombre del peque', () => {
  it('con nombre, todas las frases lo llevan puesto', () => {
    for (const id of CHARACTER_IDS) {
      const frases = frasesApertura(id, 'Emma', 'reyes');
      expect(frases.every((f) => f.includes('Emma')), id).toBe(true);
      expect(frases.every((f) => !f.includes('{')), id).toBe(true);
    }
  });

  it('sin nombre, ninguna frase deja marcador ni restos gramaticales', () => {
    for (const id of CHARACTER_IDS) {
      for (const nombre of [null, undefined, '', '   ']) {
        const frases = frasesApertura(id, nombre, 'reyes');
        for (const f of frases) {
          expect(f, `${id} (${String(nombre)}): ${f}`).not.toContain('{');
          expect(f).not.toContain('}');
          expect(f).not.toContain('  ');
          expect(f).not.toContain(', ,');
          expect(f).not.toContain('¡Hola, !');
          expect(f.trim()).toBe(f);
        }
      }
    }
  });

  it('sin nombre, el saludo sigue leyéndose natural', () => {
    expect(frasesApertura('reyes_magos', null, 'reyes')[0]).toMatch(/^¡Hola! Somos Melchor/);
    expect(frasesApertura('raton_perez', null, 'raton')[0]).toMatch(/^¡Hola! Soy el Ratoncito Pérez/);
  });
});
