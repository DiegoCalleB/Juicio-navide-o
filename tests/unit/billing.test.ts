import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  ANNUAL_PASS_FROM,
  FREE_GROUPS_PER_KID,
  annualPassActive,
  billingInfo,
  blackFridayWindow,
  currentPrice,
  derivePassTokens,
  donationPassThresholdCents,
  formatEuros,
  passExpiresAt,
} from '@/lib/billing';

/**
 * Dinero: precios, puerta por fecha del Pase anual y caducidades.
 * Las fechas se construyen con la hora de Madrid explícita (+01:00 en invierno)
 * para fijar los bordes al segundo.
 */
const ENV_KEYS = [
  'PASS_PRICE_CENTS',
  'PASS_PRICE_LAUNCH_CENTS',
  'PASS_PRICE_BLACKFRIDAY_CENTS',
  'PASS_LAUNCH_UNTIL',
  'BLACKFRIDAY',
  'BLACKFRIDAY_FROM',
  'BLACKFRIDAY_UNTIL',
  'PASS_SECRET',
  'FINGERPRINT_SALT',
  'STRIPE_SECRET_KEY',
] as const;

let saved: Record<string, string | undefined>;

beforeEach(() => {
  saved = {};
  for (const k of ENV_KEYS) {
    saved[k] = process.env[k];
    delete process.env[k];
  }
});

afterEach(() => {
  for (const k of ENV_KEYS) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
});

describe('currentPrice — PASS_PRICE_CENTS y sus bordes', () => {
  const now = new Date('2026-12-20T12:00:00+01:00');

  it('sin variable configurada, el precio por defecto es 399', () => {
    expect(currentPrice(now).cents).toBe(399);
  });

  it('lee el precio de la variable', () => {
    process.env.PASS_PRICE_CENTS = '499';
    expect(currentPrice(now).cents).toBe(499);
  });

  it('una variable no numérica cae al precio por defecto (no a 0 ni a NaN)', () => {
    process.env.PASS_PRICE_CENTS = 'cuatro-noventa-y-nueve';
    expect(currentPrice(now).cents).toBe(399);
  });

  it('cero y negativos caen al precio por defecto', () => {
    process.env.PASS_PRICE_CENTS = '0';
    expect(currentPrice(now).cents).toBe(399);
    process.env.PASS_PRICE_CENTS = '-499';
    expect(currentPrice(now).cents).toBe(399);
  });

  it('una variable vacía cae al precio por defecto', () => {
    process.env.PASS_PRICE_CENTS = '';
    expect(currentPrice(now).cents).toBe(399);
  });

  it('redondea los céntimos con decimales y tolera espacios', () => {
    process.env.PASS_PRICE_CENTS = '499.6';
    expect(currentPrice(now).cents).toBe(500);
    process.env.PASS_PRICE_CENTS = ' 499 ';
    expect(currentPrice(now).cents).toBe(499);
  });
});

describe('currentPrice — campaña de lanzamiento', () => {
  it('antes del fin del lanzamiento manda el precio de lanzamiento', () => {
    process.env.PASS_LAUNCH_UNTIL = '2026-12-20';
    process.env.PASS_PRICE_LAUNCH_CENTS = '349';
    const p = currentPrice(new Date('2026-12-19T23:59:59+01:00'));
    expect(p.launch).toBe(true);
    expect(p.cents).toBe(349);
  });

  it('al empezar el día del fin, el lanzamiento ya no aplica', () => {
    process.env.PASS_LAUNCH_UNTIL = '2026-12-20';
    process.env.PASS_PRICE_LAUNCH_CENTS = '349';
    const p = currentPrice(new Date('2026-12-20T00:00:00+01:00'));
    expect(p.launch).toBe(false);
    expect(p.cents).toBe(399);
  });
});

describe('blackFridayWindow y su precio', () => {
  it('empieza el 27 de noviembre a las 00:00 de Madrid, ni un segundo antes', () => {
    expect(blackFridayWindow(new Date('2026-11-26T23:59:59+01:00'))?.active).toBe(false);
    expect(blackFridayWindow(new Date('2026-11-27T00:00:00+01:00'))?.active).toBe(true);
  });

  it('el 30 de noviembre es el último día, entero', () => {
    expect(blackFridayWindow(new Date('2026-11-30T23:59:59+01:00'))?.active).toBe(true);
    expect(blackFridayWindow(new Date('2026-12-01T00:00:00+01:00'))?.active).toBe(false);
  });

  it('en Black Friday el precio es el de la campaña (299 por defecto)', () => {
    const now = new Date('2026-11-28T12:00:00+01:00');
    expect(currentPrice(now)).toMatchObject({ cents: 299, blackFriday: true });
    process.env.PASS_PRICE_BLACKFRIDAY_CENTS = '279';
    expect(currentPrice(now).cents).toBe(279);
  });

  it('con BLACKFRIDAY=0 no hay ventana', () => {
    process.env.BLACKFRIDAY = '0';
    expect(blackFridayWindow(new Date('2026-11-28T12:00:00+01:00'))).toBeNull();
  });
});

describe('annualPassActive — la puerta por fecha del Pase anual', () => {
  it('la puerta es el 26-dic-2026 a las 00:00 de Madrid', () => {
    expect(ANNUAL_PASS_FROM).toBe(Date.parse('2026-12-26T00:00:00+01:00'));
  });

  it('un segundo antes manda el modelo de Navidad; en la puerta, el anual', () => {
    expect(annualPassActive(new Date('2026-12-25T22:59:59Z'))).toBe(false);
    expect(annualPassActive(new Date('2026-12-25T23:00:00Z'))).toBe(true);
    expect(annualPassActive(new Date('2027-06-15T12:00:00+02:00'))).toBe(true);
  });
});

