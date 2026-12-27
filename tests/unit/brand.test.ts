import { afterEach, describe, expect, it } from 'vitest';
import { heroFor, seasonPhase } from '@/lib/brand';

/**
 * Fases de temporada de la portada (lib/brand): los bordes se fijan con la
 * fecha de Madrid exacta, al segundo donde la regla cambia de día.
 */
const mad = (iso: string) => new Date(iso);

afterEach(() => {
  delete process.env.ELF_ARRIVAL_DATE;
});

describe('seasonPhase — bordes de cada fase', () => {
  it('mediados de octubre: Ratoncito hasta el 14 y escaparate de Navidad desde el 15 (comportamiento actual)', () => {
    expect(seasonPhase(mad('2026-10-14T12:00:00+01:00'))).toBe('raton');
    expect(seasonPhase(mad('2026-10-15T12:00:00+01:00'))).toBe('noel');
    expect(seasonPhase(mad('2026-10-31T23:59:59+01:00'))).toBe('noel');
  });

  it('el 1 de noviembre empieza la cuenta atrás del elfo', () => {
    expect(seasonPhase(mad('2026-11-01T00:00:00+01:00'))).toBe('elf-pre');
    expect(seasonPhase(mad('2026-11-30T23:59:59+01:00'))).toBe('elf-pre');
  });

  it('el elfo llega el 1 de diciembre y manda hasta el 11', () => {
    expect(seasonPhase(mad('2026-12-01T00:00:00+01:00'))).toBe('elf');
    expect(seasonPhase(mad('2026-12-11T23:59:59+01:00'))).toBe('elf');
  });

  it('Papá Noel protagoniza del 12 al 24 de diciembre', () => {
    expect(seasonPhase(mad('2026-12-12T00:00:00+01:00'))).toBe('noel');
    expect(seasonPhase(mad('2026-12-24T23:59:59+01:00'))).toBe('noel');
  });

  it('Reyes: del 25 de diciembre al 6 de enero, con el borde al segundo en UTC', () => {
    expect(seasonPhase(new Date('2026-12-24T22:59:59Z'))).toBe('noel'); // 24-dic 23:59:59 en Madrid
    expect(seasonPhase(new Date('2026-12-24T23:00:00Z'))).toBe('reyes'); // 25-dic 00:00 en Madrid
    expect(seasonPhase(mad('2027-01-01T12:00:00+01:00'))).toBe('reyes');
    expect(seasonPhase(new Date('2027-01-06T22:59:59Z'))).toBe('reyes'); // 6-ene 23:59:59 en Madrid
    expect(seasonPhase(new Date('2027-01-06T23:00:00Z'))).toBe('raton'); // 7-ene 00:00 en Madrid
  });

  it('el resto del año manda el Ratoncito', () => {
    expect(seasonPhase(mad('2027-01-07T00:00:00+01:00'))).toBe('raton');
    expect(seasonPhase(mad('2027-03-15T12:00:00+01:00'))).toBe('raton');
    expect(seasonPhase(mad('2027-07-20T12:00:00+02:00'))).toBe('raton');
  });
});

describe('heroFor — personaje preseleccionado y cuentas atrás', () => {
  it('cada fase preselecciona a su personaje', () => {
    expect(heroFor(mad('2026-11-15T12:00:00+01:00')).defaultCharacter).toBe('duende_chispa');
    expect(heroFor(mad('2026-12-05T12:00:00+01:00')).defaultCharacter).toBe('duende_chispa');
    expect(heroFor(mad('2026-12-20T12:00:00+01:00')).defaultCharacter).toBe('papa_noel');
    expect(heroFor(mad('2026-12-28T12:00:00+01:00')).defaultCharacter).toBe('melchor');
    expect(heroFor(mad('2027-02-10T12:00:00+01:00')).defaultCharacter).toBe('raton_perez');
  });

  it('la fase del héroe coincide con seasonPhase', () => {
    for (const iso of ['2026-11-15T12:00:00+01:00', '2026-12-05T12:00:00+01:00', '2026-12-20T12:00:00+01:00', '2026-12-28T12:00:00+01:00', '2027-02-10T12:00:00+01:00']) {
      const now = mad(iso);
      expect(heroFor(now).phase).toBe(seasonPhase(now));
    }
  });

  it('cuenta atrás de Reyes: días, víspera y día de Reyes', () => {
    expect(heroFor(mad('2026-12-26T12:00:00+01:00')).countdown).toBe('Faltan 11 días para Reyes');
    expect(heroFor(mad('2027-01-05T12:00:00+01:00')).countdown).toBe('¡Mañana vienen los Reyes!');
    expect(heroFor(mad('2027-01-06T12:00:00+01:00')).countdown).toBe('¡Feliz día de Reyes!');
  });

  it('cuenta atrás de Navidad y del elfo', () => {
    expect(heroFor(mad('2026-12-23T12:00:00+01:00')).countdown).toBe('Faltan 2 días para Navidad');
    expect(heroFor(mad('2026-12-24T12:00:00+01:00')).countdown).toBe('¡Mañana es Navidad!');
    expect(heroFor(mad('2026-11-29T12:00:00+01:00')).countdown).toBe('Llega el 1 de diciembre · faltan 2 días');
    expect(heroFor(mad('2026-11-30T12:00:00+01:00')).countdown).toBe('¡Llega mañana!');
  });

  it('en el escaparate anticipado de octubre no hay cuenta atrás de Navidad', () => {
    expect(heroFor(mad('2026-10-20T12:00:00+02:00')).countdown).toBeNull();
  });
});
