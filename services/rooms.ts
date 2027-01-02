import 'server-only';
import { createHash, randomUUID } from 'node:crypto';
import { CHARACTERS, fillChild, isCharacterId, resolveCharacter, roomExpiresAt, type CharacterId } from '@/lib/characters';
import { CHILD_AUDIO_ENABLED, KING_VOICE_ENABLED } from '@/lib/features';
import { TRIAL_VOICE_MESSAGES, type ReplyDelay, type RoomMessageDTO } from '@/lib/royal';
import { deriveChildToken, deriveParentToken, hashToken, newFamilySeed, newToken, TOKEN_REGEX } from '@/lib/tokens';
import { greetingNameLine, prepareSpeechText, synthesizeKingVoice, voiceLimits, voiceModel, voiceIdFor, VoiceError } from '@/lib/voice';
import { publish, publishRefresh, type Audience } from '@/services/realtime';
import { parseLocale, type Locale } from '@/lib/i18n';
import { RoomError } from '@/services/room-errors';
import { getRoomStore } from '@/services/room-store';
import { noteRoomVisit } from '@/lib/roomVisit';
import { track } from '@/lib/metrics';
import type { MessageRecord, NewRoom } from '@/services/room-store/types';
import { annualPassActive, extraPortalsPaid, FREE_GROUPS_PER_KID, paymentsEnabled, trialMs, TRIAL_WINDOW_DAYS, TRIALS_PER_CREATOR } from '@/lib/billing';
import { checkPass, checkPassById } from '@/services/passes';
import { isUnlocked, scopeOf } from '@/services/pin';

export { RoomError };

export type Role = Audience;

export interface Room {
  id: string;
  childName: string;
  character: CharacterId;
  /** Solo el elfo: nombre que le puso la familia y si es chico ('m') o chica ('f'). */
  characterAlias: string | null;
  characterGender: string | null;
  /** Cuántas veces se ha cambiado el enlace del niño. */
  childLinkVersion: number;
  readingLevel: ReadingLevel;
  trialEndsAt: string | null;
  passId: string | null;
  /** Variante de idioma del portal (la misma para los padres y para el niño). */
  locale: Locale;
  /** Huella de la familia (null = sala sin familia). */
  familyHash: string | null;
  /** El portal tiene PIN de padres. */
  hasPin: boolean;
  /** Foto de perfil propia del personaje (ruta en 'media'), si la familia la ha puesto. */
  avatarPath: string | null;
  /** Cuándo se creó el portal (ISO), si se sabe. */
  createdAt?: string | null;
}

export type ReadingLevel = 'yes' | 'learning' | 'no';
const asReading = (v: string): ReadingLevel => (v === 'learning' || v === 'no' ? v : 'yes');

/** Estado de pago del portal, tal como lo ven el panel y el niño. */
export interface RoomAccess {
  /** 'free' = sin límites (cobros apagados o sala antigua) · 'trial' = prueba · 'pass' = con pase. */
  plan: 'free' | 'trial' | 'pass';
  trialEndsAt: string | null;
  /** La prueba ha terminado y no hay pase: no se pueden enviar mensajes nuevos. */
  locked: boolean;
}

export function roomAccess(room: Room, now = Date.now()): RoomAccess {
  if (room.passId) return { plan: 'pass', trialEndsAt: null, locked: false };
  if (!room.trialEndsAt || !paymentsEnabled()) return { plan: 'free', trialEndsAt: null, locked: false };
  return { plan: 'trial', trialEndsAt: room.trialEndsAt, locked: Date.parse(room.trialEndsAt) <= now };
}

/** Bloquea mensajes nuevos cuando la prueba ha terminado (el niño puede seguir leyendo). */
function assertOpen(room: Room): void {
  if (roomAccess(room).locked) throw new RoomError('TRIAL_ENDED');
}

// ── Portales ────────────────────────────────────────────────────────────────

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *  PUERTA DEL RATONCITO — ★ EL PUNTO QUE DEPENDE DE LA ELECCIÓN DE DIEGO ★
 * ═══════════════════════════════════════════════════════════════════════════════
 *  Con el Pase anual (desde el 26-dic-2026), el Ratoncito Pérez deja de entrar en la
 *  cuota gratis de Navidad. Queda UNA decisión de Diego por cerrar:
 *    (a) 'first'  → el PRIMER portal nuevo de Ratoncito ya pide el Pase anual.  ← ACTIVA
 *    (b) 'second' → el primer portal de Ratoncito de la familia es gratis y el
 *                   Pase se pide desde el segundo.
 *  Cambiar de opción = cambiar SOLO el valor de RATONCITO_GATE_MODE aquí abajo
 *  (y, si acaso, el texto de la tarjeta del panel). Nada más en el repo depende
 *  de esta constante: toda la regla vive en esta función.
 *
 *  Grandfathering en ambas opciones: un peque que YA tiene su portal del Ratoncito
 *  (creado en Navidad o con pase) no paga nada por él, nunca.
 */
