import type { CharacterId } from '@/lib/characters';

/**
 * Prueba pública de voz de la portada: el visitante escribe un mensaje corto y lo escucha
 * con la voz del personaje, sin crear ningún portal. Este módulo es compartido (cliente y
 * servidor): solo datos y reglas de la demo, nada de claves ni de red.
 */

/**
 * Personajes con voz propia en la demo: la de lib/voice.ts más las variables
 * ELEVENLABS_VOICE_* de producción (Olentzero, el Apalpador y, desde el 24-dic, el Tió de
 * Nadal con su voz catalana «Linea Magica - Tio de Nadal catala», ELEVENLABS_VOICE_TIO_NADAL;
 * sin la variable, el Tió caería en el default provisional de Chispa).
 */
export const VOICE_DEMO_CHARACTERS = [
  { id: 'papa_noel', label: 'Papá Noel' },
  { id: 'melchor', label: 'Rey Melchor' },
  { id: 'gaspar', label: 'Rey Gaspar' },
  { id: 'baltasar', label: 'Rey Baltasar' },
  { id: 'duende_chispa', label: 'El elfo travieso' },
  { id: 'raton_perez', label: 'Ratoncito Pérez' },
  { id: 'olentzero', label: 'Olentzero' },
  { id: 'tio_nadal', label: 'Tió de Nadal' },
  { id: 'apalpador', label: 'El Apalpador' },
] as const satisfies readonly { id: CharacterId; label: string }[];

export type VoiceDemoCharacterId = (typeof VOICE_DEMO_CHARACTERS)[number]['id'];

export function isVoiceDemoCharacter(value: unknown): value is VoiceDemoCharacterId {
  return typeof value === 'string' && VOICE_DEMO_CHARACTERS.some((c) => c.id === value);
}

/**
 * La opción «Los tres Reyes» del selector: no es un personaje más con voz
 * propia, sino el trío (reyes_magos) hablando POR TURNOS —cada frase la dice
 * un Rey, con el reparto de lib/voice-turns.ts—. Vive aparte de
 * VOICE_DEMO_CHARACTERS para no colarse en los listados de personajes
 * (landings, rejillas limitadas): el selector la ofrece solo cuando los tres
 * Reyes están en la rejilla, y el endpoint la trata en su propio camino.
 * En los portales de verdad el trío sigue con Melchor de portavoz.
 */
export const VOICE_DEMO_TRIO_ID = 'reyes_magos' as const;
export const VOICE_DEMO_TRIO_LABEL = 'Los tres Reyes';

/** Lo que el selector de la prueba puede tener elegido: un personaje o el trío. */
export type VoiceDemoSelectionId = VoiceDemoCharacterId | typeof VOICE_DEMO_TRIO_ID;

export function isVoiceDemoSelection(value: unknown): value is VoiceDemoSelectionId {
  return value === VOICE_DEMO_TRIO_ID || isVoiceDemoCharacter(value);
}

/** Etiqueta visible de lo elegido (un personaje o el trío), para la burbuja de la muestra y la publi al compartir. */
export function voiceDemoLabel(id: VoiceDemoSelectionId): string {
  if (id === VOICE_DEMO_TRIO_ID) return VOICE_DEMO_TRIO_LABEL;
  return VOICE_DEMO_CHARACTERS.find((c) => c.id === id)?.label ?? id;
}

/** Tope de la demo: un mensaje cortito (la voz se paga por carácter). */
export const VOICE_DEMO_MAX_CHARS = 140;

/**
 * Frases fijas de la muestra del hero: un saludo ya escrito del personaje de temporada
 * (el que trae `heroFor` en lib/brand.ts) que se escucha con un solo toque, sin escribir
 * nada —«que se oiga antes de leerse»—. Cortas (máx. 140, como el resto de la demo) y
 * cálidas; el texto va tal cual al mismo endpoint de la demo, con sus mismas guardas.
 * La del trío (reyes_magos) es la muestra de la opción «Los tres Reyes» del
 * selector: está escrita en plural y en varias frases para que el reparto por
 * turnos se oiga entero (Melchor, Gaspar y Baltasar dicen al menos una cada uno).
 */
export const VOICE_DEMO_SAMPLES: Partial<Record<VoiceDemoSelectionId, string>> = {
  papa_noel: '¡Ho, ho, ho! ¡Hola! Llevo toda la noche repartiendo regalos y quería saludarte: ¡Feliz Navidad!',
  melchor: '¡Hola! Soy Melchor. Ya vamos de camino desde Oriente, con los camellos cargados de regalos. ¡Nos vemos la noche de Reyes!',
  reyes_magos: '¡Hola! Somos Melchor, Gaspar y Baltasar. Venimos de Oriente con los camellos cargados de regalos. ¡Nos vemos la noche de Reyes!',
  raton_perez: '¡Hola! Soy el Ratoncito Pérez. Cuando se te caiga un diente, déjalo bajo la almohada y ven a saludarme a mi castillo.',
  duende_chispa: '¡Psss! ¡Hola! Soy Chispa, el elfo travieso. Ya estoy por casa haciendo de las mías… ¿a que no me descubres?',
};

/**
 * Filtro básico de contenido para una demo anónima: si el texto dispara la lista, no se
 * genera ningún audio. Comparación por palabras completas, sin acentos ni mayúsculas,
 * para no bloquear textos inocentes que contengan esas letras de pasada.
 */
const BLOCKED_WORDS = new Set([
  // Español
  'mierda', 'joder', 'jodete', 'cojones', 'puta', 'puto', 'putas', 'putos', 'putada',
  'gilipollas', 'cabron', 'cabrona', 'maricon', 'marica', 'polla', 'pollas', 'pene',
  'vagina', 'tetas', 'follar', 'follando', 'porno', 'pornografia', 'sexo', 'culero',
  'pendejo', 'pendeja', 'verga', 'chingar', 'chingada', 'mamada', 'zorra',
  // Inglés
  'fuck', 'fucking', 'fucked', 'shit', 'bitch', 'dick', 'cock', 'pussy', 'porn',
  'whore', 'slut', 'nigger', 'nigga', 'faggot', 'sex', 'cum',
]);

const BLOCKED_PHRASES = ['hijo de puta', 'hija de puta', 'me cago en'];

function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/** True si el texto no debe sintetizarse en la demo pública (contenido inapropiado o enlaces). */
export function voiceDemoTextBlocked(text: string): boolean {
  if (/(https?:|www\.)/i.test(text)) return true; // nada de enlaces: la demo no es un altavoz publicitario
  const words = normalizeWords(text);
  if (words.some((w) => BLOCKED_WORDS.has(w))) return true;
  const joined = words.join(' ');
  return BLOCKED_PHRASES.some((p) => joined.includes(p));
}
