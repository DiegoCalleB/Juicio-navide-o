import { describe, expect, it } from 'vitest';
import { KING_TURN_ORDER, assignTurns, splitSentences } from '@/lib/voice-turns';

/**
 * El reparto por turnos entre los tres Reyes vive en lib/voice-turns.ts y lo
 * comparten la demo pública (vía lib/demo.ts) y la prueba de voz de la
 * portada (la opción «Los tres Reyes»). Estos tests miran el módulo
 * compartido en sí; los de tests/unit/demo.test.ts lo cubren además a
 * través de los nombres de la demo, que se reexportan desde él.
 */
describe('KING_TURN_ORDER — el orden de palabra de los Reyes', () => {
  it('es Melchor, Gaspar y Baltasar', () => {
    expect(KING_TURN_ORDER).toEqual(['melchor', 'gaspar', 'baltasar']);
  });
});

describe('splitSentences — el troceo compartido', () => {
  it('separa por la puntuación final y la conserva en cada frase', () => {
    expect(splitSentences('¡Hola, Lucía! Somos los Reyes Magos. ¿Nos escribes?')).toEqual([
      '¡Hola, Lucía!',
      'Somos los Reyes Magos.',
      '¿Nos escribes?',
    ]);
  });

  it('un texto sin puntuación final es una sola frase, y el vacío no da ninguna', () => {
    expect(splitSentences('Ya vamos de camino')).toEqual(['Ya vamos de camino']);
    expect(splitSentences('   ')).toEqual([]);
    expect(splitSentences('')).toEqual([]);
  });
});

describe('assignTurns — cada frase la dice un Rey', () => {
  it('con índice 0 (la prueba de voz) abre Melchor y rota en orden', () => {
    const turns = assignTurns(['Una.', 'Dos.', 'Tres.', 'Cuatro.'], 0);
    expect(turns.map((t) => t.character)).toEqual(['melchor', 'gaspar', 'baltasar', 'melchor']);
    expect(turns.map((t) => t.text)).toEqual(['Una.', 'Dos.', 'Tres.', 'Cuatro.']);
  });

  it('el índice inicial rota quién abre, también con valores negativos o enormes', () => {
    expect(assignTurns(['Una.'], 1)[0]?.character).toBe('gaspar');
    expect(assignTurns(['Una.'], 2)[0]?.character).toBe('baltasar');
    expect(assignTurns(['Una.'], -1)[0]?.character).toBe('baltasar');
    expect(assignTurns(['Una.'], 300)[0]?.character).toBe('melchor');
  });

  it('sin frases no hay turnos', () => {
    expect(assignTurns([], 0)).toEqual([]);
  });

  it('tres frases cubren a los tres Reyes exactamente una vez', () => {
    const turns = assignTurns(splitSentences('Somos los Reyes Magos. Venimos de Oriente. ¡Nos vemos la noche de Reyes!'));
    expect(turns.map((t) => t.character)).toEqual(['melchor', 'gaspar', 'baltasar']);
  });
});
