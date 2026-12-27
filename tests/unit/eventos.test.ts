import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { EVENTS } from '@/lib/metrics';

/**
 * Coherencia de las TRES listas cerradas de medición (la lección cara de
 * dic-2026: un evento o detalle fuera de lista se descartaba EN SILENCIO):
 *   1. lib/metrics.ts        → EVENTS (lo que el servidor sabe contar)
 *   2. app/api/evento/route  → ALLOWED (lo que el navegador puede enviar)
 *   3. lib/clientEvents.ts   → lo que el navegador emite de verdad
 * Y la regla de la base de datos: el detalle viaja como `src` de metrics_daily,
 * que solo admite ^[a-z0-9_]{1,20}$ — un «:», una mayúscula o un acento lo pierden.
 */
const read = (rel: string) => readFileSync(fileURLToPath(new URL(`../../${rel}`, import.meta.url)), 'utf8');

const routeRaw = read('app/api/evento/route.ts');
// El código sin comentarios: la trampa histórica se nombra en un comentario
// explicativo de la propia ruta, y lo que importa es que no vuelva al código.
const route = routeRaw
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .split('\n')
  .filter((l) => !l.trimStart().startsWith('//'))
  .join('\n');
const client = read('lib/clientEvents.ts');
const characters = read('lib/characters.ts');

const SRC_FORMAT = /^[a-z0-9_]{1,20}$/;

function allowedPairs(): { key: string; ev: string }[] {
  const out: { key: string; ev: string }[] = [];
  for (const m of route.matchAll(/^\s+([a-z][a-z0-9_]*): \{ ev: '([a-z0-9_]+)'/gm)) {
    out.push({ key: m[1]!, ev: m[2]! });
  }
  return out;
}

function characterIds(): string[] {
  const m = characters.match(/export const CHARACTER_IDS = \[([^\]]*)\]/);
  if (!m) throw new Error('CHARACTER_IDS no encontrado en lib/characters.ts');
  return [...m[1]!.matchAll(/'([a-z0-9_]+)'/g)].map((x) => x[1]!);
}

function clientEventNames(): string[] {
  const names = new Set<string>();
  for (const m of client.matchAll(/export function trackClient\(ev: ([^)]*)\)/gs)) {
    for (const q of m[1]!.matchAll(/'([a-z0-9_]+)'/g)) names.add(q[1]!);
  }
  for (const m of client.matchAll(/export type ClickEvent = ([^;]*);/gs)) {
    for (const q of m[1]!.matchAll(/'([a-z0-9_]+)'/g)) names.add(q[1]!);
  }
  return [...names];
}

describe('las tres listas de medición cuentan la misma historia', () => {
  it('todo evento que /api/evento acepta existe en EVENTS de lib/metrics', () => {
    const pairs = allowedPairs();
    expect(pairs.length).toBeGreaterThanOrEqual(30);
    for (const { key, ev } of pairs) {
      expect(EVENTS, `ALLOWED[${key}] → ${ev} no está en EVENTS`).toContain(ev);
    }
  });

  it('todo evento que el navegador emite lo acepta /api/evento y existe en EVENTS', () => {
    const allowed = new Set(allowedPairs().map((p) => p.key));
    const names = clientEventNames();
    expect(names.length).toBeGreaterThanOrEqual(30);
    for (const name of names) {
      expect(allowed, `${name} se emite desde el navegador pero /api/evento no lo acepta`).toContain(name);
      expect(EVENTS, `${name} no está en EVENTS`).toContain(name);
    }
  });

  it('todo detalle literal de ALLOWED cumple el formato de metrics_daily', () => {
    const literals = [...route.matchAll(/detail: \[([^\]]*)\]/g)]
      .flatMap((m) => [...m[1]!.matchAll(/'([^']*)'/g)].map((x) => x[1]!));
    expect(literals.length).toBeGreaterThanOrEqual(40);
    for (const d of literals) {
      expect(d, `detalle «${d}» se perdería en silencio`).toMatch(SRC_FORMAT);
    }
  });

  it('los detalles derivados de CHARACTER_IDS también cumplen el formato', () => {
    for (const id of characterIds()) {
      expect(id).toMatch(SRC_FORMAT);
      // compartir_click viaja como «canal_personaje»: el elfo va como «chispa»
      // porque «whatsapp_duende_chispa» supera los 20 caracteres del origen.
      const asDetail = id === 'duende_chispa' ? 'chispa' : id;
      expect(`whatsapp_${asDetail}`).toMatch(SRC_FORMAT);
      expect(`nativo_${asDetail}`).toMatch(SRC_FORMAT);
    }
  });

  it('la trampa histórica no vuelve: «whatsapp_duende_chispa» no aparece en la ruta', () => {
    expect('whatsapp_duende_chispa').not.toMatch(SRC_FORMAT); // 22 caracteres: se descartaría
    expect(route).not.toContain('whatsapp_duende_chispa');
  });
});
