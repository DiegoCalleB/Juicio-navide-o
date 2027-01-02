import 'server-only';
import { createHmac, randomUUID } from 'node:crypto';
import { getElevenLabsKey } from '@/lib/env.server';
import { KING_VOICE_ENABLED } from '@/lib/features';
import { assignDemoTurns, DEMO_CHARACTER_ID, DEMO_CHILD_NAME, DEMO_KING_ORDER, splitSentences, trimCount } from '@/lib/demo';
import { recordVoiceSpend } from '@/lib/spend';
import { deriveChildToken, deriveParentToken, hashToken } from '@/lib/tokens';
import { joinMp3Segments, prepareSpeechText, synthesizeKingVoice, voiceIdFor, voiceModel } from '@/lib/voice';
import { publishRefresh } from '@/services/realtime';
import { getRoomStore } from '@/services/room-store';
import { addKingReply, findRoomByToken, voiceAllowance, type ReplyOutcome, type Room } from '@/services/rooms';

/**
 * El portal demo de la doble vista pública (ver lib/demo.ts): UN portal real de
 * los Reyes Magos con una peque ficticia, compartido por todos los visitantes de la web
 * que incrusta las dos vistas.
 *
 * Sus tokens NO están en el código ni en las URLs: se derivan en el servidor de un
 * secreto que ya existe en el entorno (el mismo estilo de derivación familia →
 * padres → niño de los portales de verdad). Sin ese secreto, la demo se apaga
 * (las rutas devuelven 404 y las páginas muestran un aviso). Como el portal demo
 * es una sala más del almacén, las vistas usan el mecanismo de tiempo real de
 * siempre; y como sus tokens no se publican, desde la demo no se puede alcanzar
 * ningún portal de familia: no hay forma de listar salas ni de adivinar tokens.
 */

function demoSecret(): string | null {
  return process.env.CRON_SECRET?.trim() || process.env.PASS_SECRET?.trim() || process.env.FINGERPRINT_SALT?.trim() || null;
}

const hmac = (secret: string, label: string): string => createHmac('sha256', secret).update(label).digest('base64url');

export interface DemoAccess {
  room: Room;
  parentToken: string;
  childToken: string;
}

function demoTokens(session: string): { familyToken: string; familySeed: string; parentToken: string; childToken: string } | null {
  const secret = demoSecret();
  if (!secret) return null;
  const familyToken = hmac(secret, `lm-demo:family:${session}`);
  const familySeed = hmac(secret, `lm-demo:seed:${session}`);
  const parentToken = deriveParentToken(familyToken, familySeed);
  return { familyToken, familySeed, parentToken, childToken: deriveChildToken(parentToken) };
}

const SEED_TEXT =
  '¡Hola, Lucía! Somos Melchor, Gaspar y Baltasar, los Reyes Magos. Ya estamos preparando los camellos para el gran viaje desde Oriente, y la noche del 5 de enero pasaremos por tu casa. Escríbenos lo que quieras: te leemos aquí, en nuestro portal mágico.';

const provisioning = new Map<string, Promise<DemoAccess | null>>();

/** Resuelve el portal demo de la sesión (lo crea la primera vez, con su mensaje de bienvenida). */
export function getDemoRoom(session: string): Promise<DemoAccess | null> {
  const running = provisioning.get(session);
  if (running) return running;
  const job = resolveDemoRoom(session).finally(() => provisioning.delete(session));
  provisioning.set(session, job);
  return job;
}

async function resolveDemoRoom(session: string): Promise<DemoAccess | null> {
  const tokens = demoTokens(session);
  if (!tokens) return null;
  const found = await findRoomByToken(tokens.parentToken);
  if (found) return { room: found.room, parentToken: tokens.parentToken, childToken: tokens.childToken };

  const store = getRoomStore();
  try {
    await store.insertRoom({
      childTokenHash: hashToken(tokens.childToken),
      parentTokenHash: hashToken(tokens.parentToken),
      childName: DEMO_CHILD_NAME,
      characterId: DEMO_CHARACTER_ID,
      characterAlias: null,
      characterGender: null,
      creatorHash: hashToken(`demo:${session}`),
      // Sin prueba que caduque ni pase: es un portal escaparate. Vive un año y, si
      // caduca, la siguiente visita lo vuelve a crear igual (autorreparable).
      expiresAt: new Date(Date.now() + 400 * 86_400_000).toISOString(),
      readingLevel: 'yes',
      trialEndsAt: null,
      passId: null,
      locale: 'es',
      familyHash: hashToken(tokens.familyToken),
      familySeed: tokens.familySeed,
      familyName: null,
      parentPin: null,
      pinRecovery: null,
      visit: { src: 'demo' },
    });
  } catch {
    /* otra petición lo ha creado a la vez: se relee abajo */
  }
  const created = await findRoomByToken(tokens.parentToken);
  if (!created) return null;
  await seedDemoRoom(created.room);
  return { room: created.room, parentToken: tokens.parentToken, childToken: tokens.childToken };
}