const RATONCITO_GATE_MODE: 'first' | 'second' = 'first';

function ratoncitoNeedsPass(characterId: CharacterId, kidBeings: ReadonlySet<CharacterId>, familyRatonPortals: number): boolean {
  if (!annualPassActive()) return false; // Antes del 26-dic-2026 manda la cuota de Navidad de siempre.
  if (characterId !== 'raton_perez') return false; // La puerta es solo del Ratoncito.
  if (kidBeings.has('raton_perez')) return false; // Ya es suyo: grandfathering, no se pide nada.
  if (RATONCITO_GATE_MODE === 'first') return true; // (a) El primer portal nuevo ya pide el Pase.
  return familyRatonPortals >= 1; // (b) Gratis el primero de la familia; el Pase, desde el segundo.
}

export async function createRoom(
  input: { childName: string; characterId: CharacterId; characterAlias?: string; characterGender?: 'm' | 'f'; readingLevel?: ReadingLevel; passToken?: string; locale?: Locale; familyToken?: string; familyName?: string; visit?: NewRoom['visit'] },
  creatorHash: string,
): Promise<{ childToken: string; parentToken: string; familyToken: string; plan: RoomAccess['plan'] }> {
  const store = getRoomStore();
  // Familia: se reutiliza solo si ya existe (el servidor no deja elegir un enlace de familia a medida).
  let familyToken = newToken();
  let familyName: string | null = input.familyName?.trim() || null;
  let familyPassId: string | null = null;
  let familyPin: { parentPin: string; pinRecovery: string | null } | null = null;
  // Seres mágicos que ya tiene ESTE peque (por nombre de pila, dentro de su familia): hasta FREE_GROUPS_PER_KID son gratis.
  // Cada ser cuenta por sí mismo (Melchor, Gaspar y Baltasar son tres seres; el chat con los tres juntos es un solo ser).
  const kidKey = (n: string) => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const kidBeings = new Set<CharacterId>();
  let familyRatonPortals = 0; // Portales del Ratoncito que ya tiene la familia (para la puerta, ver ratoncitoNeedsPass).
  const thisKid = kidKey(input.childName);
  if (input.familyToken && TOKEN_REGEX.test(input.familyToken)) {
    const existing = await store.listRoomsByFamilyHash(hashToken(input.familyToken));
    for (const x of existing) {
      if (kidKey(x.childName) === thisKid && isCharacterId(x.characterId)) kidBeings.add(x.characterId);
    }
    familyRatonPortals = existing.filter((x) => x.characterId === 'raton_perez').length;
    if (existing.length > 0) {
      familyToken = input.familyToken;
      familyName = familyName ?? existing.find((x) => x.familyName)?.familyName ?? null;
      familyPassId = existing.find((x) => x.passId)?.passId ?? null;
      const withPin = existing.find((x) => x.parentPin);
      if (withPin?.parentPin) familyPin = { parentPin: withPin.parentPin, pinRecovery: withPin.pinRecovery };
    }
  }
  // Con un pase válido: sin límite. Si no, prueba gratis (con tope suave por dispositivo/conexión).
  let passId: string | null = null;
  let trialEndsAt: string | null = null;
  if (paymentsEnabled()) {
    const pass = input.passToken ? await checkPass(input.passToken) : null;
    if (pass?.state === 'ok' && pass.pass) passId = pass.pass.id;
    else if (familyPassId && (await checkPassById(familyPassId))) passId = familyPassId;
    else {
      const since = new Date(Date.now() - TRIAL_WINDOW_DAYS * 86_400_000).toISOString();
      if ((await store.countTrialRoomsByCreatorSince(creatorHash, since)) >= TRIALS_PER_CREATOR) throw new RoomError('TRIAL_USED');
      trialEndsAt = new Date(Date.now() + trialMs()).toISOString();
    }
  } else if (extraPortalsPaid() && ((kidBeings.size >= FREE_GROUPS_PER_KID && !kidBeings.has(input.characterId)) || ratoncitoNeedsPass(input.characterId, kidBeings, familyRatonPortals))) {
    // Cada peque tiene gratis hasta FREE_GROUPS_PER_KID seres mágicos; un ser más para ese mismo peque pide el Pase
    // (el de la familia o el de este móvil). Lo ya creado queda gratis: si el ser ya es suyo, no se pide nada,
    // aunque ya tenga más seres de los de la cuota (creados antes de esta regla).
    // Un peque nuevo en la familia empieza con kidBeings vacío: su cuota también es gratis.
    // Y desde el 26-dic-2026, un portal NUEVO del Ratoncito pide el Pase aunque le quede cuota
    // (regla aislada en ratoncitoNeedsPass, arriba: es la decisión pendiente de Diego).
    const pass = input.passToken ? await checkPass(input.passToken) : null;
    if (pass?.state === 'ok' && pass.pass) passId = pass.pass.id;
    else if (familyPassId && (await checkPassById(familyPassId))) passId = familyPassId;
    // La puerta del Ratoncito con cuota libre NO es «cuota agotada»: error propio con
    // los seres gratis que aún le quedan al peque, para que el texto diga la verdad
    // de esta familia (S7). Con la cuota llena manda PASS_REQUIRED, como siempre.
    else if (ratoncitoNeedsPass(input.characterId, kidBeings, familyRatonPortals) && kidBeings.size < FREE_GROUPS_PER_KID) throw new RoomError('RATON_PASS_REQUIRED', FREE_GROUPS_PER_KID - kidBeings.size);
    else throw new RoomError('PASS_REQUIRED');
  }
  const familySeed = newFamilySeed();
  const parentToken = deriveParentToken(familyToken, familySeed);
  const childToken = deriveChildToken(parentToken);
  await store.insertRoom({
    childTokenHash: hashToken(childToken),
    parentTokenHash: hashToken(parentToken),
    childName: input.childName,
    characterId: input.characterId,
    characterAlias: input.characterId === 'duende_chispa' ? (input.characterAlias ?? null) : null,
    characterGender: input.characterId === 'duende_chispa' ? (input.characterGender ?? null) : null,
    creatorHash,
    expiresAt: roomExpiresAt(CHARACTERS[input.characterId]).toISOString(),
    readingLevel: input.readingLevel ?? 'yes',
    locale: input.locale ?? 'es',
    trialEndsAt,
    passId,
    familyHash: hashToken(familyToken),
    familySeed,
    familyName,
    parentPin: familyPin?.parentPin ?? null,
    pinRecovery: familyPin?.pinRecovery ?? null,
    visit: input.visit ?? null,
  });
  return { childToken, parentToken, familyToken, plan: passId ? 'pass' : trialEndsAt ? 'trial' : 'free' };
}

