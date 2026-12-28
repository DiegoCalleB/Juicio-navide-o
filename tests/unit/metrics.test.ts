import { describe, expect, it } from 'vitest';
import { EVENTS, madridDay, sourceOf, utmSourceOf } from '@/lib/metrics';

/**
 * Medición: el parseo de orígenes. Aquí se perdía atribución en silencio
 * (el UTM de Peque Plan, dic-2026): estos tests fijan el vocabulario.
 */
describe('sourceOf — ?src= manda, con su formato estricto', () => {
  it('acepta un origen bien formado y lo normaliza a minúsculas', () => {
    expect(sourceOf('piturda', null)).toBe('piturda');
    expect(sourceOf('Piturda', null)).toBe('piturda');
    expect(sourceOf('tt_c19', null)).toBe('tt_c19');
  });

  it('el botón de compartir del héroe (?src=web_compartir) se atribuye tal cual', () => {
    expect(sourceOf('web_compartir', null)).toBe('web_compartir');
    expect(sourceOf('Web_Compartir', null)).toBe('web_compartir');
  });

  it('un ?src= con «:» o demasiado largo NO se acepta: cae al resto de señales', () => {
    expect(sourceOf('whatsapp:melchor', null, null)).toBe('directo');
    expect(sourceOf('a'.repeat(21), null, null)).toBe('directo');
    expect(sourceOf('con espacios', null, null)).toBe('directo');
  });

  it('sin ?src= válido, el navegador interno de la red delata el origen', () => {
    expect(sourceOf(null, null, 'Mozilla/5.0 (iPhone) Instagram 300.0')).toBe('ig');
    expect(sourceOf('mal!', null, 'Mozilla/5.0 musical_ly_2024')).toBe('tt');
    expect(sourceOf(null, null, 'Mozilla/5.0 [FBAN/FBIOS;FBAV/440.0]')).toBe('fb');
  });

  it('el Referer se traduce al vocabulario de orígenes', () => {
    expect(sourceOf(null, 'https://www.google.com/search?q=x')).toBe('google');
    expect(sourceOf(null, 'https://instagram.com/p/abc')).toBe('ig');
    expect(sourceOf(null, 'https://www.tiktok.com/@x/video/1')).toBe('tt');
    expect(sourceOf(null, 'https://un-medio-desconocido.es/nota')).toBe('otra_web');
  });

  it('navegar dentro de la propia web cuenta como «web», no como origen externo', () => {
    expect(sourceOf(null, 'https://www.lineamagica.es/crear', null, 'www.lineamagica.es')).toBe('web');
    expect(sourceOf(null, 'https://lineamagica.es/prensa', null, 'www.lineamagica.es')).toBe('web');
  });

  it('sin ninguna señal, el origen es «directo»; un Referer roto no rompe nada', () => {
    expect(sourceOf(null, null, null)).toBe('directo');
    expect(sourceOf(undefined, undefined, undefined)).toBe('directo');
    expect(sourceOf(null, 'esto no es una url', null)).toBe('directo');
  });
});

describe('utmSourceOf — los utm_source de compartir y de campañas', () => {
  it('los conocidos se traducen al vocabulario corto', () => {
    expect(utmSourceOf('whatsapp')).toBe('wa');
    expect(utmSourceOf('WhatsApp')).toBe('wa');
    expect(utmSourceOf('facebook')).toBe('fb');
    expect(utmSourceOf('telegram')).toBe('tg');
    expect(utmSourceOf('pinterest')).toBe('pin');
    expect(utmSourceOf('native')).toBe('compartido');
    expect(utmSourceOf('copy')).toBe('compartido');
    expect(utmSourceOf('app')).toBe('app');
    expect(utmSourceOf('pequeplan')).toBe('pequeplanmadrid');
    expect(utmSourceOf('pequeplanmadrid')).toBe('pequeplanmadrid');
  });

  it('con dominio manda la primera etiqueta (chatgpt.com → chatgpt)', () => {
    expect(utmSourceOf('chatgpt.com')).toBe('chatgpt');
    expect(utmSourceOf('CHATGPT')).toBe('chatgpt');
  });

  it('un medio desconocido se registra saneado con su nombre, no se descarta', () => {
    expect(utmSourceOf('piturda')).toBe('piturda');
    expect(utmSourceOf('  Piturda  ')).toBe('piturda');
    expect(utmSourceOf('un-medio-raro')).toBe('un_medio_raro');
    expect(utmSourceOf('unmedioconunnombredemasiadolargo')).toBe('unmedioconunnombrede'); // 20 caracteres exactos
  });

  it('vacío o sin nada aprovechable devuelve undefined (no un origen falso)', () => {
    expect(utmSourceOf(undefined)).toBeUndefined();
    expect(utmSourceOf(null)).toBeUndefined();
    expect(utmSourceOf('')).toBeUndefined();
    expect(utmSourceOf('   ')).toBeUndefined();
    expect(utmSourceOf('...')).toBeUndefined();
  });

  it('todo resultado cumple el formato de metrics_daily: ^[a-z0-9_]{1,20}$', () => {
    for (const raw of ['whatsapp', 'Piturda.com', 'un-medio-raro', 'algo con espacios', 'ñandú', 'a'.repeat(40)]) {
      const out = utmSourceOf(raw);
      if (out !== undefined) expect(out).toMatch(/^[a-z0-9_]{1,20}$/);
    }
  });
});

describe('madridDay — el día de las métricas es el de Madrid', () => {
  it('en invierno (UTC+1) el día cambia a las 23:00 UTC', () => {
    expect(madridDay(new Date('2026-12-26T22:59:59Z'))).toBe('2026-12-26');
    expect(madridDay(new Date('2026-12-26T23:00:00Z'))).toBe('2026-12-27');
  });

  it('en verano (UTC+2) el día cambia a las 22:00 UTC', () => {
    expect(madridDay(new Date('2026-07-01T21:59:59Z'))).toBe('2026-07-01');
    expect(madridDay(new Date('2026-07-01T22:00:00Z'))).toBe('2026-07-02');
  });
});

describe('EVENTS — la lista cerrada de eventos', () => {
  it('no tiene duplicados y todos cumplen el formato de nombre', () => {
    expect(new Set(EVENTS).size).toBe(EVENTS.length);
    for (const ev of EVENTS) expect(ev).toMatch(/^[a-z0-9_]+$/);
  });

  it('contiene los eventos del embudo y del Pase anual', () => {
    for (const ev of ['landing', 'portal_creado', 'primer_mensaje', 'familia_nueva', 'ratoncito_tarjeta_vista', 'ratoncito_tarjeta_clic', 'extra_pase_bloqueo']) {
      expect(EVENTS).toContain(ev);
    }
  });
});
