import 'server-only';
import { createHmac, randomUUID } from 'node:crypto';
import { DEMO_CHARACTER_ID, DEMO_CHILD_NAME, trimCount } from '@/lib/demo';
import { deriveChildToken, deriveParentToken, hashToken } from '@/lib/tokens';
import { prepareSpeechText, synthesizeKingVoice } from '@/lib/voice';
import { getRoomStore } from '@/services/room-store';
import { findRoomByToken, type Room } from '@/services/rooms';

/**
 * El portal demo de la doble vista pública (ver lib/demo.ts): UN portal real de
 * Melchor con una peque ficticia, compartido por todos los visitantes de la web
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
  '¡Hola, Lucía! Soy el Rey Melchor. Gaspar, Baltasar y yo ya estamos preparando los camellos para el gran viaje desde Oriente, y la noche del 5 de enero pasaremos por tu casa. Escríbeme lo que quieras: te leo aquí, en mi portal mágico.';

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

/** Mensaje de bienvenida del personaje (con su voz si se puede; si no, por escrito). Solo si la sala está vacía. */
async function seedDemoRoom(room: Room): Promise<void> {
  try {
    const store = getRoomStore();
    const existing = await store.listMessages(room.id, { deliveredOnly: false });
    if (existing.length > 0) return;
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
