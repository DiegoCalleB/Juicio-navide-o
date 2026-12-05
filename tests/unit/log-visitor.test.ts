import { afterEach, describe, expect, it, vi } from 'vitest';
import { logError, logWarn, redact } from '@/lib/log';
import { browserOf, deviceOf, osOf, slug } from '@/lib/visitorInfo';

const TOKEN = 'A'.repeat(43);

describe('logger (sin datos secretos)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('redact tapa enlaces secretos de 43 caracteres', () => {
    expect(redact(`/r/${TOKEN}/events`)).toBe('/r/:token/events');
    expect(redact('texto normal y corto')).toBe('texto normal y corto');
  });

  it('logError escribe una línea JSON con ámbito y mensaje, sin tokens', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    logError('prueba', new Error(`fallo en /paje/${TOKEN}`), { path: `/r/${TOKEN}`, status: 500 });
    const line = JSON.parse(String(spy.mock.calls[0]?.[0]));
    expect(line).toMatchObject({ level: 'error', scope: 'prueba', data: { path: '/r/:token', status: 500 } });
    expect(line.message).toBe('fallo en /paje/:token');
    expect(JSON.stringify(line)).not.toContain(TOKEN);
  });

  it('limita la traza a 4 líneas', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    logError('prueba', new Error('x'));
    const line = JSON.parse(String(spy.mock.calls[0]?.[0]));
    expect(String(line.stack).split('\n').length).toBeLessThanOrEqual(4);
  });

  it('acepta errores que no son Error (texto, null, objetos)', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    logError('a', 'solo texto');
    logError('b', null);
    logError('c', { code: 'X' });
    const msgs = spy.mock.calls.map((c) => JSON.parse(String(c[0])).message);
    expect(msgs).toEqual(['solo texto', 'sin detalle', '{"code":"X"}']);
  });

  it('logWarn usa console.warn', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    logWarn('config', 'Falta algo');
    expect(JSON.parse(String(spy.mock.calls[0]?.[0]))).toMatchObject({ level: 'warn', scope: 'config', message: 'Falta algo' });
  });
});

describe('visitorInfo (etiquetas anónimas)', () => {
  it('slug: sin acentos, minúsculas, máx. 20 y válido para la columna src', () => {
    expect(slug('Ciudad de México')).toBe('ciudad_de_mexico');
    expect(slug('  São Paulo!! ')).toBe('sao_paulo');
    expect(slug('x'.repeat(50))).toMatch(/^[a-z0-9_]{1,20}$/);
  });
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148';
  const ipad = 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15';
  const win = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36';
  const androidPhone = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36';
  const androidTablet = 'Mozilla/5.0 (Linux; Android 14; SM-X900) AppleWebKit/537.36 Chrome/120 Safari/537.36';
  it('deviceOf distingue móvil, tablet y ordenador', () => {
    expect(deviceOf(iphone)).toBe('movil');
    expect(deviceOf(androidPhone)).toBe('movil');
    expect(deviceOf(ipad)).toBe('tablet');
    expect(deviceOf(androidTablet)).toBe('tablet');
    expect(deviceOf(win)).toBe('ordenador');
  });
  it('osOf detecta el sistema', () => {
    expect(osOf(iphone)).toBe('ios');
    expect(osOf(androidPhone)).toBe('android');
    expect(osOf(win)).toBe('windows');
    expect(osOf('algo raro')).toBe('otro');
  });
  it('browserOf detecta el navegador integrado de Instagram', () => {
    expect(browserOf(`${iphone} Instagram 300.0`)).toBe('app_instagram');
  });
});
