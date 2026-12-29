import 'server-only';
import { rateLimit } from '@/lib/security';

/** Ventana del tope diario: 24 h fijas, como el resto de límites en memoria del proyecto. */
const DAILY_WINDOW_MS = 24 * 3_600_000;

/**
 * Tope diario de respuestas CON VOZ del personaje en la demo pública. Cada respuesta
 * genera un audio con ElevenLabs y cuesta créditos reales, y la demo está abierta a
 * todo internet: este contador es el freno de coste principal, por encima de los
 * límites por IP de cada ruta y de los topes globales de voz de los portales
 * (VOICE_ROOM_DAILY_LIMIT / VOICE_DAILY_CHAR_LIMIT, que también se aplican).
 * Se puede ajustar con DEMO_DAILY_REPLY_LIMIT sin tocar código.
 */
export function demoReplyDailyLimit(): number {
  const n = Number(process.env.DEMO_DAILY_REPLY_LIMIT);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 120;
}

/** Consume una unidad del tope diario de respuestas con voz de la demo; false si ya se alcanzó. */
export function consumeDemoReplyDaily(): boolean {
  return rateLimit('demo-reply:daily', demoReplyDailyLimit(), DAILY_WINDOW_MS);
}
