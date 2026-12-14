import 'server-only';
import { randomUUID } from 'node:crypto';
import { RoomError } from '@/services/room-errors';
import { allowedSigners } from '@/lib/kings';
import type { Bucket, MessageRecord, NewMessage, NewPass, NewRoom, PassRecord, RoomRecord, RoomStore } from './types';

type RoomRow = Omit<RoomRecord, 'createdAt'> & { creatorHash: string; createdAt: number };
type PassRow = PassRecord & { tokenHash: string; stripePaymentIntent?: string | null };

/** Con índices: las pruebas de carga miden la aplicación, no un barrido lineal del almacén. */
interface State {
  rooms: Map<string, RoomRow>; // id → sala
  byHash: Map<string, RoomRow>; // hash de token → sala
  messages: Map<string, MessageRecord[]>; // roomId → mensajes (orden de inserción)
  files: Map<string, { data: Buffer; contentType: string }>;
  passes: Map<string, PassRow>; // id → pase
}

const g = globalThis as unknown as { __roomMemory?: State };
const gc = globalThis as unknown as { __contactsMem?: import('./types').ContactRecord[] };
const contactsMem = () => (gc.__contactsMem ??= []);
const gf = globalThis as unknown as { __feedbackMem?: import('./types').FeedbackRecord[] };
const feedbackMem = () => (gf.__feedbackMem ??= []);
const state = (): State => (g.__roomMemory ??= { rooms: new Map(), byHash: new Map(), messages: new Map(), files: new Map(), passes: new Map() });

/** Lee un archivo del almacén en memoria (lo sirve la ruta de desarrollo). */
export function readMemoryFile(bucket: string, path: string) {
  return state().files.get(`${bucket}/${path}`) ?? null;
}

/** Implementación en memoria: SOLO para desarrollo y pruebas automáticas. */
export class MemoryRoomStore implements RoomStore {
  async insertRoom(room: NewRoom): Promise<void> {
    const row: RoomRow = {
      id: randomUUID(),
      childName: room.childName,
      characterId: room.characterId,
      characterAlias: room.characterAlias ?? null,
      characterGender: room.characterGender ?? null,
      childLinkVersion: 0,
      readingLevel: room.readingLevel ?? 'yes',
      locale: room.locale ?? 'es',
      familyHash: room.familyHash ?? null,
      familySeed: room.familySeed ?? null,
      familyName: room.familyName ?? null,
      parentPin: room.parentPin ?? null,
      pinRecovery: room.pinRecovery ?? null,
      avatarPath: null,
      visitSet: !!room.visit?.device,
      trialEndsAt: room.trialEndsAt ?? null,
      passId: room.passId ?? null,
      creatorHash: room.creatorHash,
      createdAt: Date.now(),
      childTokenHash: room.childTokenHash,
      parentTokenHash: room.parentTokenHash,
      expiresAt: room.expiresAt,
    };
    const st = state();
    st.rooms.set(row.id, row);
    st.byHash.set(row.childTokenHash, row);
    st.byHash.set(row.parentTokenHash, row);
  }

  async findRoomByTokenHash(hash: string): Promise<RoomRecord | null> {
    const r = state().byHash.get(hash);
    return r && Date.parse(r.expiresAt) > Date.now() ? { ...r, createdAt: new Date(r.createdAt).toISOString() } : null;
  }

  async insertMessage(m: NewMessage): Promise<MessageRecord> {
    const now = new Date().toISOString();
    // Mismas reglas que la BD (CHECK + trigger de supabase/migrations/20261214000000_message_signer.sql).
    if (m.signer) {
      const portal = state().rooms.get(m.roomId)?.characterId ?? '';
      if (m.sender !== 'king' || !allowedSigners(portal).includes(m.signer) || (m.signer === 'reyes' && m.audioPath)) {
        throw new RoomError('SIGNER_INVALID');
      }
    }
    const rec: MessageRecord = {
      id: randomUUID(),
      roomId: m.roomId,
      sender: m.sender,
      signer: m.signer ?? null,
      kind: m.kind,
      body: m.body ?? null,
      audioPath: m.audioPath ?? null,
      imagePath: m.imagePath ?? null,
      videoPath: m.videoPath ?? null,
      durationS: m.durationS ?? null,
      effect: m.effect ?? null,
      deliverAt: m.deliverAt ?? now,
      createdAt: now,
      editedAt: null,
    };
    const st = state();
    const list = st.messages.get(m.roomId) ?? [];
    list.push(rec);
    st.messages.set(m.roomId, list);
    return rec;
  }

