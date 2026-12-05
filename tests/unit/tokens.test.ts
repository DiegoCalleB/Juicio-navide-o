import { describe, expect, it } from 'vitest';
import { TOKEN_REGEX, deriveChildToken, deriveParentToken, hashToken, newFamilySeed, newToken } from '@/lib/tokens';

describe('tokens de capacidad', () => {
  it('newToken: 43 caracteres base64url y distintos cada vez', () => {
    const a = newToken();
    const b = newToken();
    expect(a).toMatch(TOKEN_REGEX);
    expect(b).toMatch(TOKEN_REGEX);
    expect(a).not.toBe(b);
  });

  it('hashToken: determinista, hexadecimal de 64 y no revela el token', () => {
    const t = newToken();
    expect(hashToken(t)).toBe(hashToken(t));
    expect(hashToken(t)).toMatch(/^[0-9a-f]{64}$/);
    expect(hashToken(t)).not.toContain(t);
  });

  it('deriveChildToken: determinista, con formato de token y distinto del de los padres', () => {
    const parent = newToken();
    const child = deriveChildToken(parent);
    expect(child).toBe(deriveChildToken(parent));
    expect(child).toMatch(TOKEN_REGEX);
    expect(child).not.toBe(parent);
  });

  it('deriveChildToken: cambiar la versión invalida el enlace anterior', () => {
    const parent = newToken();
    expect(deriveChildToken(parent, 1)).not.toBe(deriveChildToken(parent, 0));
    expect(deriveChildToken(parent, 1)).not.toBe(deriveChildToken(parent, 2));
  });

  it('deriveParentToken: depende de la familia y del seed de cada portal', () => {
    const fam = newToken();
    const seedA = newFamilySeed();
    const seedB = newFamilySeed();
    expect(deriveParentToken(fam, seedA)).toBe(deriveParentToken(fam, seedA));
    expect(deriveParentToken(fam, seedA)).not.toBe(deriveParentToken(fam, seedB));
    expect(deriveParentToken(newToken(), seedA)).not.toBe(deriveParentToken(fam, seedA));
    expect(deriveParentToken(fam, seedA)).toMatch(TOKEN_REGEX);
  });
});
