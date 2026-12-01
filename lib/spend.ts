import 'server-only';
import { getAdminClient } from '@/lib/supabase/admin';
import { isMemoryStore } from '@/services/room-store';

/**
 * Control de gasto de voz por portal. Cada audio sintetizado apunta su portal, su tipo y los caracteres
 * (nunca el texto ni el nombre del peque). Nunca rompe un envío: si falla, no pasa nada.
 */
export type SpendKind = 'reply' | 'preview' | 'saludo';

export interface SpendRow { roomId: string; kind: SpendKind; calls: number; chars: number; lastAt: string }

interface MemEntry { roomId: string; kind: SpendKind; chars: number; at: string }
const mem = (): MemEntry[] => {
  const g = globalThis as unknown as { __voiceSpendMem?: MemEntry[] };
  return (g.__voiceSpendMem ??= []);
};

/** Créditos de ElevenLabs por carácter. Por defecto 1; se calibra con VOICE_CREDITS_PER_CHAR comparando con el saldo real. */
export function creditsPerChar(): number {
  const n = Number(process.env.VOICE_CREDITS_PER_CHAR);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

export async function recordVoiceSpend(roomId: string, kind: SpendKind, chars: number, model: string): Promise<void> {
  try {
    if (isMemoryStore()) {
      mem().push({ roomId, kind, chars, at: new Date().toISOString() });
      return;
    }
    const { error } = await getAdminClient().from('voice_spend').insert({ room_id: roomId, kind, chars, model });
    if (error) console.error('[voice-spend]', error.message);
  } catch (e) {
    console.error('[voice-spend]', e instanceof Error ? e.message : e);
  }
}

/** Gasto agrupado por portal y tipo desde `sinceIso`. */
export async function readVoiceSpend(sinceIso: string): Promise<SpendRow[]> {
  if (isMemoryStore()) {
    const acc = new Map<string, SpendRow>();
    for (const m of mem()) {
      if (m.at < sinceIso) continue;
      const k = `${m.roomId}|${m.kind}`;
      const r = acc.get(k) ?? { roomId: m.roomId, kind: m.kind, calls: 0, chars: 0, lastAt: m.at };
      r.calls += 1;
      r.chars += m.chars;
      if (m.at > r.lastAt) r.lastAt = m.at;
      acc.set(k, r);
    }
    return [...acc.values()];
  }
  const { data, error } = await getAdminClient().rpc('voice_spend_summary', { p_since: sinceIso });
  if (error) throw new Error(error.message);
  return ((data ?? []) as { room_id: string; kind: SpendKind; calls: number | string; chars: number | string; last_at: string }[]).map((r) => ({
    roomId: r.room_id, kind: r.kind, calls: Number(r.calls), chars: Number(r.chars), lastAt: r.last_at,
  }));
}
