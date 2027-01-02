/**
 * El inicio guiado del panel (orden de Diego, 1-ene-2027: «Sí debe ser mas guiado»):
 * la capa que lleva a la familia, paso a paso y con un solo siguiente paso claro por
 * pantalla, desde «portal creado» hasta «su primer mensaje enviado y su enlace en la
 * mano». Ataca el KPI débil de la casa (portal creado → primer mensaje, 39 %): el
 * 54 % de los portales de Reyes no tenía ningún mensaje y el 81 % ninguno del peque.
 *
 * Los pasos: 1 «Tu primer mensaje ya está escrito» → 2 «Así lo verá tu peque» →
 * 3 «Guarda tus enlaces» (el correo, obligatorio y sin fricción: es la llave de la
 * casa) → 4 «Ahora, a enseñárselo». Este módulo es la lógica pura del flujo — la
 * plantilla de arranque, el orden de pasos y la validación del correo — para que se
 * pruebe sin navegador (tests/unit/flujo-inicio.test.ts). El componente vive en
 * components/features/royal-chat/FlujoInicio.tsx.
 */
import type { SeasonPhase } from '@/lib/brand';
import type { CharacterId } from '@/lib/characters';
import { frasesApertura } from '@/lib/frases-apertura';

/** Los pasos del flujo, en orden. Un solo siguiente paso claro por pantalla. */
export const PASOS_FLUJO = ['mensaje', 'previa', 'enlaces', 'entrega'] as const;
export type PasoFlujo = (typeof PASOS_FLUJO)[number];

/** El paso que sigue, o null si el flujo ha terminado. */
export function siguientePaso(paso: PasoFlujo): PasoFlujo | null {
  const i = PASOS_FLUJO.indexOf(paso);
  return i >= 0 && i < PASOS_FLUJO.length - 1 ? PASOS_FLUJO[i + 1]! : null;
}

/** «Paso 2 de 4»: la posición (1-based) y el total, para el indicador del flujo. */
export function posicionPaso(paso: PasoFlujo): { numero: number; total: number } {
  return { numero: PASOS_FLUJO.indexOf(paso) + 1, total: PASOS_FLUJO.length };
}

/**
 * La plantilla del primer mensaje: la primera de las frases curadas de apertura del
 * personaje (lib/frases-apertura), que ya trae la gramática correcta — los tres
 * Reyes en plural, cada rey en solitario en singular, y su plantilla propia para
 * Papá Noel, el Ratoncito y los regionales — y el nombre del peque interpolado.
 * En fase de Reyes abre la frase de camino; el resto del año, el saludo. El padre
 * la recibe ESCRITA en el compositor: editarla es opcional, enviarla es un toque.
 */
export function plantillaInicio(characterId: CharacterId, childName?: string | null, phase?: SeasonPhase): string {
  return frasesApertura(characterId, childName, phase)[0] ?? '';
}

/**
 * Validación amable del correo del paso de enlaces: la misma regla que acepta el
 * servidor (zod .email() en /api/contacto es más fino; esto es el aviso EN VIVO
 * mientras se escribe, para que nadie se entere de un error al final del flujo).
 */
export function correoValido(email: string): boolean {
  const e = email.trim();
  return e.length > 0 && e.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
}
