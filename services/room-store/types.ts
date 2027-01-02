export type Bucket = 'voices' | 'media' | 'videos';
export type Sender = 'child' | 'king' | 'system';
export type MessageKind = 'text' | 'voice' | 'photo' | 'video';

export interface RoomRecord {
  id: string;
  childName: string;
  characterId: string;
  childTokenHash: string;
  parentTokenHash: string;
  /** Nombre que la familia le pone al personaje (solo el elfo). */
  characterAlias: string | null;
  /** 'm' o 'f' (solo el elfo). */
  characterGender: string | null;
  /** Cuántas veces se ha cambiado el enlace del niño (0 = nunca). */
  childLinkVersion: number;
  /** ¿Lee ya el niño? 'yes' | 'learning' | 'no'. */
  readingLevel: string;
  /** Fin de la prueba gratuita (null = sin límite). */
  trialEndsAt: string | null;
  /** Pase de Navidad que desbloqueal portal (null = sin pase). */
  passId: string | null;
  /** Variante de idioma: 'es', 'es-419' o 'en'. */
  locale: string;
  /** Huella del enlace de familia (null = sala sin familia). */
  familyHash: string | null;
  /** Dato interno para derivar el enlace de padres desde el de familia. */
  familySeed: string | null;
  /** Apodo de la familia (opcional). */
  familyName: string | null;
  /** Huella del PIN de los padres (null = sin PIN). */
  parentPin: string | null;
  /** Huella del código de rescate del PIN. */
  pinRecovery: string | null;
  /** Foto de perfil propia del personaje (ruta en el bucket 'media'); null = la de siempre. */
  avatarPath: string | null;
  /** Cuándo se creó el portal (ISO). Para el aviso «aún no has escrito». */
  createdAt?: string | null;
  /** ¿Ya se sabe con qué se abrió el portal? (visit_device rellenado) */
  visitSet?: boolean;
  expiresAt: string;
}

export interface PassRecord {
  id: string;
  /** 'donation': nació de una aportación voluntaria desde el panel de la familia que alcanzaba el precio del Pase. */
  kind: 'paid' | 'gift' | 'donation';
  stripeSessionId: string | null;
  parentPassId: string | null;
  roomsLimit: number;
  expiresAt: string;
}

export interface NewPass {
  tokenHash: string;
  kind: 'paid' | 'gift' | 'donation';
  stripeSessionId?: string | null;
  /** Pago de Stripe (pi_…): sirve para retirar el pase si se devuelve el dinero. */
  stripePaymentIntent?: string | null;
  parentPassId?: string | null;
  amountCents?: number | null;
  expiresAt: string;
}

export interface MessageRecord {
  id: string;
  roomId: string;
  sender: Sender;
  kind: MessageKind;
  body: string | null;
  audioPath: string | null;
  imagePath: string | null;
  videoPath: string | null;
  durationS: number | null;
  effect: 'surprise' | 'letter' | null;
  deliverAt: string;
  createdAt: string;
  /** Última edición del texto (los padres); null si nunca se ha editado. */
  editedAt: string | null;
}

export interface NewMessage {
  roomId: string;
  sender: Sender;
  kind: MessageKind;
  body?: string | null;
  audioPath?: string | null;
  imagePath?: string | null;
  videoPath?: string | null;
  durationS?: number | null;
  effect?: 'surprise' | 'letter' | null;
  deliverAt?: string;
}

export interface NewRoom {
  childTokenHash: string;
  parentTokenHash: string;
  childName: string;
  characterId: string;
  characterAlias?: string | null;
  characterGender?: string | null;
  creatorHash: string;
  expiresAt: string;
  readingLevel?: string;
  trialEndsAt?: string | null;
  passId?: string | null;
  locale?: string;
  familyHash?: string | null;
  familySeed?: string | null;
  familyName?: string | null;
  parentPin?: string | null;
  pinRecovery?: string | null;
  /** Con qué se abrió el portal (etiquetas cortas, sin IP): ver lib/visitorInfo.ts. */
  visit?: { device?: string; os?: string; browser?: string; lang?: string; country?: string; city?: string; src?: string } | null;
}

