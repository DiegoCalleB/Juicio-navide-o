import type { VoiceDemoSelectionId } from '@/lib/voice-demo';

/**
 * Compartir el audio de la prueba de voz: quien escucha la demo puede llevarse LA PUBLI
 * COMPLETA, no un archivo de voz suelto. La pieza que circula es siempre la misma y sale
 * de este módulo (una sola fuente): el audio con nombre de marca, el retrato oficial del
 * personaje que ha hablado como pieza visual, el texto promocional entero y el enlace a
 * la portada con www y su UTM propio — también desde el widget embebido en la web de un
 * medio: quien comparte desde allí reparte nuestra publi, no la suya.
 * Este módulo es compartido (cliente y servidor): solo datos y reglas puras, nada de
 * navegador; la decisión de salida se toma con `voiceDemoShareMethod` a partir de una
 * capacidad ya comprobada por el componente.
 */

/** La casa: el enlace compartido siempre es la portada con www y su UTM propio. */
export const VOICE_DEMO_SHARE_URL = 'https://www.lineamagica.es/?utm_source=prueba_voz&utm_medium=compartir&utm_campaign=audio';

/**
 * El texto promocional que acompaña a la pieza en TODAS las salidas: gancho personal,
 * qué es Línea Mágica en una línea (la frase canónica de /prensa y llms.txt: un chat
 * privado donde los seres mágicos escriben y hablan al peque con el texto que prepara
 * la familia) y la invitación a probarlo. Sin la URL: en el nativo viaja en su propio
 * campo y al copiar se pega debajo con `voiceDemoShareCopyText`.
 */
export function voiceDemoShareText(characterLabel: string): string {
  return `Escucha esto: ${characterLabel} dice lo que tú escribas 🎧 Es Línea Mágica: un chat privado donde los seres mágicos escriben y hablan a tu peque con el texto que prepara la familia. Pruébalo aquí 👇`;
}

/** Lo que se copia al portapapeles: la publi entera, el texto con el enlace dentro. */
export function voiceDemoShareCopyText(characterLabel: string): string {
  return `${voiceDemoShareText(characterLabel)}\n${VOICE_DEMO_SHARE_URL}`;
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

/** Nombre del fichero de audio al compartir o descargar: la marca viaja en el propio nombre. */
export function voiceDemoShareFileName(character: VoiceDemoSelectionId, mimeType: string): string {
  const mime = mimeType.split(';')[0]!.trim().toLowerCase();
  return `voz-de-${character}-lineamagica.${EXTENSIONS[mime] ?? 'mp3'}`;
}

/**
 * La pieza visual de la publi: el retrato oficial del personaje que ha hablado
 * (public/icons/characters, el mismo del chat y de la demo, en su tamaño grande).
 * No hay tarjeta diseñada por personaje; el retrato ES la imagen reconocible de la casa.
 */
export function voiceDemoShareImagePath(character: VoiceDemoSelectionId): string {
  return `/icons/characters/${character}-512.png`;
}

/** Nombre del fichero de la pieza visual al compartirla o guardarla: también con marca. */
export function voiceDemoShareImageFileName(character: VoiceDemoSelectionId): string {
  return `retrato-de-${character}-lineamagica.png`;
}

/** Método con el que se compartió: es el detalle del evento `prueba_voz_compartir`. */
export type VoiceDemoShareDetail = 'nativo' | 'descarga' | 'copiar';

/**
 * Decisión de salida al pulsar «Compartir este audio»: si el navegador puede compartir
 * FICHEROS (Web Share API con `files`), el camino es el nativo; si no, se ofrecen las
 * alternativas —descargar el audio y la imagen, y copiar la publi entera— para no dejar
 * a nadie sin salida.
 */
export function voiceDemoShareMethod(canShareFiles: boolean): 'nativo' | 'alternativas' {
  return canShareFiles ? 'nativo' : 'alternativas';
}
