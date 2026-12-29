/**
 * La cadena de voz en la vista del peque, estilo WhatsApp: al tocar play en
 * una nota del personaje, al terminar suena la siguiente nota de voz del
 * personaje de la conversación, y así hasta la última. Lógica pura (qué
 * notas forman la cadena, cuál sigue y cuándo se acaba), separada de los
 * componentes para poder probarla sin navegador ni audio.
 */

export interface VoiceChainItem {
  id: string;
  /** URL real del audio; sin ella, la nota suena simulada (demo). */
  src?: string;
}

interface VoiceMessageLike {
  id: string;
  from: string;
  kind: string;
  src?: string;
}

/**
 * Las notas de voz del personaje desde la nota `startId` (incluida) hasta el
 * final de la conversación, en orden. Salta todo lo demás —texto, fotos,
 * mensajes del peque o de sistema—: la cadena solo es la voz del personaje.
 * Si la nota de arranque no es una nota de voz del personaje, no hay cadena.
 */
export function chainFrom(messages: readonly VoiceMessageLike[], startId: string): VoiceChainItem[] {
  const start = messages.findIndex((m) => m.id === startId);
  if (start < 0) return [];
  const first = messages[start]!;
  if (first.from !== 'king' || first.kind !== 'voice') return [];
  const out: VoiceChainItem[] = [];
  for (let i = start; i < messages.length; i++) {
    const m = messages[i]!;
    if (m.from !== 'king' || m.kind !== 'voice') continue;
    out.push(m.src ? { id: m.id, src: m.src } : { id: m.id });
  }
  return out;
}

/**
 * La nota que sigue a `currentId` dentro de la cadena; `null` si era la
 * última (o no estaba): la cadena se ha acabado y no suena nada más.
 */
export function nextChainId(ids: readonly string[], currentId: string): string | null {
  const i = ids.indexOf(currentId);
  if (i < 0) return null;
  return ids[i + 1] ?? null;
}