describe('passExpiresAt — modelo de Navidad (compras anteriores a la puerta)', () => {
  it('en plena temporada caduca el 20 de enero a las 23:59 UTC', () => {
    expect(passExpiresAt(new Date('2026-12-25T22:59:59Z')).toISOString()).toBe('2027-01-20T23:59:00.000Z');
    expect(passExpiresAt(new Date('2026-01-10T12:00:00Z')).toISOString()).toBe('2026-01-20T23:59:00.000Z');
  });

  it('comprado a menos de 7 días del cierre, garantiza el mínimo de 7 días', () => {
    expect(passExpiresAt(new Date('2026-01-19T12:00:00Z')).toISOString()).toBe('2026-01-26T12:00:00.000Z');
  });

  it('fuera de temporada (a más de 130 días del cierre) dura 45 días', () => {
    expect(passExpiresAt(new Date('2026-06-01T12:00:00Z')).toISOString()).toBe('2026-07-16T12:00:00.000Z');
  });
});

describe('passExpiresAt — modelo anual (+12 meses rodantes)', () => {
  it('desde la misma puerta, la caducidad es un año después, al segundo', () => {
    expect(passExpiresAt(new Date('2026-12-25T23:00:00Z')).toISOString()).toBe('2027-12-25T23:00:00.000Z');
  });

  it('un 28 de febrero caduca el 28 de febrero del año siguiente', () => {
    expect(passExpiresAt(new Date('2027-02-28T12:00:00Z')).toISOString()).toBe('2028-02-28T12:00:00.000Z');
  });

  it('un 29 de febrero (año bisiesto) rueda al 1 de marzo del año siguiente', () => {
    // Comportamiento de Date.setUTCFullYear: el 29-feb-2029 no existe y rueda a 1-mar.
    // Queda fijado por este test: si un día se quiere 28-feb, hay que cambiarlo a propósito.
    expect(passExpiresAt(new Date('2028-02-29T12:00:00Z')).toISOString()).toBe('2029-03-01T12:00:00.000Z');
  });

  it('un 31 de diciembre caduca el 31 de diciembre del año siguiente', () => {
    expect(passExpiresAt(new Date('2027-12-31T23:00:00Z')).toISOString()).toBe('2028-12-31T23:00:00.000Z');
  });
});

describe('donationPassThresholdCents — el umbral que activa el Pase al apoyar', () => {
  it('sigue al precio normal del Pase y a su defecto (399)', () => {
    expect(donationPassThresholdCents()).toBe(399);
    process.env.PASS_PRICE_CENTS = '499';
    expect(donationPassThresholdCents()).toBe(499);
    process.env.PASS_PRICE_CENTS = 'basura';
    expect(donationPassThresholdCents()).toBe(399);
  });
});

describe('formatEuros', () => {
  it('formatea en español, con coma decimal', () => {
    expect(formatEuros(499)).toBe('4,99 €');
    expect(formatEuros(399)).toBe('3,99 €');
    expect(formatEuros(0)).toBe('0,00 €');
    expect(formatEuros(5)).toBe('0,05 €');
    expect(formatEuros(123456)).toBe('1234,56 €');
  });
});

describe('derivePassTokens — el token del pase derivado de la sesión', () => {
  it('es determinista para la misma sesión y distinto entre sesiones', () => {
    process.env.PASS_SECRET = 'secreto-de-pruebas-de-32-caracteres';
    const a = derivePassTokens('cs_test_1234567890');
    const b = derivePassTokens('cs_test_1234567890');
    const c = derivePassTokens('cs_test_otra_sesion');
    expect(a.pass).toBe(b.pass);
    expect(a.pass).not.toBe(c.pass);
    expect(a.pass.length).toBeGreaterThan(20);
  });

  it('sin secreto válido (o con uno corto) se niega a derivar', () => {
    expect(() => derivePassTokens('cs_test_1234567890')).toThrow();
    process.env.PASS_SECRET = 'corto';
    expect(() => derivePassTokens('cs_test_1234567890')).toThrow();
  });

  it('acepta FINGERPRINT_SALT como secreto de reserva', () => {
    process.env.FINGERPRINT_SALT = 'sal-de-reserva-suficientemente-larga';
    expect(derivePassTokens('cs_test_1234567890').pass.length).toBeGreaterThan(20);
  });
});

describe('billingInfo — lo que ven las pantallas de los padres', () => {
  it('antes de la puerta: modelo de Navidad y precio por defecto', () => {
    const info = billingInfo(new Date('2026-12-20T12:00:00+01:00'));
    expect(info.annual).toBe(false);
    expect(info.price).toBe('3,99 €');
    expect(info.freeGroups).toBe(FREE_GROUPS_PER_KID);
  });

  it('desde la puerta: modelo anual y el precio configurado', () => {
    process.env.PASS_PRICE_CENTS = '499';
    const info = billingInfo(new Date('2026-12-26T00:00:00+01:00'));
    expect(info.annual).toBe(true);
    expect(info.price).toBe('4,99 €');
  });

  it('la cuota gratis por peque es 2 por defecto', () => {
    expect(FREE_GROUPS_PER_KID).toBe(2);
  });
});
