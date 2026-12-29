import { describe, expect, it } from 'vitest';
import { chainFrom, nextChainId } from '@/lib/listenAll';

/**
 * La cadena de voz estilo WhatsApp de la vista del peque: al tocar play en
 * una nota del personaje, al terminar suena la siguiente suya de la
 * conversación hasta la última. Aquí se prueba la lógica pura: qué notas
 * forman la cadena, cuál sigue y cuándo se acaba.
 */

interface Msg {
  id: string;
  from: 'king' | 'child' | 'system';
  kind: 'text' | 'voice' | 'photo';
  src?: string;
}

const kingVoice = (id: string, src?: string): Msg => ({ id, from: 'king', kind: 'voice', ...(src ? { src } : {}) });
const kingText = (id: string): Msg => ({ id, from: 'king', kind: 'text' });
const childVoice = (id: string): Msg => ({ id, from: 'child', kind: 'voice', src: `/voz-peque/${id}.webm` });
const childText = (id: string): Msg => ({ id, from: 'child', kind: 'text' });
const photo = (id: string): Msg => ({ id, from: 'king', kind: 'photo' });

// Conversación con de todo mezclado: la cadena solo es la voz del personaje.
const CONVERSATION: Msg[] = [
  kingText('t0'),
  kingVoice('v1', '/voz/v1.mp3'),
  childText('c1'),
  photo('f1'),
  kingVoice('v2', '/voz/v2.mp3'),
  childVoice('cv1'),
  kingText('t1'),
  kingVoice('v3', '/voz/v3.mp3'),
];

describe('chainFrom — qué notas forman la cadena', () => {
  it('desde la primera nota: ella y todas las del personaje que vienen después, en orden', () => {
    expect(chainFrom(CONVERSATION, 'v1').map((n) => n.id)).toEqual(['v1', 'v2', 'v3']);
  });

  it('salta texto, fotos y mensajes del peque que haya entre nota y nota', () => {
    const ids = chainFrom(CONVERSATION, 'v1').map((n) => n.id);
    expect(ids).not.toContain('t1');
    expect(ids).not.toContain('f1');
    expect(ids).not.toContain('cv1');
    expect(ids).not.toContain('c1');
  });

  it('desde una nota intermedia: no incluye las anteriores', () => {
    expect(chainFrom(CONVERSATION, 'v2').map((n) => n.id)).toEqual(['v2', 'v3']);
  });

  it('desde la última nota del personaje: solo ella', () => {
    expect(chainFrom(CONVERSATION, 'v3').map((n) => n.id)).toEqual(['v3']);
  });

  it('conserva el src de cada nota (la cola del reproductor compartido)', () => {
    expect(chainFrom(CONVERSATION, 'v1')).toEqual([
      { id: 'v1', src: '/voz/v1.mp3' },
      { id: 'v2', src: '/voz/v2.mp3' },
      { id: 'v3', src: '/voz/v3.mp3' },
    ]);
  });

  it('las notas simuladas (sin src, la demo) entran en la cadena sin src', () => {
    const demo: Msg[] = [kingVoice('d1'), childText('x'), kingVoice('d2')];
    expect(chainFrom(demo, 'd1')).toEqual([{ id: 'd1' }, { id: 'd2' }]);
  });

  it('si la nota de arranque no es voz del personaje, no hay cadena', () => {
    expect(chainFrom(CONVERSATION, 't0')).toEqual([]); // texto del personaje
    expect(chainFrom(CONVERSATION, 'cv1')).toEqual([]); // voz, pero del peque
    expect(chainFrom(CONVERSATION, 'f1')).toEqual([]); // foto
    expect(chainFrom(CONVERSATION, 'no-existe')).toEqual([]);
    expect(chainFrom([], 'v1')).toEqual([]);
  });

  it('la cola que recibe el reproductor al tocar una nota es la cadena sin la primera', () => {
    // Así lo consume RoyalChat: followUps = chainFrom(...).slice(1) con src.
    const followUps = chainFrom(CONVERSATION, 'v1')
      .slice(1)
      .filter((n): n is { id: string; src: string } => typeof n.src === 'string');
    expect(followUps).toEqual([
      { id: 'v2', src: '/voz/v2.mp3' },
      { id: 'v3', src: '/voz/v3.mp3' },
    ]);
  });
});

describe('nextChainId — cuál sigue y cuándo se acaba', () => {
  const ids = ['v1', 'v2', 'v3'];

  it('avanza en orden y tras la última devuelve null (la cadena para)', () => {
    expect(nextChainId(ids, 'v1')).toBe('v2');
    expect(nextChainId(ids, 'v2')).toBe('v3');
    expect(nextChainId(ids, 'v3')).toBeNull();
  });

  it('una id fuera de la cadena también para la cadena', () => {
    expect(nextChainId(ids, 'cv1')).toBeNull();
    expect(nextChainId([], 'v1')).toBeNull();
  });
});

describe('el recorrido completo de la cadena (como lo conduce RoyalChat)', () => {
  it('tocar play en v1 suena v1, v2 y v3 marcándolas al sonar, y luego nada más', () => {
    const heard: string[] = [];
    const chain = chainFrom(CONVERSATION, 'v1').map((n) => n.id);
    let current: string | null = chain[0] ?? null;
    while (current !== null) {
      heard.push(current); // cada nota se marca como escuchada al empezar a sonar
      current = nextChainId(chain, current);
    }
    expect(heard).toEqual(['v1', 'v2', 'v3']);
  });

  it('tocar otra nota distinta a mitad de cadena: la cadena renace desde esa nota', () => {
    // Sonaba la cadena de v1; el peque toca v3: la nueva cadena es solo v3.
    const reborn = chainFrom(CONVERSATION, 'v3').map((n) => n.id);
    expect(reborn).toEqual(['v3']);
    expect(nextChainId(reborn, 'v3')).toBeNull();
  });

  it('tocar una nota anterior también renace desde ella (se oye otra vez desde ahí)', () => {
    const reborn = chainFrom(CONVERSATION, 'v1').map((n) => n.id);
    expect(reborn).toEqual(['v1', 'v2', 'v3']);
  });
});
