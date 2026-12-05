import { describe, expect, it } from 'vitest';
import { sanitizeText } from '@/lib/sanitize';
import { daysUntil } from '@/lib/daysUntil';

describe('sanitizeText', () => {
  it('quita <, > y comillas invertidas', () => {
    expect(sanitizeText('<b>Hola</b> `mundo`')).toBe('bHola/b mundo');
  });
  it('colapsa espacios y recorta', () => {
    expect(sanitizeText('  Lucía \n\t  García  ')).toBe('Lucía García');
  });
  it('quita caracteres de control, de ancho cero y de dirección (bidi)', () => {
    expect(sanitizeText('Ho​la‮mundo\u0007')).toBe('Ho la mundo');
  });
  it('normaliza a NFC (e + acento combinado = é)', () => {
    expect(sanitizeText('José')).toBe('José');
  });
  it('un texto vacío o solo de basura queda vacío', () => {
    expect(sanitizeText(' <> ` ')).toBe('');
  });
});

describe('daysUntil (calendario de Madrid)', () => {
  const now = new Date('2026-12-05T12:00:00Z');
  it('cuenta los días hasta la fecha de este año', () => {
    expect(daysUntil(12, 25, now)).toBe(20);
  });
  it('hoy es 0', () => {
    expect(daysUntil(12, 5, now)).toBe(0);
  });
  it('si la fecha ya pasó, salta al año siguiente', () => {
    expect(daysUntil(12, 1, now)).toBe(361);
  });
  it('usa el día de Madrid, no el de UTC (23:30Z del 24-dic ya es 25-dic en Madrid)', () => {
    expect(daysUntil(12, 25, new Date('2026-12-24T23:30:00Z'))).toBe(0);
  });
});
