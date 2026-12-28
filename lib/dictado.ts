/**
 * Lógica pura del dictado por voz de los padres (compositor principal del panel,
 * planificador de mensajes y demo pública): qué extensión de fichero corresponde
 * al tipo MIME que produce MediaRecorder y cómo se añade la transcripción al
 * texto que ya hubiera escrito. Sin efectos ni red: se prueba tal cual en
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
