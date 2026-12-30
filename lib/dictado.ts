/**
 * Lógica pura del dictado por voz de los padres (compositor principal del panel,
 * planificador de mensajes y demo pública): qué extensión de fichero corresponde
 * al tipo MIME que produce MediaRecorder, cómo se añade la transcripción al
 * texto que ya hubiera escrito y qué aviso merece cada fallo de micrófono en la
 * demo pública. Sin efectos ni red: se prueba tal cual en
 * tests/unit/dictado.test.ts. El flujo completo (grabar → POST /api/transcribe →
 * texto editable) vive en PajePanel, DictadoBoton y VoiceDemo con este patrón.
 */

/** Tope del dictado en el panel de padres: un mensaje entero, no una frase de demo. */
export const DICTADO_PANEL_MAX_SEGUNDOS = 60;

/**
 * Extensión que espera la API de transcripción según el tipo del blob grabado.
 * MediaRecorder produce webm (Chrome/Android), mp4 (Safari) u ogg (Firefox),
 * a veces con el códec pegado («audio/webm;codecs=opus»); cualquier otra cosa
 * cae a webm, que es el formato por defecto de la grabadora.
 */
export function dictadoExtForMime(type: string): 'm4a' | 'ogg' | 'webm' {
  if (type.includes('mp4')) return 'm4a';
  if (type.includes('ogg')) return 'ogg';
  return 'webm';
}

/**
 * Añade la transcripción al texto que el padre ya tenía escrito: respeta lo que
 * había (recortando sus espacios finales), junta con un solo espacio y aplica el
 * tope del compositor, el mismo corte silencioso que hace el maxLength del
 * textarea al teclear. Si la transcripción viene vacía, el texto no se toca.
 */
export function appendDictado(prev: string, transcribed: string, maxChars: number): string {
  const limpio = transcribed.trim();
  if (!limpio) return prev;
  const base = prev.trim() ? `${prev.replace(/\s+$/, '')} ${limpio}` : limpio;
  return base.slice(0, maxChars);
}

/**
 * Qué aviso merece un fallo al abrir el micrófono en la prueba de voz. El caso que
 * importa: la demo incrustada en la web de un socio SIN el permiso `microphone` en el
 * iframe (les pasó a La Diversiva y a Planazo). El navegador deniega el micrófono
 * (NotAllowedError) y el aviso genérico dejaba al visitante —y al socio— sin saber
 * que el arreglo está en la web que incrusta, no aquí. Si el embed va dentro de un
 * iframe y el permiso viene denegado, el aviso lo dice y trae la cura; en cualquier
 * otro caso (uso directo de la demo, otro error, la portada) manda el de siempre.
 */
export type DictadoErrorAviso = 'generico' | 'micro_bloqueado';

export const DICTADO_ERROR_MENSAJES: Record<DictadoErrorAviso, string> = {
  generico: 'No he podido usar el micrófono. Puedes escribir el mensaje como siempre.',
  micro_bloqueado:
    'Esta página tiene el micrófono bloqueado, así que el dictado no puede funcionar aquí dentro. Puedes escribir el mensaje como siempre. Y si eres quien ha incrustado la demo: añade allow="microphone" al iframe y el dictado funcionará.',
};

export function dictadoErrorAviso(opts: { errorName: string | null; esEmbed: boolean; enIframe: boolean }): DictadoErrorAviso {
  return opts.esEmbed && opts.enIframe && opts.errorName === 'NotAllowedError' ? 'micro_bloqueado' : 'generico';
}
