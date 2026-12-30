import { describe, expect, it } from 'vitest';
import {
  CARTA_LIMITES,
  CARTA_MAX_TOTAL,
  cartaTieneContenido,
  componerCarta,
  esPortalDeReyes,
  listaDeseos,
  saludoCarta,
  tituloCarta,
} from '@/lib/carta';

describe('esPortalDeReyes: solo los Reyes de verdad tienen carta', () => {
  it('admite a los tres Reyes y al portal de los tres juntos', () => {
    for (const id of ['melchor', 'gaspar', 'baltasar', 'reyes_magos']) {
      expect(esPortalDeReyes(id), id).toBe(true);
    }
  });

  it('deja fuera a la Befana aunque comparta el grupo «reyes» en el catálogo', () => {
    expect(esPortalDeReyes('befana')).toBe(false);
  });

  it('deja fuera al resto del catálogo', () => {
    for (const id of ['papa_noel', 'raton_perez', 'duende_chispa', 'olentzero', 'tio_nadal', 'apalpador', 'san_nicolas', 'tooth_fairy', '']) {
      expect(esPortalDeReyes(id), id).toBe(false);
    }
  });
});

describe('componerCarta: la plantilla de cinco partes de la guía', () => {
  it('compone el ejemplo de 5 a 7 años de /como-escribir-carta-reyes-magos', () => {
    const texto = componerCarta('reyes_magos', 'Lucía', {
      portado: 'Este año he aprendido a leer y he ayudado a recoger mis juguetes',
      deseos: ['un juego de mesa', 'unos patines', 'un libro de dinosaurios'],
      promesa: 'Gracias por todos los regalos',
    });
    expect(texto).toBe(
      [
        'Queridos Reyes Magos:',
        'Soy Lucía. Este año he aprendido a leer y he ayudado a recoger mis juguetes.',
        'Os pido un juego de mesa, unos patines y un libro de dinosaurios.',
        'Gracias por todos los regalos.',
        'Un beso,',
        'Lucía',
      ].join('\n'),
    );
  });

  it('compone el ejemplo de 3 a 4 años (al dictado) con dos deseos y la promesa del agua', () => {
    const texto = componerCarta('reyes_magos', 'Marco', {
      portado: 'Este año me he portado bien casi siempre',
      deseos: ['un tren', 'un cuento'],
      promesa: 'Os dejaré agua para los camellos. Gracias por venir',
    });
    expect(texto).toContain('Os pido un tren y un cuento.');
    expect(texto).toContain('Os dejaré agua para los camellos. Gracias por venir.');
    expect(texto.endsWith('Un beso,\nMarco')).toBe(true);
  });

  it('a un solo Rey se le saluda y se le pide en singular', () => {
    const texto = componerCarta('melchor', 'Alba', {
      portado: '',
      deseos: ['una bicicleta'],
      promesa: '',
    });
    expect(texto.startsWith('Querido Rey Melchor:\nSoy Alba.')).toBe(true);
    expect(texto).toContain('Te pido una bicicleta.');
    expect(saludoCarta('gaspar')).toBe('Querido Rey Gaspar:');
    expect(saludoCarta('baltasar')).toBe('Querido Rey Baltasar:');
  });

  it('sin deseos ni promesa, la carta es saludo, presentación y firma', () => {
    const texto = componerCarta('reyes_magos', 'Emma', { portado: '', deseos: ['', '  '], promesa: '' });
    expect(texto).toBe('Queridos Reyes Magos:\nSoy Emma.\nUn beso,\nEmma');
  });

  it('respeta la puntuación que ya traiga el peque y no duplica puntos', () => {
    const texto = componerCarta('reyes_magos', 'Leo', {
      portado: '¡He ayudado mucho en casa!',
      deseos: [],
      promesa: 'Gracias por todo.',
    });
    expect(texto).toContain('¡He ayudado mucho en casa!');
    expect(texto).toContain('Gracias por todo.');
    expect(texto).not.toContain('..');
  });

  it('ni con todos los campos al tope y el nombre más largo pasa de 600', () => {
    const texto = componerCarta('reyes_magos', 'A'.repeat(30), {
      portado: 'x'.repeat(1000),
      deseos: ['y'.repeat(500), 'z'.repeat(500), 'w'.repeat(500), 'v'.repeat(500)],
      promesa: 'p'.repeat(1000),
    });
    expect(texto.length).toBeLessThanOrEqual(CARTA_MAX_TOTAL);
  });

  it('aplica los topes por campo al componer', () => {
    const texto = componerCarta('gaspar', 'Nora', {
      portado: 'x'.repeat(CARTA_LIMITES.portado + 50),
      deseos: [],
      promesa: '',
    });
    expect(texto).toContain('x'.repeat(CARTA_LIMITES.portado));
    expect(texto).not.toContain('x'.repeat(CARTA_LIMITES.portado + 1));
  });
});

describe('listaDeseos: la lista a la española', () => {
  it('une uno, dos y tres deseos como se escriben en una carta', () => {
    expect(listaDeseos(['una bici'])).toBe('una bici');
    expect(listaDeseos(['una bici', 'un cuento'])).toBe('una bici y un cuento');
    expect(listaDeseos(['una bici', 'un cuento', 'unos patines'])).toBe('una bici, un cuento y unos patines');
  });
});

describe('cartaTieneContenido y tituloCarta', () => {
  it('una carta sin nada escrito no se envía', () => {
    expect(cartaTieneContenido({ portado: ' ', deseos: ['', ''], promesa: '' })).toBe(false);
    expect(cartaTieneContenido({ portado: '', deseos: ['un tren'], promesa: '' })).toBe(true);
    expect(cartaTieneContenido({ portado: 'Me he portado bien', deseos: [], promesa: '' })).toBe(true);
  });

  it('titula la tarjeta según el destinatario', () => {
    expect(tituloCarta('reyes_magos')).toBe('Carta a los Reyes Magos');
    expect(tituloCarta('melchor')).toBe('Carta al Rey Melchor');
    expect(tituloCarta('gaspar')).toBe('Carta al Rey Gaspar');
    expect(tituloCarta('baltasar')).toBe('Carta al Rey Baltasar');
  });
});

import { childLetterSchema } from '@/lib/schemas';

describe('childLetterSchema: la carta conserva su forma', () => {
  const carta = 'Querido Rey Melchor:\nSoy Leo.\nTe pido un juego de mesa.\nUn beso,\nLeo';

  it('acepta la marca de carta y conserva los saltos de línea', () => {
    const r = childLetterSchema.safeParse({ text: carta, letter: true });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.text).toBe(carta);
  });

  it('sanea sin aplanar: quita <> y colapsa espacios, no líneas', () => {
    const r = childLetterSchema.safeParse({ text: 'Hola  <b>Rey</b>\n\n\n\nSoy   Leo', letter: true });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.text).toBe('Hola bRey/b\n\nSoy Leo');
  });

  it('rechaza más de 600 caracteres y exige la marca literal', () => {
    expect(childLetterSchema.safeParse({ text: 'a'.repeat(601), letter: true }).success).toBe(false);
    expect(childLetterSchema.safeParse({ text: carta }).success).toBe(false);
  });
});
