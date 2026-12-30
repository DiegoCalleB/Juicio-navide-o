import { describe, expect, it } from 'vitest';
import { appendDictado, dictadoErrorAviso, dictadoExtForMime, DICTADO_ERROR_MENSAJES, DICTADO_PANEL_MAX_SEGUNDOS } from '@/lib/dictado';

/**
 * La lógica pura del dictado de los padres: la extensión que se manda a
 * /api/transcribe según el formato que grabó el navegador, y cómo la
 * transcripción se añade al texto que ya había en el compositor sin pisarlo
 * (dolor P1: dictar el mensaje entero sin perder lo ya escrito).
 */
describe('dictadoExtForMime — la extensión según el formato de MediaRecorder', () => {
  it('webm de Chrome/Android, con y sin códec pegado', () => {
    expect(dictadoExtForMime('audio/webm')).toBe('webm');
    expect(dictadoExtForMime('audio/webm;codecs=opus')).toBe('webm');
  });

  it('mp4 de Safari se manda como m4a', () => {
    expect(dictadoExtForMime('audio/mp4')).toBe('m4a');
    expect(dictadoExtForMime('audio/mp4;codecs=mp4a.40.2')).toBe('m4a');
  });

  it('ogg de Firefox, con y sin códec pegado', () => {
    expect(dictadoExtForMime('audio/ogg')).toBe('ogg');
    expect(dictadoExtForMime('audio/ogg;codecs=opus')).toBe('ogg');
  });

  it('cualquier otra cosa cae a webm, el formato por defecto de la grabadora', () => {
    expect(dictadoExtForMime('audio/wav')).toBe('webm');
    expect(dictadoExtForMime('audio/mpeg')).toBe('webm');
    expect(dictadoExtForMime('')).toBe('webm');
  });
});

describe('appendDictado — la transcripción se añade sin pisar lo ya escrito', () => {
  it('con el campo vacío, la transcripción entra tal cual (recortada)', () => {
    expect(appendDictado('', '  Hola, Lucía, esta noche paso por tu casa.  ', 300)).toBe('Hola, Lucía, esta noche paso por tu casa.');
  });

  it('con texto previo, junta con un solo espacio', () => {
    expect(appendDictado('Hola, Lucía.', 'Esta noche paso por tu casa.', 300)).toBe('Hola, Lucía. Esta noche paso por tu casa.');
  });

  it('los espacios y saltos finales del texto previo no se duplican', () => {
    expect(appendDictado('Hola, Lucía.  \n', 'Esta noche paso.', 300)).toBe('Hola, Lucía. Esta noche paso.');
  });

  it('si el previo es solo espacios, manda la transcripción', () => {
    expect(appendDictado('   ', 'Esta noche paso.', 300)).toBe('Esta noche paso.');
  });

  it('una transcripción vacía no toca el texto', () => {
    expect(appendDictado('Hola, Lucía.', '', 300)).toBe('Hola, Lucía.');
    expect(appendDictado('Hola, Lucía.', '   ', 300)).toBe('Hola, Lucía.');
    expect(appendDictado('', '', 300)).toBe('');
  });

  it('aplica el tope del compositor al añadir, como el maxLength al teclear', () => {
    const previo = 'x'.repeat(290);
    const out = appendDictado(previo, 'y'.repeat(50), 300);
    expect(out.length).toBe(300);
    expect(out.startsWith(previo + ' ')).toBe(true);
  });

  it('el tope también manda cuando la transcripción sola ya lo supera', () => {
    expect(appendDictado('', 'z'.repeat(400), 300).length).toBe(300);
  });
});

describe('el tope de grabación del panel', () => {
  it('es un minuto: un mensaje entero de padre, no una frase de demo', () => {
    expect(DICTADO_PANEL_MAX_SEGUNDOS).toBe(60);
  });
});

/**
 * El aviso cuando el micrófono falla en la prueba de voz. El caso caro: un socio
 * incrusta /embed/voz sin allow="microphone" (La Diversiva, Planazo) y el dictado
 * moría con un «no he podido» genérico que no decía dónde estaba el arreglo.
 * Solo ese caso —embed, dentro de un iframe, permiso denegado— merece el aviso
 * nuevo; todo lo demás conserva el genérico de siempre.
 */
describe('dictadoErrorAviso — qué aviso merece un fallo de micrófono en la demo', () => {
  it('embed en iframe con el permiso denegado: la web anfitriona tiene el micrófono bloqueado', () => {
    expect(dictadoErrorAviso({ errorName: 'NotAllowedError', esEmbed: true, enIframe: true })).toBe('micro_bloqueado');
  });

  it('el mismo permiso denegado en uso directo (sin iframe) se queda con el genérico', () => {
    expect(dictadoErrorAviso({ errorName: 'NotAllowedError', esEmbed: true, enIframe: false })).toBe('generico');
  });

  it('fuera del embed (la portada) nunca sale el aviso de bloqueado, ni en iframe ni denegado', () => {
    expect(dictadoErrorAviso({ errorName: 'NotAllowedError', esEmbed: false, enIframe: true })).toBe('generico');
    expect(dictadoErrorAviso({ errorName: 'NotAllowedError', esEmbed: false, enIframe: false })).toBe('generico');
  });

  it('otro error que no sea denegación, aun en embed e iframe, se queda con el genérico', () => {
    expect(dictadoErrorAviso({ errorName: 'NotReadableError', esEmbed: true, enIframe: true })).toBe('generico');
    expect(dictadoErrorAviso({ errorName: 'AbortError', esEmbed: true, enIframe: true })).toBe('generico');
    expect(dictadoErrorAviso({ errorName: null, esEmbed: true, enIframe: true })).toBe('generico');
  });

  it('el aviso de bloqueado nombra la causa y trae la cura exacta que el socio puede pegar', () => {
    expect(DICTADO_ERROR_MENSAJES.micro_bloqueado).toContain('micrófono bloqueado');
    expect(DICTADO_ERROR_MENSAJES.micro_bloqueado).toContain('allow="microphone"');
    expect(DICTADO_ERROR_MENSAJES.micro_bloqueado).toContain('escribir el mensaje como siempre');
  });

  it('el genérico es el texto de siempre, intacto', () => {
    expect(DICTADO_ERROR_MENSAJES.generico).toBe('No he podido usar el micrófono. Puedes escribir el mensaje como siempre.');
  });
});
