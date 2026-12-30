import 'server-only';
import { rateLimit } from '@/lib/security';

/** Ventana del tope diario global: 24 h fijas, como el resto de límites en memoria del proyecto. */
const DAILY_WINDOW_MS = 24 * 3_600_000;

/** Tope diario global de la prueba de voz (cada generación y cada dictado gastan créditos de ElevenLabs). */
export function voiceDemoDailyLimit(): number {
  const n = Number(process.env.VOICE_DEMO_DAILY_LIMIT);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 200;
}

/** Consume una unidad del tope diario global de la prueba de voz; false si ya se alcanzó. */
export function consumeVoiceDemoDaily(): boolean {
  return rateLimit('voice-demo:daily', voiceDemoDailyLimit(), DAILY_WINDOW_MS);
}

/**
 * Tope diario global del dictado del PANEL de padres: contador propio, separado del de la demo
 * pública, para que el tráfico de la portada nunca deje sin dictado a las familias que ya están
 * dentro escribiendo a su peque. Cada dictado es un mensaje corto (~0,003 $ de Scribe), así que
 * el tope es un freno de coste amplio, no una cuota de uso.
 */
export function panelDictadoDailyLimit(): number {
  const n = Number(process.env.PANEL_DICTADO_DAILY_LIMIT);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 3000;
}

/** Consume una unidad del tope diario del dictado del panel; false si ya se alcanzó. */
export function consumePanelDictadoDaily(): boolean {
  return rateLimit('panel-dictado:daily', panelDictadoDailyLimit(), DAILY_WINDOW_MS);
}

/**
 * Tope diario global del dictado de la CARTA a los Reyes (superficie «carta»
 * de /api/transcribe): cubo propio, como el del panel, para que ni la demo
 * pública ni el panel dejen sin dictado al peque que está escribiendo su
 * carta. Frenos de coste, no cuotas de uso.
 */
export function cartaDictadoDailyLimit(): number {
  const n = Number(process.env.CARTA_DICTADO_DAILY_LIMIT);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1500;
}

/** Consume una unidad del tope diario del dictado de la carta; false si ya se alcanzó. */
export function consumeCartaDictadoDaily(): boolean {
  return rateLimit('carta-dictado:daily', cartaDictadoDailyLimit(), DAILY_WINDOW_MS);
}