/**
 * Sintetiza un texto repartido por frases entre los tres Reyes (síntesis en
 * paralelo, audios cosidos en una sola nota). `startIndex` decide qué Rey abre
 * (ver assignDemoTurns). Devuelve null si algo falla: quien llama decide el
 * repliegue (una sola voz o texto), nunca se queda sin mensaje.
 */
async function synthesizeTurnAudio(room: Room, text: string, startIndex: number): Promise<{ audio: Buffer; seconds: number } | null> {
  const spoken = prepareSpeechText(text);
  if (!spoken) return null;
  const sentences = splitSentences(spoken);
  if (sentences.length === 0) return null;
  try {
    const turns = assignDemoTurns(sentences, startIndex);
    const synths = await Promise.all(turns.map((t) => synthesizeKingVoice(t.character, t.text, { roomId: room.id, kind: 'reply' })));
    return { audio: joinMp3Segments(synths.map((s) => s.audio)), seconds: synths.reduce((acc, s) => acc + s.seconds, 0) };
  } catch {
    return null;
  }
}

// ── El coro de apertura: «¡Hola!» a tres voces ───────────────────────────────
// Los MP3 no se pueden mezclar sin decodificar, así que el coro se sintetiza en
// PCM (muestras crudas, sumables en memoria) y se guarda como WAV en el mismo
// almacén de voces de la demo: un solo clip, con las tres voces entrando a
// 0/120/240 ms y la ganancia equilibrada para que se oiga un coro alegre y no
// un eco. Si el formato PCM no está disponible (plan o red), no hay coro y la
// demo abre con la bienvenida, como siempre.

const CHORUS_TEXT = '¡Hola!';
const CHORUS_OFFSETS_MS = [0, 120, 240] as const;
const CHORUS_RATE = 24_000;
const CHORUS_TIMEOUT_MS = 25_000;

async function synthesizePcm(voiceId: string, text: string): Promise<Buffer> {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=pcm_24000`, {
    method: 'POST',
    headers: { 'xi-api-key': getElevenLabsKey(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: voiceModel(), language_code: 'es' }),
    signal: AbortSignal.timeout(CHORUS_TIMEOUT_MS),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`pcm: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 400) throw new Error('pcm: audio vacío');
  return buf;
}

/** Mezcla los PCM (s16le mono a CHORUS_RATE) con los desfases del coro y lo empaqueta en un WAV. */
function mixChorusWav(pcms: readonly Buffer[]): { wav: Buffer; seconds: number } {
  const offsets = CHORUS_OFFSETS_MS.map((ms) => Math.round((ms / 1000) * CHORUS_RATE));
  const counts = pcms.map((p) => Math.floor(p.length / 2));
  const total = Math.max(...pcms.map((_, i) => (offsets[i] ?? 0) + (counts[i] ?? 0)));
  const mix = new Float64Array(total);
  pcms.forEach((p, v) => {
    const off = offsets[v] ?? 0;
    const n = counts[v] ?? 0;
    for (let i = 0; i < n; i++) mix[off + i] = (mix[off + i] ?? 0) + p.readInt16LE(i * 2) * 0.6;
  });
  let peak = 0;
  for (const v of mix) if (Math.abs(v) > peak) peak = Math.abs(v);
  const scale = peak > 30_000 ? 30_000 / peak : 1;
  const data = Buffer.alloc(total * 2);
  for (let i = 0; i < total; i++) {
    const s = Math.max(-32_768, Math.min(32_767, Math.round((mix[i] ?? 0) * scale)));
    data.writeInt16LE(s, i * 2);
  }
  const header = Buffer.alloc(44);
  header.write('RIFF', 0, 'latin1');
  header.writeUInt32LE(36 + data.length, 4);
  header.write('WAVE', 8, 'latin1');
  header.write('fmt ', 12, 'latin1');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(CHORUS_RATE, 24);
  header.writeUInt32LE(CHORUS_RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36, 'latin1');
  header.writeUInt32LE(data.length, 40);
  return { wav: Buffer.concat([header, data]), seconds: Math.max(1, Math.round((total / CHORUS_RATE) * 10) / 10) };
}

/** Primera nota de la sala demo: el «¡Hola!» en coro de los tres Reyes. Best-effort: si falla, no hay coro y ya. */
async function seedChorus(room: Room): Promise<void> {
  try {
    const store = getRoomStore();
    const pcms = await Promise.all(
      DEMO_KING_ORDER.map(async (king) => {
        const pcm = await synthesizePcm(voiceIdFor(king), CHORUS_TEXT);
        void recordVoiceSpend(room.id, 'saludo', CHORUS_TEXT.length, voiceModel());
        return pcm;
      }),
    );
    const { wav, seconds } = mixChorusWav(pcms);
    const path = `${room.id}/${randomUUID()}.wav`;
    await store.uploadFile('voices', path, wav, 'audio/wav');
    await store.insertMessage({ roomId: room.id, sender: 'king', kind: 'voice', body: CHORUS_TEXT, audioPath: path, durationS: seconds });
  } catch {
    /* sin coro: la demo abre con la bienvenida de siempre */
  }
}