/** Resuelve token → sala + rol. El token se compara por hash; nunca se guarda en claro. */
export async function findRoomByToken(token: string, opts: { allowLocked?: boolean } = {}): Promise<{ room: Room; role: Role; locked: boolean } | null> {
  if (!TOKEN_REGEX.test(token)) return null;
  const h = hashToken(token);
  const rec = await getRoomStore().findRoomByTokenHash(h);
  if (!rec || !isCharacterId(rec.characterId)) return null;
  const role: Role = rec.childTokenHash === h ? 'child' : 'parent';
  if (!rec.visitSet) void noteRoomVisit(rec.id); // portal anterior a las etiquetas: se rellena con su primer uso
  // Bloqueo parental: con PIN, el enlace de padres solo sirve si el panel está desbloqueado en este navegador.
  const locked = role === 'parent' && !!rec.parentPin && !(await isUnlocked(scopeOf(rec)));
  if (locked && !opts.allowLocked) return null;
  return {
    room: { id: rec.id, childName: rec.childName, character: rec.characterId, characterAlias: rec.characterAlias, characterGender: rec.characterGender, childLinkVersion: rec.childLinkVersion, readingLevel: asReading(rec.readingLevel), trialEndsAt: rec.trialEndsAt, passId: rec.passId, locale: parseLocale(rec.locale) ?? 'es', familyHash: rec.familyHash, hasPin: !!rec.parentPin, avatarPath: rec.avatarPath, createdAt: rec.createdAt ?? null },
    role,
    locked,
  };
}

/** ¿Tiene este ámbito (familia) un correo guardado? Es la llave de la casa: sin correo, perder el enlace es perder el portal. */
export async function scopeHasEmail(scope: string): Promise<boolean> {
  return !!(await getRoomStore().findContactByScope(scope));
}

// ── Lectura ──────────────────────────────────────────────────────────────

/** Versión del estado del portal para el sondeo condicional. */
export async function getMessagesVersion(room: Room, role: Role): Promise<string> {
  return getRoomStore().getRoomVersion(room.id, { deliveredOnly: role === 'child' });
}

