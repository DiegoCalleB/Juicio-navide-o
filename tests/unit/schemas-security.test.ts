import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CHARACTER_IDS } from '@/lib/characters';
import { createRoomSchema } from '@/lib/schemas';
import { rateLimit } from '@/lib/security';
import { shouldNoindexHost } from '@/lib/seoHost';

const base = { childName: 'Lucía', characterId: CHARACTER_IDS[0], consent: true as const };

describe('createRoomSchema (entrada pública)', () => {
  it('acepta una petición mínima válida', () => {
    expect(createRoomSchema.safeParse(base).success).toBe(true);
  });
  it('sanea el nombre: sin <>, espacios colapsados', () => {
    const r = createRoomSchema.parse({ ...base, childName: '  <Lu>   cía ' });
    expect(r.childName).toBe('Lu cía');
  });
  it('exige consentimiento explícito', () => {
    expect(createRoomSchema.safeParse({ ...base, consent: false }).success).toBe(false);
    expect(createRoomSchema.safeParse({ childName: 'Lucía', characterId: base.characterId }).success).toBe(false);
  });
  it('rechaza nombre vacío o demasiado largo', () => {
    expect(createRoomSchema.safeParse({ ...base, childName: '   ' }).success).toBe(false);
    expect(createRoomSchema.safeParse({ ...base, childName: 'x'.repeat(31) }).success).toBe(false);
  });
  it('rechaza un personaje que no existe', () => {
    expect(createRoomSchema.safeParse({ ...base, characterId: 'no-existe' }).success).toBe(false);
  });
  it('el honeypot relleno (un robot) se rechaza', () => {
    expect(createRoomSchema.safeParse({ ...base, website: 'http://spam' }).success).toBe(false);
    expect(createRoomSchema.safeParse({ ...base, website: '' }).success).toBe(true);
  });
  it('los enlaces de familia y pase deben tener formato de token', () => {
    expect(createRoomSchema.safeParse({ ...base, familyToken: 'corto' }).success).toBe(false);
    expect(createRoomSchema.safeParse({ ...base, familyToken: 'A'.repeat(43) }).success).toBe(true);
    expect(createRoomSchema.safeParse({ ...base, passToken: 'A'.repeat(42) }).success).toBe(false);
  });
  it('el origen solo admite una etiqueta corta (nunca un dato personal)', () => {
    expect(createRoomSchema.safeParse({ ...base, src: 'tt_c19' }).success).toBe(true);
    expect(createRoomSchema.safeParse({ ...base, src: 'Diego García' }).success).toBe(false);
    expect(createRoomSchema.safeParse({ ...base, src: 'x'.repeat(21) }).success).toBe(false);
  });
});

describe('rateLimit (ventana fija en memoria)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-05T12:00:00Z'));
  });
  afterEach(() => vi.useRealTimers());

  it('permite hasta el límite y bloquea el siguiente', () => {
    const k = `t-${Math.random()}`;
    expect([1, 2, 3, 4].map(() => rateLimit(k, 3, 60_000))).toEqual([true, true, true, false]);
  });
  it('se reabre al terminar la ventana', () => {
    const k = `t-${Math.random()}`;
    for (let i = 0; i < 3; i++) rateLimit(k, 3, 60_000);
    expect(rateLimit(k, 3, 60_000)).toBe(false);
    vi.advanceTimersByTime(60_001);
    expect(rateLimit(k, 3, 60_000)).toBe(true);
  });
  it('cada clave tiene su propio contador', () => {
    const a = `a-${Math.random()}`;
    const b = `b-${Math.random()}`;
    expect(rateLimit(a, 1, 60_000)).toBe(true);
    expect(rateLimit(a, 1, 60_000)).toBe(false);
    expect(rateLimit(b, 1, 60_000)).toBe(true);
  });
});

describe('shouldNoindexHost (protección de entornos)', () => {
  const site = 'www.lineamagica.es';
  it('un dominio propio nunca se bloquea', () => {
    expect(shouldNoindexHost('www.lineamagica.es', site, {})).toBe(false);
    expect(shouldNoindexHost('lineamagica.es', site, {})).toBe(false);
  });
  it('localhost y *.railway.app distintos del dominio público se bloquean', () => {
    expect(shouldNoindexHost('localhost:3000', site, {})).toBe(true);
    expect(shouldNoindexHost('mensajeria-desarrollo.up.railway.app', site, {})).toBe(true);
  });
  it('SEO_NOINDEX=1 bloquea siempre; el almacén en memoria también salvo SEO_NOINDEX=0', () => {
    expect(shouldNoindexHost('www.lineamagica.es', site, { SEO_NOINDEX: '1' })).toBe(true);
    expect(shouldNoindexHost('www.lineamagica.es', site, { ROOMS_STORE: 'memory' })).toBe(true);
    expect(shouldNoindexHost('www.lineamagica.es', site, { ROOMS_STORE: 'memory', SEO_NOINDEX: '0' })).toBe(false);
  });
  it('con varias cabeceras Host usa la primera', () => {
    expect(shouldNoindexHost('www.lineamagica.es, otro.railway.app', site, {})).toBe(false);
  });
});