/**
 * Respuesta del personaje EN LA DEMO: con voz, el texto se reparte por frases
 * entre los tres Reyes y suena como una sola nota; el Rey que abre rota con
 * cada nota de voz que ya tenga la sala. Cualquier problema (topes, síntesis)
 * repliega al camino de siempre (addKingReply: una voz —la del personaje— o
 * texto), así la demo nunca se queda sin respuesta. Los portales de verdad no
 * pasan por aquí: allí el trío sigue con su portavoz único.
 */
export async function addDemoKingReply(room: Room, text: string, mode: 'voice' | 'text'): Promise<ReplyOutcome> {
  if (mode === 'text' || !KING_VOICE_ENABLED) return addKingReply(room, text, 0, mode);
  if (!prepareSpeechText(text)) return addKingReply(room, text, 0, mode);
  if ((await voiceAllowance(room, text)) !== 'ok') return addKingReply(room, text, 0, mode);
  const store = getRoomStore();
  const prior = await store.listMessages(room.id, { deliveredOnly: false });
  const startIndex = prior.filter((m) => m.sender === 'king' && m.kind === 'voice').length;
  const turns = await synthesizeTurnAudio(room, text, startIndex);
  if (!turns) return addKingReply(room, text, 0, 'voice');
  const path = `${room.id}/${randomUUID()}.mp3`;
  await store.uploadFile('voices', path, turns.audio, 'audio/mpeg');
  const rec = await store.insertMessage({
    roomId: room.id,
    sender: 'king',
    kind: 'voice',
    body: text,
    audioPath: path,
    durationS: Math.min(120, turns.seconds),
  });
  publishRefresh(room.id, rec.deliverAt);
  return { delivered: 'voice' };
}

/** Mensaje de bienvenida del personaje (con su voz si se puede; si no, por escrito). Solo si la sala está vacía. */
async function seedDemoRoom(room: Room): Promise<void> {
  try {
    const store = getRoomStore();
    const existing = await store.listMessages(room.id, { deliveredOnly: false });
    if (existing.length > 0) return;
    if (KING_VOICE_ENABLED) {
      // La demo abre con el coro de los tres y sigue con la bienvenida, también a tres voces.
      await seedChorus(room);
      const turns = await synthesizeTurnAudio(room, SEED_TEXT, 0);
      if (turns) {
        const path = `${room.id}/${randomUUID()}.mp3`;
        await store.uploadFile('voices', path, turns.audio, 'audio/mpeg');
        await store.insertMessage({ roomId: room.id, sender: 'king', kind: 'voice', body: SEED_TEXT, audioPath: path, durationS: Math.min(120, turns.seconds) });
        return;
      }
    }
    if (prepareSpeechText(SEED_TEXT)) {
      try {
        const { audio, seconds } = await synthesizeKingVoice(room.character, SEED_TEXT, { roomId: room.id, kind: 'reply' });
        const path = `${room.id}/${randomUUID()}.mp3`;
        await store.uploadFile('voices', path, audio, 'audio/mpeg');
        await store.insertMessage({ roomId: room.id, sender: 'king', kind: 'voice', body: SEED_TEXT, audioPath: path, durationS: Math.min(120, seconds) });
        return;
      } catch {
        /* sin voz (sin clave o sin cuota): la bienvenida va por escrito */
      }
    }
    await store.insertMessage({ roomId: room.id, sender: 'king', kind: 'text', body: SEED_TEXT });
  } catch {
    /* la bienvenida es un adorno: si falla, la demo sigue funcionando vacía */
  }
}

const TRIM_EVERY_MS = 5 * 60_000;
const lastTrim = new Map<string, number>();

/**
 * Recorte de la sala demo: los mensajes de los visitantes no se acumulan para
 * siempre. Al pasar de DEMO_TRIM_THRESHOLD se borran los más antiguos (con sus
 * audios y fotos) y quedan los últimos DEMO_KEEP_MESSAGES. Se llama tras cada
 * escritura, como mucho una vez cada pocos minutos por sala.
 */
export async function maybeTrimDemoRoom(room: Room): Promise<void> {
  const now = Date.now();
  if (now - (lastTrim.get(room.id) ?? 0) < TRIM_EVERY_MS) return;
  lastTrim.set(room.id, now);
  try {
    const store = getRoomStore();
    const records = await store.listMessages(room.id, { deliveredOnly: false });
    const excess = trimCount(records.length);
    if (excess <= 0) return;
    for (const m of records.slice(0, excess)) {
      const row = await store.deleteMessage(room.id, m.id);
      if (!row) continue;
      if (row.audioPath) await store.removeFile('voices', row.audioPath).catch(() => undefined);
      if (row.imagePath) await store.removeFile('media', row.imagePath).catch(() => undefined);
      if (row.videoPath) await store.removeFile('videos', row.videoPath).catch(() => undefined);
    }
  } catch {
    /* el recorte es higiene, nunca debe romper un envío */
  }
}
