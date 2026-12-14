/** Constantes y DTO compartidos de la mensajería (sin secretos). */
import type { Signer } from '@/lib/kings';

export const REPLY_DELAYS = [0, 2, 10, 30] as const;
export type ReplyDelay = (typeof REPLY_DELAYS)[number];

/** DTO que viaja al cliente. */
export interface RoomMessageDTO {
  id: string;
  from: 'child' | 'king' | 'system';
  /** Quién firma (solo mensajes de los padres en portales de Reyes). */
  signer?: Signer;
  kind: 'text' | 'voice' | 'photo' | 'video';
  text?: string;
  audioUrl?: string;
  imageUrl?: string;
  /** Vídeo que mandan los padres como el personaje (p. ej. la trastada de la noche). */
  videoUrl?: string;
  /** Efecto especial en el móvil del niño (modo sorpresa). */
  effect?: 'surprise';
  duration?: number;
  at: string;
  /** Solo en el panel del Paje: aún no entregado al niño. */
  pending?: boolean;
}

/** Mensajes con la voz del personaje incluidos en la prueba gratis (con el Pase, sin este límite). */
export const TRIAL_VOICE_MESSAGES = 3;

export const MAX_VOICE_SECONDS = 60;
export const MAX_VOICE_BYTES = 2 * 1024 * 1024;
export const MAX_PHOTO_BYTES = 1.5 * 1024 * 1024;
/** Vídeos de los padres (como el personaje): sin recomprimir en el móvil, así que el límite es generoso. */
export const MAX_VIDEO_BYTES = 25 * 1024 * 1024;