export async function listMessages(room: Room, role: Role): Promise<RoomMessageDTO[]> {
  const store = getRoomStore();
  const records = await store.listMessages(room.id, { deliveredOnly: role === 'child' });

  const [voiceUrls, mediaUrls, videoUrls] = await Promise.all([
    store.signedUrls('voices', records.flatMap((m) => (m.audioPath ? [m.audioPath] : []))),
    store.signedUrls('media', records.flatMap((m) => (m.imagePath ? [m.imagePath] : []))),
    store.signedUrls('videos', records.flatMap((m) => (m.videoPath ? [m.videoPath] : []))),
  ]);

  const now = Date.now();
  return records.map((m) => {
    const dto: RoomMessageDTO = { id: m.id, from: m.sender === 'king' ? 'king' : m.sender, kind: m.kind, at: m.deliverAt };
    if (m.audioPath) dto.audioUrl = voiceUrls.get(m.audioPath);
    if (m.imagePath) dto.imageUrl = mediaUrls.get(m.imagePath);
    if (m.videoPath) dto.videoUrl = videoUrls.get(m.videoPath);
    if (m.effect) dto.effect = m.effect;
    if (m.durationS !== null) dto.duration = m.durationS;
    // El niño nunca ve el texto de las notas de voz del personaje (solo el audio).
    if (m.body && (role === 'parent' || m.kind !== 'voice')) dto.text = m.body;
    if (role === 'parent' && Date.parse(m.deliverAt) > now) dto.pending = true;
    return dto;
  });
}

// ── Validación de ficheros por firma de bytes ────────────────────────────

const AUDIO_TYPES: Record<string, { ext: string; magic: (b: Buffer) => boolean }> = {
  'audio/webm': { ext: 'webm', magic: (b) => b.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3])) },
  'audio/mp4': { ext: 'mp4', magic: (b) => b.subarray(4, 8).toString('latin1') === 'ftyp' },
  'audio/x-m4a': { ext: 'm4a', magic: (b) => b.subarray(4, 8).toString('latin1') === 'ftyp' },
  'audio/ogg': { ext: 'ogg', magic: (b) => b.subarray(0, 4).toString('latin1') === 'OggS' },
};

const IMAGE_TYPES: Record<string, { ext: 'webp' | 'jpg'; magic: (b: Buffer) => boolean }> = {
  'image/webp': {
    ext: 'webp',
    magic: (b) => b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP',
  },
  'image/jpeg': { ext: 'jpg', magic: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
};

const VIDEO_TYPES: Record<string, { ext: 'mp4' | 'mov' | 'webm'; magic: (b: Buffer) => boolean }> = {
  'video/mp4': { ext: 'mp4', magic: (b) => b.subarray(4, 8).toString('latin1') === 'ftyp' },
  'video/quicktime': { ext: 'mov', magic: (b) => ['ftyp', 'moov', 'wide', 'mdat', 'free'].includes(b.subarray(4, 8).toString('latin1')) },
  'video/webm': { ext: 'webm', magic: (b) => b.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3])) },
};

const baseMime = (mime: string) => mime.split(';')[0]?.trim().toLowerCase() ?? '';
export const normalizeAudioType = (mime: string) => (baseMime(mime) in AUDIO_TYPES ? baseMime(mime) : null);
export const normalizeImageType = (mime: string) => (baseMime(mime) in IMAGE_TYPES ? baseMime(mime) : null);
export const normalizeVideoType = (mime: string) => (baseMime(mime) in VIDEO_TYPES ? baseMime(mime) : null);

// ── Escritura ────────────────────────────────────────────────────────────

/** Voz generada: apagada en los portales en inglés (decisión del dueño: en inglés, sin voces de IA). */
/** Sin voz sintética en inglés, catalán ni euskera: las voces son solo en castellano de España. */
const voiceOn = (room: Room): boolean => KING_VOICE_ENABLED && (room.locale === 'es' || room.locale === 'es-419');

/** Notifica a los conectados y deja constancia del retraso si lo hay. */
async function notify(room: Room, rec: MessageRecord): Promise<void> {
  publishRefresh(room.id, rec.deliverAt);
  // La comprobación del primer mensaje se ESPERA dentro de la petición: lanzada sin esperar (void),
  // track() perdía el contexto de la petición (cabeceras y after) y «primer_mensaje» no se grabó
  // ni una sola vez desde que se creó el evento (24-dic, auditoría de medición del 26-dic).
  if (rec.sender === 'king') await noteFirstKingMessage(room);
}

/**
 * KPI «portal creado → primer mensaje»: si el mensaje que acaba de entrar es el primero del personaje en este
 * portal, se apunta el evento «primer_mensaje» (origen = personaje). La medición nunca rompe el envío.
 */
async function noteFirstKingMessage(room: Room): Promise<void> {
  try {
    const prev = await getRoomStore().listMessages(room.id, { deliveredOnly: false });
    if (prev.filter((m) => m.sender === 'king').length <= 1) await track('primer_mensaje', { src: room.character });
  } catch {
    /* sin medición: el mensaje ya está enviado */
  }
}

export async function addChildText(room: Room, text: string, opts: { letter?: boolean } = {}): Promise<void> {
  assertOpen(room);
  const rec = await getRoomStore().insertMessage({ roomId: room.id, sender: 'child', kind: 'text', body: text, effect: opts.letter ? 'letter' : null });
  await notify(room, rec);
  // La carta se apunta como evento propio (origen = personaje), al estilo de
  // «primer_mensaje»: dice si la función se usa en la ventana de Reyes.
  // La medición nunca rompe el envío.
  if (opts.letter) {
    try {
      await track('carta_enviada', { src: room.character });
    } catch {
      /* sin medición: la carta ya está enviada */
    }
  }
}

