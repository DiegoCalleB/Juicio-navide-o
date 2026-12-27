import { describe, expect, it } from 'vitest';
import { VOICE_DEMO_SHARE_URL, voiceDemoShareFileName, voiceDemoShareMethod, voiceDemoShareText } from '@/lib/voice-demo-share';

/**
 * Compartir el audio de la prueba de voz: el enlace siempre vuelve a casa (con www
 * y su UTM), el texto nombra al personaje, el nombre del fichero sigue al tipo real
 * del audio y la decisión de salida (nativo o alternativas) no deja a nadie tirado.
 */
describe('el enlace compartido', () => {
  it('apunta siempre a la portada con www y su UTM propio', () => {
    expect(VOICE_DEMO_SHARE_URL).toBe('https://www.lineamagica.es/?utm_source=prueba_voz&utm_medium=compartir&utm_campaign=audio');
  });
});

describe('voiceDemoShareText — el texto que acompaña al audio', () => {
  it('nombra al personaje que lo dice', () => {
    expect(voiceDemoShareText('Rey Melchor')).toBe('Escucha esto: Rey Melchor dice lo que tú escribas. Lo he probado aquí 👇');
    expect(voiceDemoShareText('Papá Noel')).toContain('Papá Noel dice lo que tú escribas');
    expect(voiceDemoShareText('El Apalpador')).toContain('El Apalpador dice lo que tú escribas');
  });
});

describe('voiceDemoShareFileName — la extensión sigue al tipo real del audio', () => {
  it('audio/mpeg → mp3 (lo que devuelve hoy la API)', () => {
    expect(voiceDemoShareFileName('melchor', 'audio/mpeg')).toBe('linea-magica-melchor.mp3');
  });

  it('audio/wav y audio/x-wav → wav', () => {
    expect(voiceDemoShareFileName('raton_perez', 'audio/wav')).toBe('linea-magica-raton_perez.wav');
    expect(voiceDemoShareFileName('raton_perez', 'audio/x-wav')).toBe('linea-magica-raton_perez.wav');
  });

  it('audio/mp4 → m4a y audio/ogg → ogg', () => {
    expect(voiceDemoShareFileName('papa_noel', 'audio/mp4')).toBe('linea-magica-papa_noel.m4a');
    expect(voiceDemoShareFileName('gaspar', 'audio/ogg')).toBe('linea-magica-gaspar.ogg');
  });

  it('ignora los parámetros del tipo y cae a mp3 si no lo conoce', () => {
    expect(voiceDemoShareFileName('baltasar', 'audio/mpeg; codecs=mp3')).toBe('linea-magica-baltasar.mp3');
    expect(voiceDemoShareFileName('baltasar', '')).toBe('linea-magica-baltasar.mp3');
    expect(voiceDemoShareFileName('baltasar', 'application/octet-stream')).toBe('linea-magica-baltasar.mp3');
  });

  it('el nombre es un fichero válido, sin espacios ni caracteres raros', () => {
    for (const tipo of ['audio/mpeg', 'audio/wav', 'audio/mp4', 'audio/ogg', '']) {
      expect(voiceDemoShareFileName('duende_chispa', tipo)).toMatch(/^linea-magica-duende_chispa\.[a-z0-9]+$/);
    }
  });
});

describe('voiceDemoShareMethod — la decisión de salida', () => {
  it('con Web Share de ficheros, el camino es el nativo', () => {
    expect(voiceDemoShareMethod(true)).toBe('nativo');
  });

  it('sin Web Share de ficheros, se ofrecen las alternativas (descarga + copiar)', () => {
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
