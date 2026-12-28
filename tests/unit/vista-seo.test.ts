import { describe, expect, it } from 'vitest';
import { origenEntradaCliente, paginaSegura } from '@/lib/vistaSeo';

/**
 * Medición de las superficies SEO (hueco 1 de la auditoría del 26-dic): el
 * detalle viaja como `src` de metrics_daily, que solo admite
 * ^[a-z0-9_]{1,20}$ y descarta EN SILENCIO lo que no cumple. Estas pruebas
 * blindan el saneo de la página y la lectura del origen en el cliente, que es
 * el espejo de entrySource/utmSourceOf del servidor (lib/metrics).
 */
const SRC_FORMAT = /^[a-z0-9_]{1,20}$/;
const HOST = 'www.lineamagica.es';

describe('paginaSegura: el id de la página como detalle válido', () => {
  it('convierte los guiones de los ids reales en «_»', () => {
    expect(paginaSegura('reyes-magos')).toBe('reyes_magos');
    expect(paginaSegura('rey-melchor')).toBe('rey_melchor');
    expect(paginaSegura('ratoncito-perez')).toBe('ratoncito_perez');
    expect(paginaSegura('carta-reyes')).toBe('carta_reyes');
    expect(paginaSegura('nombres-elfo')).toBe('nombres_elfo');
    expect(paginaSegura('prensa')).toBe('prensa');
  });

  it('quita acentos y mayúsculas', () => {
    expect(paginaSegura('Tió-de-Nadal')).toBe('tio_de_nadal');
    expect(paginaSegura('Papá-Noel')).toBe('papa_noel');
  });

  it('los ids largos se recortan sin mezclar páginas distintas', () => {
    const corta = paginaSegura('alternativa-videollamada');
    const larga = paginaSegura('alternativa-videollamada-reyes');
    expect(corta).toMatch(SRC_FORMAT);
    expect(larga).toMatch(SRC_FORMAT);
    expect(corta).not.toBe(larga);
    // El recorte conserva el arranque legible de la página.
    expect(corta.startsWith('alternativa_vid')).toBe(true);
    expect(larga.startsWith('alternativa_vid')).toBe(true);
  });

  it('un id de exactamente 20 queda intacto tras el saneo', () => {
    expect(paginaSegura('12345678901234567890')).toBe('12345678901234567890');
  });

  it('un id de 21 ya se recorta con hash y cumple el formato', () => {
    const r = paginaSegura('cuanto-deja-ratoncito'); // «cuanto_deja_ratoncito» son 21
    expect(r).toMatch(SRC_FORMAT);
    expect(r.startsWith('cuanto_deja_rat_')).toBe(true);
  });

  it('sin id reconocible devuelve «otra» y nunca un detalle inválido', () => {
    expect(paginaSegura('')).toBe('otra');
    expect(paginaSegura('---')).toBe('otra');
    expect(paginaSegura('¡¿!')).toBe('otra');
  });

  it('es idempotente: sanear dos veces no cambia el resultado', () => {
    for (const id of ['reyes-magos', 'alternativa-videollamada-reyes', 'Tió-de-Nadal', 'prensa']) {
      expect(paginaSegura(paginaSegura(id))).toBe(paginaSegura(id));
    }
  });

  it('todos los ids reales de landings y guías cumplen el formato', () => {
    const ids = [
      'papa-noel', 'reyes-magos', 'rey-melchor', 'rey-gaspar', 'rey-baltasar', 'ratoncito-perez',
      'elfo-navidad', 'olentzero', 'tio-de-nadal', 'apalpador', 'carta-elfo', 'carta-papa-noel',
      'carta-reyes', 'carta-ratoncito', 'carta-olentzero', 'carta-tio', 'carta-apalpador', 'audio-papa-noel',
      'nombres-elfo', 'renos-papa-noel', 'cuento-ratoncito', 'historia-reyes', 'escribir-reyes',
      'escribir-papa-noel', 'alternativa-videollamada', 'alternativa-videollamada-reyes',
      'sobre-linea-magica', 'mensaje-reyes', 'hablar-reyes', 'mensajes-elfo', 'prensa',
    ];
    for (const id of ids) expect(paginaSegura(id), id).toMatch(SRC_FORMAT);
    // Y ninguno colisiona con otro tras el saneo.
    const saneados = ids.map(paginaSegura);
    expect(new Set(saneados).size).toBe(ids.length);
  });
});

