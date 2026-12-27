import { describe, expect, it } from 'vitest';
import {
  VOICE_DEMO_SHARE_URL,
  voiceDemoShareCopyText,
  voiceDemoShareFileName,
  voiceDemoShareImageFileName,
  voiceDemoShareImagePath,
  voiceDemoShareMethod,
  voiceDemoShareText,
} from '@/lib/voice-demo-share';

/**
 * Compartir el audio de la prueba de voz: lo que circula es LA PUBLI COMPLETA, no un
 * archivo de voz suelto — el audio con la marca en el nombre, el retrato oficial del
 * personaje como pieza visual, el texto promocional entero (con la frase canónica de
 * qué es Línea Mágica) y el enlace siempre a casa, con www y su UTM. La decisión de
 * salida (nativo o alternativas) no deja a nadie tirado.
 */
describe('el enlace compartido', () => {
  it('apunta siempre a la portada con www y su UTM propio', () => {
    expect(VOICE_DEMO_SHARE_URL).toBe('https://www.lineamagica.es/?utm_source=prueba_voz&utm_medium=compartir&utm_campaign=audio');
  });
});

describe('voiceDemoShareText — el texto promocional que acompaña a la pieza', () => {
  it('es la publi completa: gancho con el personaje, qué es Línea Mágica y la invitación', () => {
    expect(voiceDemoShareText('Rey Melchor')).toBe(
      'Escucha esto: Rey Melchor dice lo que tú escribas 🎧 Es Línea Mágica: un chat privado donde los seres mágicos escriben y hablan a tu peque con el texto que prepara la familia. Pruébalo aquí 👇',
    );
  });

  it('nombra al personaje que lo dice y lleva la frase canónica del proyecto', () => {
    for (const nombre of ['Papá Noel', 'El Apalpador', 'El Ratoncito Pérez']) {
      const texto = voiceDemoShareText(nombre);
      expect(texto).toContain(`${nombre} dice lo que tú escribas`);
      expect(texto).toContain('un chat privado donde los seres mágicos escriben y hablan a tu peque con el texto que prepara la familia');
    }
  });

  it('no lleva la URL dentro: en el nativo viaja en su propio campo', () => {
    expect(voiceDemoShareText('Rey Melchor')).not.toContain('http');
  });
});

describe('voiceDemoShareCopyText — lo que se copia al portapapeles', () => {
  it('es la publi entera con el enlace dentro, listo para pegar en WhatsApp', () => {
    expect(voiceDemoShareCopyText('Rey Melchor')).toBe(`${voiceDemoShareText('Rey Melchor')}\n${VOICE_DEMO_SHARE_URL}`);
    expect(voiceDemoShareCopyText('Rey Melchor').endsWith(VOICE_DEMO_SHARE_URL)).toBe(true);
  });
});

describe('voiceDemoShareFileName — el audio viaja con la marca en el nombre', () => {
  it('audio/mpeg → mp3 (lo que devuelve hoy la API)', () => {
    expect(voiceDemoShareFileName('melchor', 'audio/mpeg')).toBe('voz-de-melchor-lineamagica.mp3');
  });

  it('audio/wav y audio/x-wav → wav', () => {
    expect(voiceDemoShareFileName('raton_perez', 'audio/wav')).toBe('voz-de-raton_perez-lineamagica.wav');
    expect(voiceDemoShareFileName('raton_perez', 'audio/x-wav')).toBe('voz-de-raton_perez-lineamagica.wav');
  });

  it('audio/mp4 → m4a y audio/ogg → ogg', () => {
    expect(voiceDemoShareFileName('papa_noel', 'audio/mp4')).toBe('voz-de-papa_noel-lineamagica.m4a');
    expect(voiceDemoShareFileName('gaspar', 'audio/ogg')).toBe('voz-de-gaspar-lineamagica.ogg');
  });

  it('ignora los parámetros del tipo y cae a mp3 si no lo conoce', () => {
    expect(voiceDemoShareFileName('baltasar', 'audio/mpeg; codecs=mp3')).toBe('voz-de-baltasar-lineamagica.mp3');
    expect(voiceDemoShareFileName('baltasar', '')).toBe('voz-de-baltasar-lineamagica.mp3');
    expect(voiceDemoShareFileName('baltasar', 'application/octet-stream')).toBe('voz-de-baltasar-lineamagica.mp3');
  });

  it('el nombre es un fichero válido, sin espacios ni caracteres raros', () => {
    for (const tipo of ['audio/mpeg', 'audio/wav', 'audio/mp4', 'audio/ogg', '']) {
      expect(voiceDemoShareFileName('duende_chispa', tipo)).toMatch(/^voz-de-duende_chispa-lineamagica\.[a-z0-9]+$/);
    }
  });
});

describe('la pieza visual de la publi — el retrato oficial del personaje', () => {
  it('apunta al retrato grande del personaje que ha hablado', () => {
    expect(voiceDemoShareImagePath('melchor')).toBe('/icons/characters/melchor-512.png');
    expect(voiceDemoShareImagePath('raton_perez')).toBe('/icons/characters/raton_perez-512.png');
    expect(voiceDemoShareImagePath('duende_chispa')).toBe('/icons/characters/duende_chispa-512.png');
  });

  it('su fichero también lleva la marca en el nombre', () => {
    expect(voiceDemoShareImageFileName('melchor')).toBe('retrato-de-melchor-lineamagica.png');
    expect(voiceDemoShareImageFileName('papa_noel')).toMatch(/^retrato-de-papa_noel-lineamagica\.png$/);
  });
});

describe('voiceDemoShareMethod — la decisión de salida', () => {
  it('con Web Share de ficheros, el camino es el nativo', () => {
    expect(voiceDemoShareMethod(true)).toBe('nativo');
  });

  it('sin Web Share de ficheros, se ofrecen las alternativas (descargar + copiar)', () => {
    expect(voiceDemoShareMethod(false)).toBe('alternativas');
  });
});

describe('los detalles del evento prueba_voz_compartir', () => {
  it('nativo, descarga y copiar cumplen el formato de metrics_daily (^[a-z0-9_]{1,20}$)', () => {
    for (const d of ['nativo', 'descarga', 'copiar']) {
      expect(d).toMatch(/^[a-z0-9_]{1,20}$/);
    }
  });
});
