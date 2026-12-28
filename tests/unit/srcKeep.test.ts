import { beforeEach, describe, expect, it } from 'vitest';
import { keepSrc, readSrc } from '@/lib/srcKeep';

/**
 * El origen de la visita que se arrastra en la pestaña (lib/srcKeep):
 * gana el primer origen real; «directo» es genérico y lo sustituye uno real.
 */
class SessionStub {
  private map = new Map<string, string>();
  getItem(k: string): string | null {
    return this.map.get(k) ?? null;
  }
  setItem(k: string, v: string): void {
    this.map.set(k, v);
  }
  removeItem(k: string): void {
    this.map.delete(k);
  }
  clear(): void {
    this.map.clear();
  }
}

let session: SessionStub;

beforeEach(() => {
  session = new SessionStub();
  Object.defineProperty(globalThis, 'sessionStorage', { value: session, configurable: true });
});

describe('keepSrc / readSrc', () => {
  it('guarda un origen válido y lo devuelve', () => {
    keepSrc('piturda');
    expect(readSrc()).toBe('piturda');
  });

  it('arrastra «web_compartir» (el botón de compartir del héroe) igual que cualquier origen real', () => {
    keepSrc('web_compartir');
    expect(readSrc()).toBe('web_compartir');
  });

  it('no guarda «web» (navegación interna), ni formatos inválidos, ni vacíos', () => {
    keepSrc('web');
    expect(readSrc()).toBeUndefined();
    keepSrc('Mal Formato!');
    expect(readSrc()).toBeUndefined();
    keepSrc('a'.repeat(21));
    expect(readSrc()).toBeUndefined();
    keepSrc(null);
    keepSrc(undefined);
    keepSrc('');
    expect(readSrc()).toBeUndefined();
  });

  it('el primer origen real gana: uno posterior no lo pisa', () => {
    keepSrc('ig');
    keepSrc('tt');
    expect(readSrc()).toBe('ig');
  });

  it('«directo» es genérico: un origen real que llega después lo sustituye', () => {
    keepSrc('directo');
    expect(readSrc()).toBe('directo');
    keepSrc('wa');
    expect(readSrc()).toBe('wa');
  });

  it('un «directo» tardío no pisa un origen real ya guardado', () => {
    keepSrc('wa');
    keepSrc('directo');
    expect(readSrc()).toBe('wa');
  });

  it('si lo guardado está corrupto, readSrc devuelve undefined en vez de propagarlo', () => {
    session.setItem('lm_src', 'CORRUPTO!');
    expect(readSrc()).toBeUndefined();
  });
});
