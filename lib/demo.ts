/**
 * Demo pública de doble vista para webs que la incrustan (hoy, el portfolio de Diego):
 * el visitante escribe como el personaje en la vista de los padres y el mensaje llega
 * —y suena— a la vista del peque, que puede responder. Las dos vistas comparten UN
 * portal demo real (los Reyes Magos y una peque ficticia), identificado por una sesión fija
 * en la propia URL, porque la web que incrusta no puede sincronizar los dos iframes
 * entre sí: la sesión ES la dirección.
 *
 * Este módulo es lógica pura (sin servidor): las constantes y las decisiones de
 * recorte que la sala demo necesita para no acumular mensajes de visitantes.
 */
import type { CharacterId } from '@/lib/characters';

/** Sesiones de demo permitidas. Cualquier otra sesión en la URL es un 404. */
export const DEMO_SESSIONS = ['portfolio'] as const;
export type DemoSession = (typeof DEMO_SESSIONS)[number];

export function isDemoSession(value: string): value is DemoSession {
  return (DEMO_SESSIONS as readonly string[]).includes(value);
}

/** La peque ficticia de la demo (la misma «Lucía» de la demo sin backend). */
export const DEMO_CHILD_NAME = 'Lucía';
export const DEMO_CHARACTER_ID = 'reyes_magos' as const;

/**
 * Los tres Reyes en su orden de palabra en la demo: las notas de voz se reparten
 * por frases entre Melchor, Gaspar y Baltasar (ver assignDemoTurns). SOLO en la
 * demo: en los portales de verdad el trío sigue hablando con Melchor de portavoz.
 */
export const DEMO_KING_ORDER: readonly CharacterId[] = ['melchor', 'gaspar', 'baltasar'];

/**
 * Trocea un texto en frases para repartirlas entre voces, conservando la
 * puntuación final de cada una («¡Hola, Lucía! Somos…» → [«¡Hola, Lucía!», «Somos…»]).
 * Es un corte sencillo pensado para textos cortos de portal (≤300 caracteres):
 * corta tras . ! ? … y se queda el resto como última frase. No entiende
 * abreviaturas ni decimales («Sr. Pérez», «3.5»): en la demo se acepta, porque
 * un corte de más solo cambia qué Rey dice cada trozo, nunca el texto que suena.
 */
export function splitSentences(text: string): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const parts = clean.match(/[^.!?…]+[.!?…]+["»”']?|[^.!?…]+$/g) ?? [clean];
  return parts.map((p) => p.trim()).filter((p) => /[\p{L}\p{N}]/u.test(p));
}

/**
 * Reparte las frases entre los tres Reyes por turnos (Melchor → Gaspar →
 * Baltasar → Melchor…), empezando por el Rey que toque según `startIndex`:
 * quien llama pasa cuántas notas de voz lleva ya la sala, así el Rey que abre
 * va rotando de respuesta en respuesta y hasta las de una sola frase varían.
 */
export function assignDemoTurns(sentences: readonly string[], startIndex = 0): { character: CharacterId; text: string }[] {
  const base = ((startIndex % DEMO_KING_ORDER.length) + DEMO_KING_ORDER.length) % DEMO_KING_ORDER.length;
  return sentences.map((text, i) => ({ character: DEMO_KING_ORDER[(base + i) % DEMO_KING_ORDER.length] ?? 'melchor', text }));
}

/** Etiqueta que el cliente usa como «token» inofensivo (claves locales, dictado). Nunca es un token real. */
export const demoClientLabel = (session: string): string => `demo-${session}`;

/** Mensajes que se enseñan como mucho en cada vista de la demo (los más recientes). */
export const DEMO_VISIBLE_MESSAGES = 40;
/** Al superar este total de mensajes guardados, la sala demo se recorta sola. */
export const DEMO_TRIM_THRESHOLD = 80;
/** Tras el recorte quedan los últimos tantos mensajes (la conversación sigue viva). */
export const DEMO_KEEP_MESSAGES = 40;

/** Últimos `max` elementos (la ventana visible de la demo), sin mutar la lista. */
export function sliceVisible<T>(items: readonly T[], max: number = DEMO_VISIBLE_MESSAGES): T[] {
  return items.length > max ? items.slice(items.length - max) : [...items];
}

/** Cuántos mensajes sobran al principio para dejar la sala en DEMO_KEEP_MESSAGES (0 = no recortar). */
export function trimCount(total: number): number {
  return total > DEMO_TRIM_THRESHOLD ? total - DEMO_KEEP_MESSAGES : 0;
}