  async listMessages(roomId: string, opts: { deliveredOnly: boolean }): Promise<MessageRecord[]> {
    const now = Date.now();
    return (state().messages.get(roomId) ?? [])
      .filter((m) => !opts.deliveredOnly || Date.parse(m.deliverAt) <= now)
      .sort((a, b) => Date.parse(a.deliverAt) - Date.parse(b.deliverAt))
      .slice(0, 200);
  }

  async getRoomVersion(roomId: string, opts: { deliveredOnly: boolean }): Promise<string> {
    const now = Date.now();
    const all = state().messages.get(roomId) ?? [];
    const delivered = all.filter((m) => Date.parse(m.deliverAt) <= now);
    const scope = opts.deliveredOnly ? delivered : all;
    const latest = [...scope].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];
    const edited = all.reduce((max, m) => (m.editedAt && m.editedAt > max ? m.editedAt : max), '');
    return `${scope.length}.${delivered.length}.${latest?.id ?? '-'}.${edited || '-'}`;
  }

  async countSystemMessagesSince(roomId: string, sinceIso: string): Promise<number> {
    const since = Date.parse(sinceIso);
    return (state().messages.get(roomId) ?? []).filter((m) => m.sender === 'system' && Date.parse(m.createdAt) >= since).length;
  }

  async deleteMessage(roomId: string, messageId: string): Promise<MessageRecord | null> {
    const list = state().messages.get(roomId) ?? [];
    const i = list.findIndex((m) => m.id === messageId);
    if (i < 0) return null;
    const [row] = list.splice(i, 1);
    return row ?? null;
  }

  async removeFile(bucket: Bucket, path: string): Promise<void> {
    state().files.delete(`${bucket}/${path}`);
  }

  async countTrialRoomsByCreatorSince(creatorHash: string, sinceIso: string): Promise<number> {
    const since = Date.parse(sinceIso);
    let n = 0;
    for (const r of state().rooms.values()) if (r.creatorHash === creatorHash && !r.passId && r.trialEndsAt && r.createdAt >= since) n++;
    return n;
  }

  async insertPass(p: NewPass): Promise<PassRecord> {
    const st = state();
    if (p.stripeSessionId) {
      const existing = [...st.passes.values()].find((x) => x.stripeSessionId === p.stripeSessionId);
      if (existing) return existing;
    }
    const row: PassRow = {
      id: randomUUID(),
      tokenHash: p.tokenHash,
      kind: p.kind,
      stripeSessionId: p.stripeSessionId ?? null,
      stripePaymentIntent: p.stripePaymentIntent ?? null,
      parentPassId: p.parentPassId ?? null,
      roomsLimit: 10,
      expiresAt: p.expiresAt,
    };
    st.passes.set(row.id, row);
    return row;
  }

  async findPassByTokenHash(hash: string): Promise<PassRecord | null> {
    return [...state().passes.values()].find((x) => x.tokenHash === hash) ?? null;
  }

  async findPassById(id: string): Promise<PassRecord | null> {
    return state().passes.get(id) ?? null;
  }

  async findPassByStripeSession(sessionId: string): Promise<PassRecord | null> {
    return [...state().passes.values()].find((x) => x.stripeSessionId === sessionId) ?? null;
  }

  async findGiftOf(passId: string): Promise<PassRecord | null> {
    return [...state().passes.values()].find((x) => x.parentPassId === passId) ?? null;
  }

  async countRoomsByPass(passId: string): Promise<number> {
    let n = 0;
    for (const r of state().rooms.values()) if (r.passId === passId) n++;
    return n;
  }

  async findPassByPaymentIntent(paymentIntent: string): Promise<PassRecord | null> {
    return [...state().passes.values()].find((x) => x.stripePaymentIntent === paymentIntent) ?? null;
  }

  async revokePass(passId: string, nowIso: string): Promise<number> {
    const st = state();
    const ids = new Set([passId, ...[...st.passes.values()].filter((x) => x.parentPassId === passId).map((x) => x.id)]);
    for (const id of ids) {
      const p = st.passes.get(id);
      if (p) p.expiresAt = nowIso;
    }
    let n = 0;
    for (const r of st.rooms.values()) {
      if (r.passId && ids.has(r.passId)) {
        r.passId = null;
        r.trialEndsAt = nowIso;
        n++;
      }
    }
    return n;
  }

  async attachPass(roomId: string, passId: string): Promise<boolean> {
    const row = state().rooms.get(roomId);
    if (!row) return false;
    row.passId = passId;
    if (row.familyHash) {
      for (const r of state().rooms.values()) if (r.familyHash === row.familyHash && !r.passId) r.passId = passId;
    }
    return true;
  }

  async listRoomsByFamilyHash(hash: string): Promise<RoomRecord[]> {
    return [...state().rooms.values()]
      .filter((r) => r.familyHash === hash && Date.parse(r.expiresAt) > Date.now())
      .sort((a, b) => a.createdAt - b.createdAt)
      .map((r) => ({ ...r, createdAt: new Date(r.createdAt).toISOString() }));
  }

  async upsertContact(c: { scope: string; email: string; marketing: boolean; consentVersion: string }): Promise<void> {
    const list = contactsMem();
    const i = list.findIndex((x) => x.scope === c.scope && x.email === c.email);
    const rec = { scope: c.scope, email: c.email, marketingOptIn: c.marketing, createdAt: i >= 0 ? list[i]!.createdAt : new Date().toISOString() };
    if (i >= 0) list[i] = rec;
    else list.push(rec);
  }

  async deleteContactsByEmail(email: string): Promise<number> {
    const list = contactsMem();
    const keep = list.filter((x) => x.email !== email);
    const n = list.length - keep.length;
    list.splice(0, list.length, ...keep);
    return n;
  }

  async purgeContacts(beforeIso: string): Promise<number> {
    const list = contactsMem();
    const keep = list.filter((x) => x.marketingOptIn || x.createdAt >= beforeIso);
    const n = list.length - keep.length;
    list.splice(0, list.length, ...keep);
    return n;
  }

  async listContacts(): Promise<import('./types').ContactRecord[]> {
    return [...contactsMem()];
  }

  async insertFeedback(f: import('./types').NewFeedback): Promise<void> {
    feedbackMem().push({ id: randomUUID(), createdAt: new Date().toISOString(), ...f, status: 'nuevo' });
  }

  async listFeedback(limit: number): Promise<import('./types').FeedbackRecord[]> {
    return [...feedbackMem()].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)).slice(0, limit);
  }

  async setFeedbackStatus(id: string, status: import('./types').FeedbackStatus): Promise<boolean> {
    const r = feedbackMem().find((x) => x.id === id);
    if (!r) return false;
    r.status = status;
    return true;
  }

  async setPin(scope: { roomId: string; familyHash: string | null }, pin: string | null, recovery: string | null): Promise<void> {
    for (const r of state().rooms.values()) {
      if (scope.familyHash ? r.familyHash === scope.familyHash : r.id === scope.roomId) {
        r.parentPin = pin;
        r.pinRecovery = recovery;
      }
    }
  }

  async updateFamilyName(hash: string, name: string | null): Promise<void> {
    for (const r of state().rooms.values()) if (r.familyHash === hash) r.familyName = name;
  }

  async updateReadingLevel(roomId: string, level: string): Promise<boolean> {
    const row = state().rooms.get(roomId);
    if (!row) return false;
    row.readingLevel = level;
    return true;
  }

  async updateChildLink(roomId: string, version: number, childTokenHash: string): Promise<boolean> {
    const st = state();
    const row = st.rooms.get(roomId);
    if (!row) return false;
    st.byHash.delete(row.childTokenHash);
    row.childTokenHash = childTokenHash;
    row.childLinkVersion = version;
    st.byHash.set(childTokenHash, row);
    return true;
  }

  async getMessage(roomId: string, messageId: string): Promise<MessageRecord | null> {
    return (state().messages.get(roomId) ?? []).find((m) => m.id === messageId) ?? null;
  }

  async updateMessageBody(roomId: string, messageId: string, body: string | null, nowIso: string): Promise<MessageRecord | null> {
    const rec = (state().messages.get(roomId) ?? []).find((m) => m.id === messageId && m.sender === 'king' && (m.kind === 'text' || m.kind === 'photo' || m.kind === 'video'));
    if (!rec) return null;
    rec.body = body;
    rec.editedAt = nowIso;
    return rec;
  }

  async fillRoomVisit(roomId: string, visit: NonNullable<NewRoom['visit']>): Promise<void> {
    const row = state().rooms.get(roomId);
    if (!row || row.visitSet) return;
    row.visitSet = true;
    (globalThis as unknown as { __roomVisits?: Map<string, unknown> }).__roomVisits ??= new Map();
    (globalThis as unknown as { __roomVisits: Map<string, unknown> }).__roomVisits.set(roomId, visit);
  }

  async updateRoom(roomId: string, patch: { childName?: string; characterId?: string; characterAlias?: string | null; characterGender?: string | null; avatarPath?: string | null }): Promise<boolean> {
    const row = state().rooms.get(roomId);
    if (!row) return false;
    if (patch.childName !== undefined) row.childName = patch.childName;
    if (patch.characterId !== undefined) row.characterId = patch.characterId;
    if (patch.characterAlias !== undefined) row.characterAlias = patch.characterAlias;
    if (patch.characterGender !== undefined) row.characterGender = patch.characterGender;
    if (patch.avatarPath !== undefined) row.avatarPath = patch.avatarPath;
    return true;
  }

  async listFilePaths(roomId: string): Promise<{ bucket: Bucket; path: string }[]> {
    const out: { bucket: Bucket; path: string }[] = [];
    for (const m of state().messages.get(roomId) ?? []) {
      if (m.audioPath) out.push({ bucket: 'voices', path: m.audioPath });
      if (m.imagePath) out.push({ bucket: 'media', path: m.imagePath });
      if (m.videoPath) out.push({ bucket: 'videos', path: m.videoPath });
    }
    return out;
  }

  async deleteRoom(roomId: string): Promise<void> {
    const st = state();
    const row = st.rooms.get(roomId);
    if (row) {
      st.byHash.delete(row.childTokenHash);
      st.byHash.delete(row.parentTokenHash);
    }
    st.rooms.delete(roomId);
    st.messages.delete(roomId);
  }

  async deletePendingMessage(roomId: string, messageId: string, nowIso: string): Promise<boolean> {
    const list = state().messages.get(roomId) ?? [];
    const now = Date.parse(nowIso);
    const i = list.findIndex((m) => m.id === messageId && m.sender === 'king' && Date.parse(m.deliverAt) > now);
    if (i < 0) return false;
    list.splice(i, 1);
    return true;
  }

  async countVoiceRepliesSince(roomId: string, sinceIso: string): Promise<number> {
    const since = Date.parse(sinceIso);
    return (state().messages.get(roomId) ?? []).filter((m) => m.sender === 'king' && m.kind === 'voice' && Date.parse(m.createdAt) >= since).length;
  }

  async sumVoiceCharsSince(sinceIso: string): Promise<number> {
    const since = Date.parse(sinceIso);
    let n = 0;
    for (const list of state().messages.values()) for (const m of list) if (m.sender === 'king' && m.kind === 'voice' && Date.parse(m.createdAt) >= since) n += m.body?.length ?? 0;
    return n;
  }

  async uploadFile(bucket: Bucket, path: string, data: Buffer, contentType: string): Promise<void> {
    state().files.set(`${bucket}/${path}`, { data, contentType });
  }

  async fileExists(bucket: Bucket, path: string): Promise<boolean> {
    return state().files.has(`${bucket}/${path}`);
  }

  async signedUrls(bucket: Bucket, paths: string[]): Promise<Map<string, string>> {
    return new Map(paths.map((p) => [p, `/api/dev-media/${bucket}/${p}`]));
  }

  async deleteExpired(nowIso: string): Promise<{ rooms: number; files: number }> {
    const st = state();
    const now = Date.parse(nowIso);
    let rooms = 0;
    let files = 0;
    for (const r of [...st.rooms.values()]) {
      if (Date.parse(r.expiresAt) >= now) continue;
      for (const key of [...st.files.keys()]) {
        if (key.includes(`/${r.id}/`)) {
          st.files.delete(key);
          files++;
        }
      }
      st.messages.delete(r.id);
      st.byHash.delete(r.childTokenHash);
      st.byHash.delete(r.parentTokenHash);
      st.rooms.delete(r.id);
      rooms++;
    }
    return { rooms, files };
  }
}