export async function addPhoto(
  room: Room,
  role: Role,
  image: Buffer,
  mime: string,
  caption: string | null,
  delayMinutes: ReplyDelay = 0,
  scheduledAt?: string,
): Promise<void> {
  assertOpen(room);
  const type = normalizeImageType(mime);
  const spec = type ? IMAGE_TYPES[type] : undefined;
  if (!type || !spec || !spec.magic(image)) throw new RoomError('INVALID_FILE');

  const path = `${room.id}/${randomUUID()}.${spec.ext}`;
  const store = getRoomStore();
  await store.uploadFile('media', path, image, type);
  const rec = await store.insertMessage({
    roomId: room.id,
    sender: role === 'child' ? 'child' : 'king',
    kind: 'photo',
    imagePath: path,
    body: caption,
    deliverAt:
      role === 'parent' ? (scheduledAt ?? (delayMinutes > 0 ? new Date(Date.now() + delayMinutes * 60_000).toISOString() : undefined)) : undefined,
  });
  await notify(room, rec);
}

// ── Foto de perfil propia del personaje ──────────────────────────────────

/** Ruta pública-interna de la foto de perfil (la sirve la propia API con el token). `v` cambia al cambiar la foto. */
export function avatarSrc(room: Room, token: string): string | undefined {
  if (!room.avatarPath) return undefined;
  const v = room.avatarPath.split('/')[1]?.replace(/^avatar-/, '').replace(/\.\w+$/, '') ?? '';
  return `/api/rooms/${token}/avatar?v=${v}`;
}

/** URL firmada de la foto de perfil (null si no hay). */
export async function avatarSignedUrl(room: Room): Promise<string | null> {
  if (!room.avatarPath) return null;
  return (await getRoomStore().signedUrls('media', [room.avatarPath])).get(room.avatarPath) ?? null;
}

/** Los padres ponen (o cambian) la foto de perfil del personaje. La anterior se borra. */
export async function setAvatar(room: Room, image: Buffer, mime: string): Promise<void> {
  const type = normalizeImageType(mime);
  const spec = type ? IMAGE_TYPES[type] : undefined;
  if (!type || !spec || !spec.magic(image)) throw new RoomError('INVALID_FILE');
  const store = getRoomStore();
  const path = `${room.id}/avatar-${randomUUID()}.${spec.ext}`;
  await store.uploadFile('media', path, image, type);
  const ok = await store.updateRoom(room.id, { avatarPath: path });
  if (!ok) {
    await store.removeFile('media', path).catch(() => undefined);
    throw new RoomError('NOT_FOUND');
  }
  if (room.avatarPath) await store.removeFile('media', room.avatarPath).catch(() => undefined);
  publishRefresh(room.id);
}

/** Los padres quitan la foto de perfil: vuelve el retrato de siempre. */
export async function clearAvatar(room: Room): Promise<void> {
  if (!room.avatarPath) return;
  const store = getRoomStore();
  await store.updateRoom(room.id, { avatarPath: null });
  await store.removeFile('media', room.avatarPath).catch(() => undefined);
  publishRefresh(room.id);
}

/** Vídeo de los padres, como el personaje (la trastada de la noche, un saludo…). El niño no puede mandar vídeos. */
export async function addVideo(
  room: Room,
  video: Buffer,
  mime: string,
  caption: string | null,
  delayMinutes: ReplyDelay = 0,
  scheduledAt?: string,
): Promise<void> {
  assertOpen(room);
  const type = normalizeVideoType(mime);
  const spec = type ? VIDEO_TYPES[type] : undefined;
  if (!type || !spec || !spec.magic(video)) throw new RoomError('INVALID_FILE');

  const path = `${room.id}/${randomUUID()}.${spec.ext}`;
  const store = getRoomStore();
  await store.uploadFile('videos', path, video, type);
  const rec = await store.insertMessage({
    roomId: room.id,
    sender: 'king',
    kind: 'video',
    videoPath: path,
    body: caption,
    deliverAt: scheduledAt ?? (delayMinutes > 0 ? new Date(Date.now() + delayMinutes * 60_000).toISOString() : undefined),
  });
  await notify(room, rec);
}

export async function addChildVoice(room: Room, audio: Buffer, mime: string, seconds: number): Promise<void> {
  if (!CHILD_AUDIO_ENABLED) throw new RoomError('INVALID_FILE');
  assertOpen(room);
  const type = normalizeAudioType(mime);
  const spec = type ? AUDIO_TYPES[type] : undefined;
  if (!type || !spec || !spec.magic(audio)) throw new RoomError('INVALID_FILE');

  const path = `${room.id}/${randomUUID()}.${spec.ext}`;
  const store = getRoomStore();
  await store.uploadFile('voices', path, audio, type);
  const rec = await store.insertMessage({ roomId: room.id, sender: 'child', kind: 'voice', audioPath: path, durationS: seconds });
  await notify(room, rec);
}

