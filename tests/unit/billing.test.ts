import { afterEach, describe, expect, it, vi } from 'vitest';
import { blackFridayWindow, currentPrice, formatEuros, passExpiresAt } from '@/lib/billing';

afterEach(() => vi.unstubAllEnvs());

describe('precios y campañas', () => {
  it('precio normal: 3,99 € todo el año', () => {
    const p = currentPrice(new Date('2026-12-18T12:00:00+01:00'));
    expect(p).toMatchObject({ cents: 399, blackFriday: false, launch: false });
  });

  it('Black Friday (27-30 nov, hora de España): 2,99 €', () => {
    expect(currentPrice(new Date('2026-11-28T12:00:00+01:00'))).toMatchObject({ cents: 299, blackFriday: true });
    expect(currentPrice(new Date('2026-11-27T00:00:00+01:00')).blackFriday).toBe(true);
    expect(currentPrice(new Date('2026-11-30T23:59:00+01:00')).blackFriday).toBe(true);
  });

  it('Black Friday no se aplica fuera de sus fechas', () => {
    expect(currentPrice(new Date('2026-11-26T23:59:00+01:00')).blackFriday).toBe(false);
    expect(currentPrice(new Date('2026-12-01T00:00:00+01:00')).blackFriday).toBe(false);
  });

  it('BLACKFRIDAY=0 apaga la campaña', () => {
    vi.stubEnv('BLACKFRIDAY', '0');
    expect(blackFridayWindow(new Date('2026-11-28T12:00:00+01:00'))).toBeNull();
    expect(currentPrice(new Date('2026-11-28T12:00:00+01:00')).cents).toBe(399);
  });

  it('el precio se puede cambiar por variable, y un valor inválido vuelve al de por defecto', () => {
    vi.stubEnv('PASS_PRICE_CENTS', '499');
    expect(currentPrice(new Date('2026-12-18T12:00:00+01:00')).cents).toBe(499);
    vi.stubEnv('PASS_PRICE_CENTS', 'abc');
    expect(currentPrice(new Date('2026-12-18T12:00:00+01:00')).cents).toBe(399);
  });

  it('precio de lanzamiento: solo existe si se configura y hasta su fecha', () => {
    vi.stubEnv('PASS_LAUNCH_UNTIL', '2026-12-31');
    vi.stubEnv('PASS_PRICE_LAUNCH_CENTS', '199');
    expect(currentPrice(new Date('2026-12-18T12:00:00+01:00'))).toMatchObject({ cents: 199, launch: true });
    expect(currentPrice(new Date('2027-01-02T12:00:00+01:00'))).toMatchObject({ cents: 399, launch: false });
  });

  it('formatEuros usa coma decimal española', () => {
    expect(formatEuros(399)).toBe('3,99 €');
    expect(formatEuros(299)).toBe('2,99 €');
    expect(formatEuros(1000)).toBe('10,00 €');
  });
});

describe('caducidad del Pase de Navidad', () => {
  it('en diciembre vale hasta el 20 de enero', () => {
    expect(passExpiresAt(new Date('2026-12-18T12:00:00Z')).toISOString()).toBe('2027-01-20T23:59:00.000Z');
  });
  it('en enero sigue siendo la temporada anterior', () => {
    expect(passExpiresAt(new Date('2027-01-05T12:00:00Z')).toISOString()).toBe('2027-01-20T23:59:00.000Z');
  });
  it('cerca del final garantiza al menos 7 días', () => {
    const now = new Date('2027-01-18T12:00:00Z');
    expect(passExpiresAt(now).getTime()).toBe(now.getTime() + 7 * 86_400_000);
  });
  it('fuera de temporada: 45 días', () => {
    const now = new Date('2026-06-01T12:00:00Z');
    expect(passExpiresAt(now).getTime()).toBe(now.getTime() + 45 * 86_400_000);
  });
});
