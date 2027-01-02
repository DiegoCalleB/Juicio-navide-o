import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { VOICE_DEMO_MAX_CHARS, VOICE_DEMO_SAMPLES, VOICE_DEMO_TRIO_ID, isVoiceDemoCharacter, isVoiceDemoSelection, voiceDemoLabel, voiceDemoTextBlocked } from '@/lib/voice-demo';
import { assignTurns, splitSentences } from '@/lib/voice-turns';
import { panelDictadoDailyLimit, voiceDemoDailyLimit } from '@/lib/voice-demo-limits';

/**
 * La demo pública de voz: personajes válidos, tope de caracteres, filtro de
 * contenido y topes diarios de coste (cada generación gasta créditos).
 */
describe('isVoiceDemoCharacter — solo los personajes con voz de la demo', () => {
  it('acepta los nueve de la demo', () => {
    for (const id of ['papa_noel', 'melchor', 'gaspar', 'baltasar', 'duende_chispa', 'raton_perez', 'olentzero', 'tio_nadal', 'apalpador']) {
      expect(isVoiceDemoCharacter(id)).toBe(true);
    }
  });

  it('rechaza desconocidos, mayúsculas y valores que no son texto', () => {
    expect(isVoiceDemoCharacter('santa_claus')).toBe(false);
    expect(isVoiceDemoCharacter('MELCHOR')).toBe(false);
    expect(isVoiceDemoCharacter('')).toBe(false);
    expect(isVoiceDemoCharacter(null)).toBe(false);
    expect(isVoiceDemoCharacter(undefined)).toBe(false);
    expect(isVoiceDemoCharacter(42)).toBe(false);
  });
});

describe('las muestras del héroe respetan el tope de la demo', () => {
  it('el tope es 140 caracteres y ninguna muestra lo supera', () => {
    expect(VOICE_DEMO_MAX_CHARS).toBe(140);
    for (const [id, sample] of Object.entries(VOICE_DEMO_SAMPLES)) {
      expect(sample!.length, `muestra de ${id}`).toBeGreaterThan(0);
      expect(sample!.length, `muestra de ${id}`).toBeLessThanOrEqual(VOICE_DEMO_MAX_CHARS);
      expect(voiceDemoTextBlocked(sample!)).toBe(false);
    }
  });
});

describe('voiceDemoTextBlocked — el filtro de la demo anónima', () => {
  it('deja pasar los saludos inocentes', () => {
    expect(voiceDemoTextBlocked('¡Hola! ¡Feliz Navidad, familia!')).toBe(false);
    expect(voiceDemoTextBlocked('')).toBe(false);
  });

  it('bloquea los enlaces (la demo no es un altavoz publicitario)', () => {
    expect(voiceDemoTextBlocked('visita www.ejemplo.com y gana')).toBe(true);
    expect(voiceDemoTextBlocked('entra en https://ejemplo.com')).toBe(true);
    expect(voiceDemoTextBlocked('entra en http://ejemplo.com')).toBe(true);
  });

  it('bloquea las palabrotas, también con acentos y en mayúsculas', () => {
    expect(voiceDemoTextBlocked('eres un cabrón')).toBe(true);
    expect(voiceDemoTextBlocked('QUÉ MIERDA')).toBe(true);
    expect(voiceDemoTextBlocked('eres un hijo de puta')).toBe(true);
  });

  it('no bloquea palabras inocentes que contienen esas letras de pasada', () => {
    expect(voiceDemoTextBlocked('La computadora es muy lenta')).toBe(false);
    expect(voiceDemoTextBlocked('Essex es un condado de Inglaterra')).toBe(false);
    expect(voiceDemoTextBlocked('El sexteto tocó muy bien')).toBe(false);
  });
});

describe('topes diarios de coste de la voz', () => {
  const KEYS = ['VOICE_DEMO_DAILY_LIMIT', 'PANEL_DICTADO_DAILY_LIMIT'] as const;
  let saved: Record<string, string | undefined>;

  beforeEach(() => {
    saved = {};
    for (const k of KEYS) {
      saved[k] = process.env[k];
      delete process.env[k];
    }
  });

  afterEach(() => {
    for (const k of KEYS) {
      if (saved[k] === undefined) delete process.env[k];
      else process.env[k] = saved[k];
    }
  });

  it('por defecto: 200 generaciones de la demo y 3000 dictados del panel', () => {
    expect(voiceDemoDailyLimit()).toBe(200);
    expect(panelDictadoDailyLimit()).toBe(3000);
  });

  it('leen la variable, con suelo entero', () => {
    process.env.VOICE_DEMO_DAILY_LIMIT = '50';
    expect(voiceDemoDailyLimit()).toBe(50);
    process.env.VOICE_DEMO_DAILY_LIMIT = '250.9';
    expect(voiceDemoDailyLimit()).toBe(250);
    process.env.PANEL_DICTADO_DAILY_LIMIT = '7';
    expect(panelDictadoDailyLimit()).toBe(7);
  });

  it('cero, negativos y basura caen al defecto (nunca a «sin tope» ni a «cero absoluto»)', () => {
    process.env.VOICE_DEMO_DAILY_LIMIT = '0';
    expect(voiceDemoDailyLimit()).toBe(200);
    process.env.VOICE_DEMO_DAILY_LIMIT = '-5';
    expect(voiceDemoDailyLimit()).toBe(200);
    process.env.VOICE_DEMO_DAILY_LIMIT = 'abc';
    expect(voiceDemoDailyLimit()).toBe(200);
    process.env.PANEL_DICTADO_DAILY_LIMIT = '0';
    expect(panelDictadoDailyLimit()).toBe(3000);
  });
});

describe('la opción «Los tres Reyes» de la prueba de voz', () => {
  it('el trío no es un personaje de voz propia, pero sí una selección válida', () => {
    expect(isVoiceDemoCharacter('reyes_magos')).toBe(false);
    expect(isVoiceDemoSelection('reyes_magos')).toBe(true);
    for (const id of ['papa_noel', 'melchor', 'gaspar', 'baltasar', 'duende_chispa', 'raton_perez', 'olentzero', 'tio_nadal', 'apalpador']) {
      expect(isVoiceDemoSelection(id)).toBe(true);
    }
    expect(isVoiceDemoSelection('santa_claus')).toBe(false);
    expect(isVoiceDemoSelection('REYES_MAGOS')).toBe(false);
    expect(isVoiceDemoSelection('')).toBe(false);
    expect(isVoiceDemoSelection(null)).toBe(false);
    expect(isVoiceDemoSelection(undefined)).toBe(false);
  });

  it('su etiqueta es «Los tres Reyes» y las de los personajes no cambian', () => {
    expect(voiceDemoLabel(VOICE_DEMO_TRIO_ID)).toBe('Los tres Reyes');
    expect(voiceDemoLabel('melchor')).toBe('Rey Melchor');
    expect(voiceDemoLabel('raton_perez')).toBe('Ratoncito Pérez');
  });

  it('su muestra se reparte entre los tres Reyes: cada uno dice al menos una frase', () => {
    const muestra = VOICE_DEMO_SAMPLES[VOICE_DEMO_TRIO_ID];
    expect(muestra).toBeTruthy();
    const turns = assignTurns(splitSentences(muestra!), 0);
    expect(turns.length).toBeGreaterThanOrEqual(3);
    expect(new Set(turns.map((t) => t.character))).toEqual(new Set(['melchor', 'gaspar', 'baltasar']));
    // Y las frases cosidas en orden devuelven la muestra entera, sin perder ni una palabra.
    expect(turns.map((t) => t.text).join(' ')).toBe(muestra);
  });
});
