import { describe, expect, it } from 'vitest';
import { enPlural, esPersonajePlural } from '@/lib/plural';
import { CHARACTER_IDS } from '@/lib/characters';

describe('esPersonajePlural', () => {
  it('solo los tres Reyes a la vez hablan en plural', () => {
    expect(esPersonajePlural('reyes_magos')).toBe(true);
    for (const id of CHARACTER_IDS) {
      if (id !== 'reyes_magos') expect(esPersonajePlural(id)).toBe(false);
    }
  });

  it('un id desconocido se trata como singular', () => {
    expect(esPersonajePlural('personaje_que_no_existe')).toBe(false);
    expect(esPersonajePlural('')).toBe(false);
  });
});

describe('enPlural', () => {
  it('elige la forma plural para los tres Reyes', () => {
    expect(enPlural('reyes_magos', 'ha', 'han')).toBe('han');
    expect(enPlural('reyes_magos', 'contestará', 'contestarán')).toBe('contestarán');
    expect(enPlural('reyes_magos', 'enviará', 'enviarán')).toBe('enviarán');
  });

  it('elige la forma singular para el resto de personajes', () => {
    expect(enPlural('melchor', 'ha', 'han')).toBe('ha');
    expect(enPlural('papa_noel', 'contestará', 'contestarán')).toBe('contestará');
    expect(enPlural('raton_perez', 'enviará', 'enviarán')).toBe('enviará');
  });
});
