import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { greetingNameLine, voiceIdFor, voiceLanguageFor } from '@/lib/voice';
import type { CharacterId } from '@/lib/characters';

/**
 * Voces (lib/voice.ts), en su parte pura: qué idioma sintetiza cada personaje,
 * qué voz le toca por defecto y la primera frase de su saludo.
 * La Tooth Fairy es la única que habla en inglés (voz de Laura, elegida el 2-ene);
 * los otros doce personajes deben seguir exactamente como estaban.
 */
const LAURA_ID = 'XoCXkGhESdrCEEK4uJOV';

const PERSONAJES_EN_CASTELLANO: CharacterId[] = [
  'papa_noel',
  'melchor',
  'gaspar',
  'reyes_magos',
  'baltasar',
  'duende_chispa',
  'olentzero',
  'tio_nadal',
  'apalpador',
  'raton_perez',
  'befana',
  'san_nicolas',
];

let savedVoice: string | undefined;

beforeEach(() => {
  savedVoice = process.env.ELEVENLABS_VOICE_TOOTH_FAIRY;
  delete process.env.ELEVENLABS_VOICE_TOOTH_FAIRY;
});

afterEach(() => {
  if (savedVoice === undefined) delete process.env.ELEVENLABS_VOICE_TOOTH_FAIRY;
  else process.env.ELEVENLABS_VOICE_TOOTH_FAIRY = savedVoice;
});

describe('voiceLanguageFor', () => {
  it('la Tooth Fairy sintetiza en inglés', () => {
    expect(voiceLanguageFor('tooth_fairy')).toBe('en');
  });

  it('los otros doce personajes siguen en castellano', () => {
    for (const character of PERSONAJES_EN_CASTELLANO) {
      expect(voiceLanguageFor(character)).toBe('es');
    }
  });
});

describe('voiceIdFor (tooth_fairy)', () => {
  it('sin variable de entorno, la voz por defecto es la de Laura', () => {
    expect(voiceIdFor('tooth_fairy')).toBe(LAURA_ID);
  });

  it('la variable ELEVENLABS_VOICE_TOOTH_FAIRY manda sobre el valor por defecto', () => {
    process.env.ELEVENLABS_VOICE_TOOTH_FAIRY = 'otra-voz';
    expect(voiceIdFor('tooth_fairy')).toBe('otra-voz');
  });
});

describe('greetingNameLine', () => {
  it('la Tooth Fairy saluda en inglés', () => {
    expect(greetingNameLine('tooth_fairy', 'Lucy')).toBe('Hello, Lucy!');
  });

  it('los saludos de siempre no cambian', () => {
    expect(greetingNameLine('papa_noel', 'Lucía')).toBe('[risas] ¡Jo, jo, jo! ¡Hola, Lucía!');
    expect(greetingNameLine('duende_chispa', 'Leo')).toBe('[susurra] ¡Psss! ¡Hola, Leo!');
    expect(greetingNameLine('melchor', 'Leo')).toBe('¡Hola, Leo!');
    expect(greetingNameLine('raton_perez', 'Noa')).toBe('¡Hola, Noa!');
  });

  it('sin nombre válido no hay línea de saludo, tampoco para la Tooth Fairy', () => {
    expect(greetingNameLine('tooth_fairy', '   ')).toBeNull();
    expect(greetingNameLine('tooth_fairy', '123')).toBeNull();
  });
});
