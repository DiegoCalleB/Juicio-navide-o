import type { CharacterId } from '@/lib/characters';

/**
 * Reparto de un texto entre los tres Reyes Magos POR TURNOS: lógica pura
 * compartida por la demo pública de doble vista (lib/demo.ts, que la
 * reexporta con sus nombres de siempre) y la prueba de voz de la portada
 * (la opción «Los tres Reyes» de /api/voice-demo). Sin servidor ni red:
 * trocea el texto en frases y decide qué Rey dice cada una; quien llama
 * sintetiza cada frase con su voz y cose los audios (joinMp3Segments).
 *
 * SOLO para estas pruebas públicas: en los portales de verdad el trío
 * sigue hablando con Melchor de portavoz, como siempre.
 */

/** Los tres Reyes en su orden de palabra: Melchor abre, luego Gaspar y Baltasar. */
export const KING_TURN_ORDER: readonly CharacterId[] = ['melchor', 'gaspar', 'baltasar'];

/**
 * Trocea un texto en frases para repartirlas entre voces, conservando la
 * puntuación final de cada una («¡Hola, Lucía! Somos…» → [«¡Hola, Lucía!», «Somos…»]).
 * Es un corte sencillo pensado para textos cortos (≤300 caracteres): corta
 * tras . ! ? … y se queda el resto como última frase. No entiende
 * abreviaturas ni decimales («Sr. Pérez», «3.5»): se acepta, porque un corte
 * de más solo cambia qué Rey dice cada trozo, nunca el texto que suena.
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
 * quien llama pasa su rotación (la demo, cuántas notas de voz lleva ya la
 * sala; la prueba de voz, 0: abre siempre Melchor) para que el Rey que abre
 * pueda ir rotando de respuesta en respuesta.
 */
export function assignTurns(sentences: readonly string[], startIndex = 0): { character: CharacterId; text: string }[] {
  const base = ((startIndex % KING_TURN_ORDER.length) + KING_TURN_ORDER.length) % KING_TURN_ORDER.length;
  return sentences.map((text, i) => ({ character: KING_TURN_ORDER[(base + i) % KING_TURN_ORDER.length] ?? 'melchor', text }));
}
