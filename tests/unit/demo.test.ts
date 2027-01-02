import { describe, expect, it } from 'vitest';
import {
  DEMO_KEEP_MESSAGES,
  DEMO_KING_ORDER,
  DEMO_SESSIONS,
  DEMO_TRIM_THRESHOLD,
  DEMO_VISIBLE_MESSAGES,
  assignDemoTurns,
  demoClientLabel,
  isDemoSession,
  sliceVisible,
  splitSentences,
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

describe('splitSentences — el troceo que reparte la voz entre los tres Reyes', () => {
  it('separa por la puntuación final y la conserva en cada frase', () => {
    expect(splitSentences('¡Hola, Lucía! Somos los Reyes Magos. ¿Has sido buena?')).toEqual([
      '¡Hola, Lucía!',
      'Somos los Reyes Magos.',
      '¿Has sido buena?',
    ]);
  });

  it('la bienvenida de la sala se trocea en sus cuatro frases', () => {
    const seed =
      '¡Hola, Lucía! Somos Melchor, Gaspar y Baltasar, los Reyes Magos. Ya estamos preparando los camellos para el gran viaje desde Oriente, y la noche del 5 de enero pasaremos por tu casa. Escríbenos lo que quieras: te leemos aquí, en nuestro portal mágico.';
    expect(splitSentences(seed)).toHaveLength(4);
    expect(splitSentences(seed)[0]).toBe('¡Hola, Lucía!');
  });

  it('un texto sin puntuación final es una sola frase', () => {
    expect(splitSentences('Ya estamos de camino')).toEqual(['Ya estamos de camino']);
  });

  it('los puntos suspensivos cierran frase una sola vez', () => {
    expect(splitSentences('Estamos llegando… ¡Ya casi estamos!')).toEqual(['Estamos llegando…', '¡Ya casi estamos!']);
  });

  it('normaliza espacios y descarta lo que no tiene nada que decir', () => {
    expect(splitSentences('  ¡Hola!   Ya   llegamos. ')).toEqual(['¡Hola!', 'Ya llegamos.']);
    expect(splitSentences('')).toEqual([]);
    expect(splitSentences('   ')).toEqual([]);
    expect(splitSentences('¡! ¿?')).toEqual([]);
  });
});

describe('assignDemoTurns — cada frase la dice un Rey, rotando quién abre', () => {
  it('el orden es Melchor, Gaspar, Baltasar y vuelta a empezar', () => {
    expect(DEMO_KING_ORDER).toEqual(['melchor', 'gaspar', 'baltasar']);
    const turns = assignDemoTurns(['Una.', 'Dos.', 'Tres.', 'Cuatro.'], 0);
    expect(turns.map((t) => t.character)).toEqual(['melchor', 'gaspar', 'baltasar', 'melchor']);
    expect(turns.map((t) => t.text)).toEqual(['Una.', 'Dos.', 'Tres.', 'Cuatro.']);
  });

  it('el Rey que abre rota con el índice inicial', () => {
    expect(assignDemoTurns(['Sola.'], 1)).toEqual([{ character: 'gaspar', text: 'Sola.' }]);
    expect(assignDemoTurns(['Sola.'], 2)).toEqual([{ character: 'baltasar', text: 'Sola.' }]);
    expect(assignDemoTurns(['Sola.'], 3)).toEqual([{ character: 'melchor', text: 'Sola.' }]);
    expect(assignDemoTurns(['Una.', 'Dos.'], 2).map((t) => t.character)).toEqual(['baltasar', 'melchor']);
  });

  it('sin frases no hay turnos, y un índice negativo no rompe la rotación', () => {
    expect(assignDemoTurns([], 0)).toEqual([]);
    expect(assignDemoTurns(['Sola.'], -1)).toEqual([{ character: 'baltasar', text: 'Sola.' }]);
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