/**
 * Puerto de persistencia de la mensajería. Implementaciones:
 *  - SupabaseRoomStore (producción)
 *  - MemoryRoomStore (solo desarrollo/tests, nunca en producción)
 * Las implementaciones lanzan RoomError('RATE_LIMITED') cuando toca.
 */
export interface ContactRecord {
  scope: string;
  email: string;
  marketingOptIn: boolean;
  createdAt: string;
}

export type FeedbackKind = 'problema' | 'idea' | 'duda' | 'otro';
export type FeedbackStatus = 'nuevo' | 'leido' | 'resuelto';
export interface FeedbackRecord {
  id: string;
  createdAt: string;
  kind: FeedbackKind;
  message: string;
  email: string | null;
  path: string | null;
  scope: string | null;
  status: FeedbackStatus;
}
export interface NewFeedback {
  kind: FeedbackKind;
  message: string;
  email: string | null;
  path: string | null;
  scope: string | null;
}

export interface RoomStore {
  insertRoom(room: NewRoom): Promise<void>;
  /** Devuelve null si no existe o ha caducado. */
  findRoomByTokenHash(hash: string): Promise<RoomRecord | null>;
  insertMessage(message: NewMessage): Promise<MessageRecord>;
  listMessages(roomId: string, opts: { deliveredOnly: boolean }): Promise<MessageRecord[]>;
  /**
   * Huella barata del estado del portal. Cambia al llegar un mensaje o al vencer uno
   * diferido. Permite responder "sin cambios" sin listar ni firmar nada.
   */
  getRoomVersion(roomId: string, opts: { deliveredOnly: boolean }): Promise<string>;
  countSystemMessagesSince(roomId: string, sinceIso: string): Promise<number>;
  /** Sustituye el enlace del niño por otro nuevo (el anterior deja de funcionar). */
  updateChildLink(roomId: string, version: number, childTokenHash: string): Promise<boolean>;
  getMessage(roomId: string, messageId: string): Promise<MessageRecord | null>;
  /** Cambia el texto de un mensaje del personaje (texto o pie de foto). Devuelve la fila o null. */
  updateMessageBody(roomId: string, messageId: string, body: string | null, nowIso: string): Promise<MessageRecord | null>;
  /** Cambia el nombre y/o el personaje del portal. */
  /** Rellena con qué se abre un portal ya creado, solo si aún no se sabía (nunca pisa lo guardado). */
  fillRoomVisit(roomId: string, visit: NonNullable<NewRoom['visit']>): Promise<void>;
  updateRoom(roomId: string, patch: { childName?: string; characterId?: string; characterAlias?: string | null; characterGender?: string | null; avatarPath?: string | null }): Promise<boolean>;
  /** Rutas de todos los archivos del portal (también de mensajes no entregados). */
  listFilePaths(roomId: string): Promise<{ bucket: Bucket; path: string }[]>;
  /** Borral portal y sus mensajes (los archivos se borran antes con removeFile). */
  deleteRoom(roomId: string): Promise<void>;
  /** Borra cualquier mensaje del portal (error de los padres). Devuelve la fila borrada para limpiar sus archivos, o null. */
  deleteMessage(roomId: string, messageId: string): Promise<MessageRecord | null>;
  /** Borra un archivo del almacén (sin error si no existe). */
  removeFile(bucket: Bucket, path: string): Promise<void>;
  /** Borra un mensaje del personaje que aún no se ha entregado (programado). Devuelve si existía. */
  deletePendingMessage(roomId: string, messageId: string, nowIso: string): Promise<boolean>;
  /** Respuestas con voz del personaje en esa sala desde `sinceIso` (tope por sala). */
  countVoiceRepliesSince(roomId: string, sinceIso: string): Promise<number>;
  /** Caracteres sintetizados en toda la app desde `sinceIso` (tope de coste diario). */
  sumVoiceCharsSince(sinceIso: string): Promise<number>;
  uploadFile(bucket: Bucket, path: string, data: Buffer, contentType: string): Promise<void>;
  signedUrls(bucket: Bucket, paths: string[]): Promise<Map<string, string>>;
  /** ¿Existe ya este archivo? (para reutilizar audios generados, como el saludo). */
  fileExists(bucket: Bucket, path: string): Promise<boolean>;
  /** Borra salas caducadas (y sus mensajes y archivos). */
  deleteExpired(nowIso: string): Promise<{ rooms: number; files: number }>;

