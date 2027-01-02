import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { hasSavedEmail, markEmailSaved } from '@/lib/myEmail';

/**
 * La marca local de «correo ya guardado» (lib/myEmail): es el contrato que
 * sostiene el aviso «🔑 Tu correo es la llave» del panel. El panel la lee al
 * montar y la RELEE al cerrar el inicio guiado: si la familia guarda su correo
 * dentro del flujo (que llama a markEmailSaved), la relectura tiene que ver la
 * marca en el acto para que el aviso se apague sin esperar a la próxima visita.
 */

function instalarLocalStorage() {
  const store = new Map<string, string>();
  const stub = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => { store.set(k, String(v)); },
    removeItem: (k: string) => { store.delete(k); },
    clear: () => { store.clear(); },
    key: (i: number) => [...store.keys()][i] ?? null,
    get length() { return store.size; },
  };
  (globalThis as unknown as { localStorage?: Storage }).localStorage = stub as Storage;
}

describe('myEmail — la marca de correo guardado', () => {
  beforeEach(() => {
    instalarLocalStorage();
  });

  afterEach(() => {
    delete (globalThis as unknown as { localStorage?: Storage }).localStorage;
  });

  it('sin marca, el panel entiende que aún no hay correo guardado', () => {
    expect(hasSavedEmail()).toBe(false);
  });

  it('tras markEmailSaved, la relectura ve la marca en el acto (el cierre del flujo)', () => {
    expect(hasSavedEmail()).toBe(false);
    markEmailSaved();
    expect(hasSavedEmail()).toBe(true);
  });

  it('sin localStorage disponible, no rompe y devuelve false', () => {
    delete (globalThis as unknown as { localStorage?: Storage }).localStorage;
    expect(hasSavedEmail()).toBe(false);
    expect(() => markEmailSaved()).not.toThrow();
  });
});
