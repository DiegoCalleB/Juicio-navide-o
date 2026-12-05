import 'server-only';
import { getAdminClient } from '@/lib/supabase/admin';
import { isMemoryStore } from '@/services/room-store';
import { logError } from '@/lib/log';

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
    if (error) logError('voice-spend', error.message);
  } catch (e) {
    logError('voice-spend', e instanceof Error ? e.message : e);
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

export interface AudioRoomRow { roomId: string; kingCount: number; kingSeconds: number; childCount: number; childSeconds: number }

/** Histórico: audios y segundos por portal, sacados de los mensajes (vale también para lo anterior al registro de gasto). */
export async function readAudioByRoom(): Promise<{ rooms: AudioRoomRow[]; totalRooms: number }> {
  if (isMemoryStore()) return { rooms: [], totalRooms: 0 };
  const db = getAdminClient();
  const acc = new Map<string, AudioRoomRow>();
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from('room_messages').select('room_id,sender,duration_s').not('audio_path', 'is', null).range(from, from + 999);
    if (error) throw new Error(error.message);
    for (const m of (data ?? []) as { room_id: string; sender: string; duration_s: number | null }[]) {
      const r = acc.get(m.room_id) ?? { roomId: m.room_id, kingCount: 0, kingSeconds: 0, childCount: 0, childSeconds: 0 };
      if (m.sender === 'king') { r.kingCount += 1; r.kingSeconds += Number(m.duration_s ?? 0); }
      else { r.childCount += 1; r.childSeconds += Number(m.duration_s ?? 0); }
      acc.set(m.room_id, r);
    }
    if (!data || data.length < 1000) break;
  }
  const { count, error } = await db.from('rooms').select('id', { count: 'exact', head: true });
  if (error) throw new Error(error.message);
  return { rooms: [...acc.values()], totalRooms: count ?? 0 };
}
