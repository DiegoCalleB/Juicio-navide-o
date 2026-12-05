import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PIN_REGEX, hashSecret, newRecoveryCode, normalizeRecovery, signUnlock, unlockCookieName, verifySecret, verifyUnlock } from '@/lib/pin';

beforeEach(() => vi.stubEnv('PASS_SECRET', 'secreto-de-pruebas-secreto-de-pruebas'));
afterEach(() => vi.unstubAllEnvs());

describe('PIN de los padres', () => {
  it('acepta de 4 a 6 cifras y rechaza el resto', () => {
    for (const ok of ['1234', '12345', '123456']) expect(PIN_REGEX.test(ok)).toBe(true);
    for (const bad of ['123', '1234567', 'abcd', '12 34', '']) expect(PIN_REGEX.test(bad)).toBe(false);
  });

  it('hashSecret/verifySecret: el PIN correcto valida y el incorrecto no', () => {
    const stored = hashSecret('4821');
    expect(stored.startsWith('scrypt$')).toBe(true);
    expect(stored).not.toContain('4821');
    expect(verifySecret('4821', stored)).toBe(true);
    expect(verifySecret('4822', stored)).toBe(false);
  });

  it('hashSecret usa sal: el mismo PIN da hashes distintos', () => {
    expect(hashSecret('4821')).not.toBe(hashSecret('4821'));
  });

  it('verifySecret tolera datos ausentes o corruptos sin lanzar', () => {
    expect(verifySecret('1234', null)).toBe(false);
    expect(verifySecret('1234', undefined)).toBe(false);
    expect(verifySecret('1234', 'basura')).toBe(false);
    expect(verifySecret('1234', 'scrypt$$')).toBe(false);
  });

  it('código de rescate: formato XXXX-XXXX-XXXX sin caracteres ambiguos', () => {
    const code = newRecoveryCode();
    expect(code).toMatch(/^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
    expect(newRecoveryCode()).not.toBe(code);
  });

  it('normalizeRecovery admite minúsculas, espacios y guiones', () => {
    expect(normalizeRecovery('ab2c-d3ef-g4hj')).toBe('AB2CD3EFG4HJ');
    expect(normalizeRecovery(' AB2C D3EF G4HJ ')).toBe('AB2CD3EFG4HJ');
  });
});

describe('desbloqueo firmado', () => {
  const now = 1_800_000_000_000;

  it('vale para su ámbito y antes de caducar', () => {
    const v = signUnlock('sala-1', now + 60_000);
    expect(verifyUnlock(v, 'sala-1', now)).toBe(true);
  });
  it('no vale para otro portal', () => {
    expect(verifyUnlock(signUnlock('sala-1', now + 60_000), 'sala-2', now)).toBe(false);
  });
  it('caduca', () => {
    expect(verifyUnlock(signUnlock('sala-1', now + 60_000), 'sala-1', now + 61_000)).toBe(false);
  });
  it('rechaza valores manipulados o vacíos', () => {
    const v = signUnlock('sala-1', now + 60_000);
    const [, mac] = v.split('.');
    expect(verifyUnlock(`${now + 9_999_999}.${mac}`, 'sala-1', now)).toBe(false);
    expect(verifyUnlock(`${v}x`, 'sala-1', now)).toBe(false);
    expect(verifyUnlock(undefined, 'sala-1', now)).toBe(false);
    expect(verifyUnlock('', 'sala-1', now)).toBe(false);
  });
  it('cambiar el secreto del servidor invalida las cookies existentes', () => {
    const v = signUnlock('sala-1', now + 60_000);
    vi.stubEnv('PASS_SECRET', 'otro-secreto-distinto-otro-secreto');
    expect(verifyUnlock(v, 'sala-1', now)).toBe(false);
  });
  it('el nombre de la cookie no revela el identificador', () => {
    expect(unlockCookieName('sala-1')).toMatch(/^lm_u_[0-9a-f]{12}$/);
    expect(unlockCookieName('sala-1')).not.toContain('sala-1');
  });
  it('sin secreto configurado falla con un mensaje claro', () => {
    vi.stubEnv('PASS_SECRET', '');
    vi.stubEnv('FINGERPRINT_SALT', '');
    expect(() => signUnlock('x', now)).toThrow(/PASS_SECRET/);
  });
});