  // ── Prueba gratuita y pases ──
  /** Portales de prueba (sin pase) creadas desde ese dispositivo/conexión desde `sinceIso`. */
  countTrialRoomsByCreatorSince(creatorHash: string, sinceIso: string): Promise<number>;
  /** Crea el pase; si ya existe uno con ese stripeSessionId, devuelve el existente (idempotente). */
  insertPass(pass: NewPass): Promise<PassRecord>;
  findPassByTokenHash(hash: string): Promise<PassRecord | null>;
  findPassById(id: string): Promise<PassRecord | null>;
  findPassByStripeSession(sessionId: string): Promise<PassRecord | null>;
  findPassByPaymentIntent(paymentIntent: string): Promise<PassRecord | null>;
  /** Retira el pase (y el de regalo que salió de él): caduca ya y las salas vuelven a la prueba ya terminada. Devuelve cuántas salas se bloquean. */
  revokePass(passId: string, nowIso: string): Promise<number>;
  /** El pase regalado por otro pase (si existe). */
  findGiftOf(passId: string): Promise<PassRecord | null>;
  countRoomsByPass(passId: string): Promise<number>;
  /** Asocia un pase al portal (quita el límite de la prueba) y, si tiene familia, a las demás salas de la familia sin pase. */
  attachPass(roomId: string, passId: string): Promise<boolean>;
  /** Portales vigentes de una familia, de la más antigua a la más reciente. */
  listRoomsByFamilyHash(hash: string): Promise<RoomRecord[]>;
  /** Pone, cambia o quita el PIN (y su código de rescate): en todos los portales de la familia, o solo en el portal si no tiene. */
  setPin(scope: { roomId: string; familyHash: string | null }, pin: string | null, recovery: string | null): Promise<void>;
  /** Cambia el apodo de todos los portales de la familia. */
  updateFamilyName(hash: string, name: string | null): Promise<void>;
  // ── Correo de los padres (opcional) ──
  /** Guarda (o actualiza) el correo de un ámbito. `marketing` es la última decisión de la persona. */
  upsertContact(c: { scope: string; email: string; marketing: boolean; consentVersion: string }): Promise<void>;
  /** El contacto guardado de un ámbito (familia), si lo hay: para saber si la llave ya está a salvo en un correo. */
  findContactByScope(scope: string): Promise<ContactRecord | null>;
  /** Borra todos los registros de ese correo (baja). Devuelve cuántos. */
  deleteContactsByEmail(email: string): Promise<number>;
  /** Borra los correos SIN consentimiento de novedades guardados antes de `beforeIso`. */
  purgeContacts(beforeIso: string): Promise<number>;
  listContacts(): Promise<ContactRecord[]>;
  // ── Comentarios de los padres ──
  insertFeedback(f: NewFeedback): Promise<void>;
  listFeedback(limit: number): Promise<FeedbackRecord[]>;
  setFeedbackStatus(id: string, status: FeedbackStatus): Promise<boolean>;
  /** Cambia el nivel de lectura del portal. */
  updateReadingLevel(roomId: string, level: string): Promise<boolean>;
}