export interface ReplyOutcome {
  delivered: 'voice' | 'text';
  /** Si se pidió voz y se entregó por escrito, por qué ('trial' = ya se usaron los mensajes con voz de la prueba). */
  fallback?: 'limit' | 'unavailable' | 'trial';
}

// ── Voz: "escuchar antes de enviar" sin pagar dos veces ─────────────────────
// La escucha previa se guarda unos minutos; si los padres envían el mismo texto, se reutiliza ese audio.
type Synth = { audio: Buffer; seconds: number; spokenChars: number };
const PREVIEW_TTL_MS = 15 * 60_000;
const previewCache = (): Map<string, { synth: Synth; exp: number }> => {
  const g = globalThis as unknown as { __voicePreview?: Map<string, { synth: Synth; exp: number }> };
  return (g.__voicePreview ??= new Map());
};
const previewKey = (room: Room, text: string) =>
  createHash('sha256').update(`${room.id}|${voiceIdFor(room.character, room.characterGender)}|${voiceModel()}|${prepareSpeechText(text)}`).digest('base64url');

/** ¿Puede este portal usar la voz ahora? Devuelve el motivo si no. (Lo usa también la demo a tres voces, para respetar los mismos topes.) */
export async function voiceAllowance(room: Room, text: string): Promise<'ok' | 'trial' | 'limit'> {
  const store = getRoomStore();
  if (roomAccess(room).plan === 'trial') {
    const used = await store.countVoiceRepliesSince(room.id, new Date(0).toISOString());
    if (used >= TRIAL_VOICE_MESSAGES) return 'trial';
  }
  const limits = voiceLimits();
  const since = new Date(Date.now() - 24 * 3_600_000).toISOString();
  const [roomReplies, totalChars] = await Promise.all([store.countVoiceRepliesSince(room.id, since), store.sumVoiceCharsSince(since)]);
  if (roomReplies >= limits.roomDailyReplies || totalChars + text.length > limits.dailyChars) return 'limit';
  return 'ok';
}

/** Escucha previa para los padres: genera el audio (sin enviarlo) y lo guarda unos minutos para reutilizarlo al enviar. */
export async function previewVoice(room: Room, text: string): Promise<{ ok: true; audio: Buffer } | { ok: false; reason: 'trial' | 'limit' | 'unavailable' | 'empty' }> {
  assertOpen(room);
  if (!voiceOn(room)) return { ok: false, reason: 'unavailable' };
  if (!prepareSpeechText(text)) return { ok: false, reason: 'empty' };
  const allowed = await voiceAllowance(room, text);
  if (allowed !== 'ok') return { ok: false, reason: allowed };
  const key = previewKey(room, text);
  const cache = previewCache();
  const hit = cache.get(key);
  if (hit && hit.exp > Date.now()) return { ok: true, audio: hit.synth.audio };
  try {
    const synth = await synthesizeKingVoice(room.character, text, { gender: room.characterGender, roomId: room.id, kind: 'preview' });
    const now = Date.now();
    for (const [k, v] of cache) if (v.exp <= now) cache.delete(k);
    cache.set(key, { synth, exp: now + PREVIEW_TTL_MS });
    return { ok: true, audio: synth.audio };
  } catch (err) {
    console.error('[voice-preview]', err instanceof VoiceError ? err.message : err);
    return { ok: false, reason: err instanceof VoiceError && err.kind === 'quota' ? 'limit' : 'unavailable' };
  }
}

