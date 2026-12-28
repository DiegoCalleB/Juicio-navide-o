import { afterEach, describe, expect, it } from 'vitest';
import { cabalgataFor, heroFor, seasonPhase } from '@/lib/brand';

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
    expect(heroFor(mad('2027-01-05T12:00:00+01:00')).countdown).toBe('Esta noche vienen los Reyes'); // 5-ene: modo cabalgata de día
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

describe('cabalgataFor — subfase del 5 de enero', () => {
  it('fuera del 5 de enero no hay modo cabalgata', () => {
    expect(cabalgataFor(mad('2027-01-04T23:59:59+01:00'))).toBeNull();
    expect(cabalgataFor(mad('2027-01-06T00:00:00+01:00'))).toBeNull();
    expect(cabalgataFor(mad('2026-12-25T12:00:00+01:00'))).toBeNull();
    expect(cabalgataFor(mad('2027-01-07T12:00:00+01:00'))).toBeNull();
  });

  it('el 5 de enero: día hasta las 16:59 y noche desde las 17:00 (hora de Madrid)', () => {
    expect(cabalgataFor(mad('2027-01-05T00:00:00+01:00'))).toBe('dia');
    expect(cabalgataFor(mad('2027-01-05T16:59:59+01:00'))).toBe('dia');
    expect(cabalgataFor(mad('2027-01-05T17:00:00+01:00'))).toBe('noche');
    expect(cabalgataFor(mad('2027-01-05T23:59:59+01:00'))).toBe('noche');
    // Los mismos bordes vistos en UTC: el cambio de día es a las 16:00Z y el de noche a las 23:00Z del día 4.
    expect(cabalgataFor(new Date('2027-01-05T15:59:59Z'))).toBe('dia'); // 16:59:59 en Madrid
    expect(cabalgataFor(new Date('2027-01-05T16:00:00Z'))).toBe('noche'); // 17:00 en Madrid
    expect(cabalgataFor(new Date('2027-01-04T23:00:00Z'))).toBe('dia'); // 5-ene 00:00 en Madrid
  });
});

describe('heroFor — modo cabalgata el 5 de enero', () => {
  it('de día el héroe habla de la cabalgata y de dejar el portal listo', () => {
    const hero = heroFor(mad('2027-01-05T10:00:00+01:00'));
    expect(hero.phase).toBe('reyes');
    expect(hero.cabalgata).toBe('dia');
    expect(hero.title).toBe('¡Hoy es la cabalgata! Esta noche los Reyes pasan por tu casa');
    expect(hero.subtitle).toContain('antes de ir a verlos');
    expect(hero.defaultCharacter).toBe('melchor');
  });

  it('de tarde-noche los Reyes ya están en la calle', () => {
    const hero = heroFor(mad('2027-01-05T19:30:00+01:00'));
    expect(hero.phase).toBe('reyes');
    expect(hero.cabalgata).toBe('noche');
    expect(hero.title).toBe('Los Reyes ya recorren las calles… esta noche entran en tu casa');
    expect(hero.subtitle).toContain('antes de que lleguen');
    expect(hero.countdown).toBe('¡Esta noche entran en tu casa!');
  });

  it('el 4 y el 6 de enero el héroe de Reyes es el normal, sin señal de cabalgata', () => {
    const antes = heroFor(mad('2027-01-04T23:59:59+01:00'));
    expect(antes.cabalgata).toBeNull();
    expect(antes.title).toBe('Que los Reyes Magos le contesten a tu peque');
    const despues = heroFor(mad('2027-01-06T00:00:00+01:00'));
    expect(despues.cabalgata).toBeNull();
    expect(despues.title).toBe('Que los Reyes Magos le contesten a tu peque');
    expect(despues.countdown).toBe('¡Feliz día de Reyes!');
  });

  it('fuera de Reyes la señal de cabalgata siempre es null', () => {
    for (const iso of ['2026-11-15T12:00:00+01:00', '2026-12-20T12:00:00+01:00', '2027-02-10T12:00:00+01:00']) {
      expect(heroFor(mad(iso)).cabalgata).toBeNull();
    }
  });
});
