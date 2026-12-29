/**
 * «Escuchar todo» en la vista del peque: la cadena de notas de voz del
 * personaje que aún no se han escuchado. Lógica pura (qué entra en la cadena,
 * qué nota sigue y cuándo se acaba), separada de los componentes para poder
 * probarla sin navegador ni audio.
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
 * Notas de voz del personaje que aún no se han escuchado, en el orden de la
 * conversación. No cuentan las del peque, ni las de sistema, ni las de texto:
 * solo la voz del personaje que el peque todavía no ha oído.
 */
export function unheardVoiceNotes(messages: readonly VoiceMessageLike[], heard: ReadonlySet<string>): VoiceChainItem[] {
  const out: VoiceChainItem[] = [];
  for (const m of messages) {
    if (m.from !== 'king' || m.kind !== 'voice' || heard.has(m.id)) continue;
    out.push(m.src ? { id: m.id, src: m.src } : { id: m.id });
  }
  return out;
}

/**
 * La nota que sigue a `currentId` dentro de la cadena; `null` si era la
 * última (o no estaba): la cadena se ha acabado y toca parar.
 */
export function nextChainId(ids: readonly string[], currentId: string): string | null {
  const i = ids.indexOf(currentId);
  if (i < 0) return null;
  return ids[i + 1] ?? null;
}