export async function addKingReply(
  room: Room,
  text: string,
  delayMinutes: ReplyDelay,
  mode: 'voice' | 'text' = 'text',
  effect?: 'surprise',
  /** Entrega programada (ISO). Si va, sustituye al retraso en minutos. */
  scheduledAt?: string,
): Promise<ReplyOutcome> {
  assertOpen(room);
  const store = getRoomStore();
  const deliverAt = scheduledAt ?? new Date(Date.now() + delayMinutes * 60_000).toISOString();

  const sendText = async (fallback?: ReplyOutcome['fallback']): Promise<ReplyOutcome> => {
    const rec = await store.insertMessage({ roomId: room.id, sender: 'king', kind: 'text', body: text, effect: effect ?? null, deliverAt });
    await notify(room, rec);
    return fallback ? { delivered: 'text', fallback } : { delivered: 'text' };
  };

  // La sorpresa siempre va por escrito (la pantalla especial muestra el texto).
  if (mode === 'text' || !voiceOn(room) || effect === 'surprise') return sendText();
  if (!prepareSpeechText(text)) return sendText();

  // Prueba gratis: unos pocos mensajes con voz. Topes de coste: por sala y diario global. Si no, por escrito.
  const allowed = await voiceAllowance(room, text);
  if (allowed !== 'ok') return sendText(allowed);

  let synth: Synth;
  const cached = previewCache().get(previewKey(room, text));
  if (cached && cached.exp > Date.now()) {
    synth = cached.synth; // lo que los padres escucharon es exactamente lo que recibe el niño
    previewCache().delete(previewKey(room, text));
  } else {
    try {
      synth = await synthesizeKingVoice(room.character, text, { gender: room.characterGender, roomId: room.id, kind: 'reply' });
    } catch (err) {
      console.error('[voice]', err instanceof VoiceError ? err.message : err);
      return sendText(err instanceof VoiceError && err.kind === 'quota' ? 'limit' : 'unavailable');
    }
  }
  const { audio, seconds } = synth;
  const path = `${room.id}/${randomUUID()}.mp3`;
  await store.uploadFile('voices', path, audio, 'audio/mpeg');
  const rec = await store.insertMessage({
    roomId: room.id,
    sender: 'king',
    kind: 'voice',
    body: text,
    audioPath: path,
    durationS: Math.min(120, seconds),
    deliverAt,
  });
  await notify(room, rec);
  return { delivered: 'voice' };
}

// ── Saludo con el nombre ("¡Hola, Lucía!") ───────────────────────────────────
// Se genera una vez por sala, la primera vez que el niño abre el sello, y se guarda en la carpeta del portal
// (se borra con ella). El resto del saludo está pregrabado por personaje.
const greetingPath = (room: Room) => `${room.id}/saludo.mp3`;
const greetingInFlight = (): Map<string, Promise<string | null>> => {
  const g = globalThis as unknown as { __greetingInFlight?: Map<string, Promise<string | null>> };
  return (g.__greetingInFlight ??= new Map());
};

export async function greetingAudioUrl(room: Room): Promise<string | null> {
  if (!voiceOn(room)) return null;
  const line = greetingNameLine(room.character, room.childName);
  if (!line) return null;
  const inflight = greetingInFlight();
  const running = inflight.get(room.id);
  if (running) return running;
  const job = (async () => {
    const store = getRoomStore();
    const path = greetingPath(room);
    try {
      if (!(await store.fileExists('voices', path))) {
        const { audio } = await synthesizeKingVoice(room.character, line, { trusted: true, gender: room.characterGender, roomId: room.id, kind: 'saludo' });
        await store.uploadFile('voices', path, audio, 'audio/mpeg').catch((e) => {
          if (!/exist|duplicate/i.test(String(e))) throw e; // otra petición lo subió a la vez
        });
      }
      return (await store.signedUrls('voices', [path])).get(path) ?? null;
    } catch (err) {
      console.error('[greeting]', err instanceof VoiceError ? err.message : err);
      return null;
    } finally {
      inflight.delete(room.id);
    }
  })();
  inflight.set(room.id, job);
  return job;
}

/** Cancela un mensaje programado que aún no se ha entregado. */
export async function cancelPending(room: Room, messageId: string): Promise<boolean> {
  const ok = await getRoomStore().deletePendingMessage(room.id, messageId, new Date().toISOString());
  if (ok) publishRefresh(room.id);
  return ok;
}

/** "Escribiendo…" en vivo hacia el otro lado. No se guarda. */
export function signalTyping(room: Room, from: Role): void {
  publish(room.id, { type: 'typing', from }, from === 'parent' ? 'child' : 'parent');
}

/**
 * Borra un mensaje del portal (lo hacen los padres si hay un error). Desaparece también
 * para el niño en su próxima actualización, y se borran sus audios o fotos del almacén.
 */
export async function eraseMessage(room: Room, messageId: string): Promise<boolean> {
  const store = getRoomStore();
  const row = await store.deleteMessage(room.id, messageId);
  if (!row) return false;
  if (row.audioPath) await store.removeFile('voices', row.audioPath).catch(() => undefined);
  if (row.imagePath) await store.removeFile('media', row.imagePath).catch(() => undefined);
  if (row.videoPath) await store.removeFile('videos', row.videoPath).catch(() => undefined);
  publishRefresh(room.id);
  return true;
}

/** Cambia el texto de un mensaje del personaje (solo texto o pie de foto, nunca audios). */
export async function editMessage(room: Room, messageId: string, text: string): Promise<'ok' | 'not_found' | 'invalid'> {
  const store = getRoomStore();
  const rec = await store.getMessage(room.id, messageId);
  if (!rec || rec.sender !== 'king' || (rec.kind !== 'text' && rec.kind !== 'photo' && rec.kind !== 'video')) return 'not_found';
  if (rec.kind === 'text' && !text) return 'invalid';
  const updated = await store.updateMessageBody(room.id, messageId, text || null, new Date().toISOString());
  if (!updated) return 'not_found';
  publishRefresh(room.id);
  return 'ok';
}

