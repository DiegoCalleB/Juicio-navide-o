import type { VoiceDemoCharacterId } from '@/lib/voice-demo';

/**
 * Compartir el audio de la prueba de voz: quien escucha la demo puede llevarse el audio
 * que acaba de generar (Web Share API con fichero + texto + enlace) y el enlace apunta
 * SIEMPRE a la portada, con www y su UTM propio — también desde el widget embebido en
 * la web de un medio: quien comparte desde allí reparte nuestro enlace, no el suyo.
 * Este módulo es compartido (cliente y servidor): solo datos y reglas puras, nada de
 * navegador; la decisión de salida se toma con `voiceDemoShareMethod` a partir de una
 * capacidad ya comprobada por el componente.
 */

/** La casa: el enlace compartido siempre es la portada con www y su UTM propio. */
export const VOICE_DEMO_SHARE_URL = 'https://www.lineamagica.es/?utm_source=prueba_voz&utm_medium=compartir&utm_campaign=audio';

/** Texto que acompaña al audio al compartir: cálido y sin publi agresiva. */
export function voiceDemoShareText(characterLabel: string): string {
  return `Escucha esto: ${characterLabel} dice lo que tú escribas. Lo he probado aquí 👇`;
}

/** Extensión según el tipo real que devuelve la API (hoy audio/mpeg; si un día cambia, el nombre le sigue). */
const EXTENSIONS: Record<string, string> = {
  'audio/mpeg': 'mp3',
  'audio/mp3': 'mp3',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/wave': 'wav',
  'audio/mp4': 'm4a',
  'audio/x-m4a': 'm4a',
  'audio/aac': 'aac',
  'audio/ogg': 'ogg',
  'audio/webm': 'webm',
};

/** Nombre del fichero al compartir o descargar: estable, reconocible y sin caracteres raros. */
export function voiceDemoShareFileName(character: VoiceDemoCharacterId, mimeType: string): string {
  const mime = mimeType.split(';')[0]!.trim().toLowerCase();
  return `linea-magica-${character}.${EXTENSIONS[mime] ?? 'mp3'}`;
}

/** Método con el que se compartió: es el detalle del evento `prueba_voz_compartir`. */
export type VoiceDemoShareDetail = 'nativo' | 'descarga' | 'copiar';

/**
 * Decisión de salida al pulsar «Compartir este audio»: si el navegador puede compartir
 * FICHEROS (Web Share API con `files`), el camino es el nativo; si no, se ofrecen las
 * alternativas —descargar el audio y copiar el enlace— para no dejar a nadie sin salida.
 */
export function voiceDemoShareMethod(canShareFiles: boolean): 'nativo' | 'alternativas' {
  return canShareFiles ? 'nativo' : 'alternativas';
}