describe('origenEntradaCliente: el origen como en el servidor', () => {
  it('un ?src= válido manda, tal cual y en minúsculas', () => {
    expect(origenEntradaCliente('?src=piturda', '', '', HOST)).toBe('piturda');
    expect(origenEntradaCliente('?src=Piturda', '', '', HOST)).toBe('piturda');
    expect(origenEntradaCliente('src=bilbaoplanes', '', '', HOST)).toBe('bilbaoplanes');
  });

  it('el ?src= gana al utm_source si vienen los dos', () => {
    expect(origenEntradaCliente('?src=piturda&utm_source=whatsapp', '', '', HOST)).toBe('piturda');
  });

  it('traduce los utm_source conocidos al vocabulario de orígenes', () => {
    expect(origenEntradaCliente('?utm_source=whatsapp', '', '', HOST)).toBe('wa');
    expect(origenEntradaCliente('?utm_source=facebook', '', '', HOST)).toBe('fb');
    expect(origenEntradaCliente('?utm_source=telegram', '', '', HOST)).toBe('tg');
    expect(origenEntradaCliente('?utm_source=pequeplan', '', '', HOST)).toBe('pequeplanmadrid');
    expect(origenEntradaCliente('?utm_source=chatgpt.com', '', '', HOST)).toBe('chatgpt');
  });

  it('un utm_source propio (un medio, una newsletter) se registra saneado con su nombre', () => {
    expect(origenEntradaCliente('?utm_source=ladiversiva', '', '', HOST)).toBe('ladiversiva');
    expect(origenEntradaCliente('?utm_source=Planazo-Murcia', '', '', HOST)).toBe('planazo_murcia');
  });

  it('un ?src= inválido NO rescata el utm: cae al referer, como en el servidor', () => {
    expect(origenEntradaCliente('?src=mal%20src&utm_source=whatsapp', 'https://www.google.es/', '', HOST)).toBe('google');
    expect(origenEntradaCliente('?src=mal%20src&utm_source=whatsapp', '', '', HOST)).toBe('directo');
  });

  it('sin parámetros, el referer dice de dónde viene', () => {
    expect(origenEntradaCliente('', 'https://www.google.com/search?q=reyes', '', HOST)).toBe('google');
    expect(origenEntradaCliente('', 'https://www.bing.com/search?q=reyes', '', HOST)).toBe('buscador');
    expect(origenEntradaCliente('', 'https://www.instagram.com/p/xyz/', '', HOST)).toBe('ig');
    expect(origenEntradaCliente('', 'https://planazomurcia.com/linea-magica-reyes/', '', HOST)).toBe('otra_web');
  });

  it('venir de la propia web cuenta como «web», no como origen externo', () => {
    expect(origenEntradaCliente('', 'https://www.lineamagica.es/crear', '', HOST)).toBe('web');
    expect(origenEntradaCliente('', 'https://lineamagica.es/prensa', '', HOST)).toBe('web');
  });

  it('el navegador interno de una red identifica el origen aunque no haya referer', () => {
    expect(origenEntradaCliente('', '', 'Mozilla/5.0 (iPhone) Instagram 312.0.0.0', HOST)).toBe('ig');
    expect(origenEntradaCliente('', '', 'Mozilla/5.0 musical_ly_2023405010 JsSdk/1.0', HOST)).toBe('tt');
  });

  it('sin nada de lo anterior, la visita es directa', () => {
    expect(origenEntradaCliente('', '', 'Mozilla/5.0 (X11; Linux x86_64) Chrome/140.0', HOST)).toBe('directo');
    expect(origenEntradaCliente('', '', '', HOST)).toBe('directo');
  });

  it('el resultado siempre cumple el formato de metrics_daily', () => {
    const casos: [string, string, string][] = [
      ['?src=' + 'x'.repeat(40), '', ''],
      ['?utm_source=' + 'medio-'.repeat(10) + '.com', '', ''],
      ['', 'https://sub.dominio-rarisimo.example.org/pagina', ''],
      ['?utm_source=%C3%A9%C3%A9', '', ''],
    ];
    for (const [search, referrer, ua] of casos) {
      expect(origenEntradaCliente(search, referrer, ua, HOST), search).toMatch(SRC_FORMAT);
    }
  });
});