/** Cambia el nombre y/o el personaje del portal. El niño lo verá al volver a abrir su enlace. */
export async function editRoom(
  room: Room,
  patch: { childName?: string; characterId?: CharacterId; characterAlias?: string; characterGender?: 'm' | 'f'; readingLevel?: ReadingLevel },
): Promise<boolean> {
  const { readingLevel, ...rest } = patch;
  const store = getRoomStore();
  let ok = true;
  if (Object.keys(rest).length > 0) ok = await store.updateRoom(room.id, rest);
  if (readingLevel) ok = (await store.updateReadingLevel(room.id, readingLevel)) && ok;
  if (ok) publishRefresh(room.id);
  return ok;
}

/**
 * Borral portal por completo: mensajes, audios y fotos. Es irreversible.
 * El niño verá "este portal ya no existe" en su siguiente actualización.
 */
export async function eraseRoom(room: Room): Promise<void> {
  const store = getRoomStore();
  for (const f of await store.listFilePaths(room.id)) {
    await store.removeFile(f.bucket, f.path).catch(() => undefined);
  }
  if (room.avatarPath) await store.removeFile('media', room.avatarPath).catch(() => undefined);
  await store.removeFile('voices', greetingPath(room)).catch(() => undefined);
  await store.deleteRoom(room.id);
  publishRefresh(room.id);
}

/**
 * Cambia el enlace del niño: el anterior deja de funcionar y se genera otro, derivado del de los padres.
 * Devuelve el nuevo token del niño para que los padres lo compartan.
 */
export async function rotateChildLink(room: Room, parentToken: string): Promise<string> {
  const version = room.childLinkVersion + 1;
  const childToken = deriveChildToken(parentToken, version);
  const ok = await getRoomStore().updateChildLink(room.id, version, hashToken(childToken));
  if (!ok) throw new RoomError('NOT_FOUND');
  // Si el niño teníal portal abierta, en su próxima actualización verá que el enlace ya no vale.
  publishRefresh(room.id);
  return childToken;
}

// ── Familias ─────────────────────────────────────────────────────────────

export interface FamilyRoomView {
  childName: string;
  character: CharacterId;
  characterAlias: string | null;
  characterGender: string | null;
  locale: Locale;
  readingLevel: ReadingLevel;
  /** Enlaces secretos reconstruidos desde el enlace de familia. */
  parentToken: string;
  childToken: string;
  expiresAt: string;
  access: RoomAccess;
}

export interface FamilyView {
  name: string | null;
  rooms: FamilyRoomView[];
}

/** Reconstruye todos los portales de una familia a partir de su enlace. null si no existe o ha caducado. */
export async function getFamily(familyToken: string): Promise<FamilyView | null> {
  if (!TOKEN_REGEX.test(familyToken)) return null;
  const recs = await getRoomStore().listRoomsByFamilyHash(hashToken(familyToken));
  const rooms: FamilyRoomView[] = [];
  for (const rec of recs) {
    if (!rec.familySeed || !isCharacterId(rec.characterId)) continue;
    const parentToken = deriveParentToken(familyToken, rec.familySeed);
    // Defensa: el enlace reconstruido tiene que coincidir con la huella guardada.
    if (hashToken(parentToken) !== rec.parentTokenHash) continue;
    const room: Room = {
      id: rec.id, childName: rec.childName, character: rec.characterId, characterAlias: rec.characterAlias, characterGender: rec.characterGender,
      childLinkVersion: rec.childLinkVersion, readingLevel: asReading(rec.readingLevel), trialEndsAt: rec.trialEndsAt, passId: rec.passId,
      locale: parseLocale(rec.locale) ?? 'es', familyHash: rec.familyHash, hasPin: !!rec.parentPin, avatarPath: rec.avatarPath,
    };
    rooms.push({
      childName: rec.childName,
      character: rec.characterId,
      characterAlias: rec.characterAlias,
      characterGender: rec.characterGender,
      locale: room.locale,
      readingLevel: room.readingLevel,
      parentToken,
      childToken: deriveChildToken(parentToken, rec.childLinkVersion),
      expiresAt: rec.expiresAt,
      access: roomAccess(room),
    });
  }
  if (rooms.length === 0) return null;
  return { name: recs.find((r) => r.familyName)?.familyName ?? null, rooms };
}

/** Cambia el apodo de la familia (se ve dentro de la página de familia, nunca en la dirección). */
export async function renameFamily(familyToken: string, name: string | null): Promise<boolean> {
  if (!TOKEN_REGEX.test(familyToken)) return false;
  const hash = hashToken(familyToken);
  if ((await getRoomStore().listRoomsByFamilyHash(hash)).length === 0) return false;
  await getRoomStore().updateFamilyName(hash, name);
  return true;
}
