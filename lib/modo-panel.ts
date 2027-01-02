/**
 * El modo del compositor del panel de padres: «🎙️ Con voz» o «✏️ Solo texto».
 *
 * La voz es la magia del producto, así que el compositor nace «Con voz»
 * (decisión del dueño, 2-ene; sustituye a la del 2-dic de nacer en texto
 * para ahorrar créditos de ElevenLabs). La elección que la familia haga en
 * el selector se guarda en su navegador, por portal (`lm-modo-<token>`, el
 * mismo patrón que `lm-visto-<token>`), y manda sobre el defecto: quien
 * eligió texto una vez sigue naciendo en texto. Lógica pura, separada del
 * componente para poder probarla sin navegador.
 */

export type ModoPanel = 'voice' | 'text';

/** La clave de localStorage donde vive la elección de la familia en ese portal. */
export function claveModoPanel(token: string): string {
  return `lm-modo-${token}`;
}

/**
 * El modo con el que nace el compositor: la elección guardada manda tal
 * cual; sin elección (o con un valor que no se reconoce), «Con voz».
 */
export function modoInicialPanel(guardado: string | null | undefined): ModoPanel {
  return guardado === 'text' || guardado === 'voice' ? guardado : 'voice';
}
