import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { KING_VOICE_ENABLED } from '@/lib/features';
import { fail, guarded } from '@/lib/http';
import { getClientNetwork, rateLimit } from '@/lib/security';
import { prepareSpeechText, synthesizeKingVoice, VoiceError } from '@/lib/voice';
import { isVoiceDemoCharacter, VOICE_DEMO_MAX_CHARS, voiceDemoTextBlocked } from '@/lib/voice-demo';

export const dynamic = 'force-dynamic';

/** Generaciones por IP y minuto en la demo (además del límite por navegador de `guarded`). */
const PER_IP_PER_MINUTE = 5;
/** Ventana del tope diario global: 24 h fijas, como el resto de límites en memoria del proyecto. */
const DAILY_WINDOW_MS = 24 * 3_600_000;

/** Tope diario global de generaciones de la demo (cada una gasta créditos de ElevenLabs). */
function demoDailyLimit(): number {
  const n = Number(process.env.VOICE_DEMO_DAILY_LIMIT);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 200;
}

/**
 * Prueba pública de voz de la portada: sintetiza un mensaje corto con la voz del personaje
 * reutilizando el mismo pipeline de los portales (lib/voice.ts), pero SIN crear ningún portal
 * y SIN guardar el texto en la base de datos (al no pasar roomId tampoco se apunta gasto a
 * ningún portal; solo quedan los contadores en memoria de los límites). Guardas: texto de
 * hasta 140 caracteres, filtro básico de contenido, 5/min por IP y tope diario global.
 */
export async function POST(req: NextRequest) {
  return guarded('voice-demo', { key: 'voice-demo', max: PER_IP_PER_MINUTE, windowMs: 60_000 }, async () => {
    const net = await getClientNetwork();
    if (!rateLimit(`voice-demo-ip:${net}`, PER_IP_PER_MINUTE, 60_000)) {
      return fail('RATE_LIMITED', 'Demasiadas peticiones. Espera un momento.', 429);
    }
    if (!KING_VOICE_ENABLED || !process.env.ELEVENLABS_API_KEY?.trim()) {
      return fail('VOICE', 'La prueba de voz no está disponible ahora mismo.', 409);
    }
    const body = (await req.json().catch(() => null)) as { character?: unknown; text?: unknown } | null;
    if (!isVoiceDemoCharacter(body?.character)) return fail('VALIDATION', 'Elige un personaje.', 400);
    const raw = typeof body?.text === 'string' ? body.text : '';
    if (raw.trim().length > VOICE_DEMO_MAX_CHARS) {
      return fail('VALIDATION', `El mensaje es demasiado largo: máximo ${VOICE_DEMO_MAX_CHARS} caracteres.`, 400);
    }
    if (!prepareSpeechText(raw)) return fail('VALIDATION', 'Escribe algo que se pueda decir en voz alta.', 400);
    if (voiceDemoTextBlocked(raw)) {
      return fail('VALIDATION', 'Uy, ese mensaje no suena muy mágico. Prueba con otro texto.', 400);
    }
    if (!rateLimit('voice-demo:daily', demoDailyLimit(), DAILY_WINDOW_MS)) {
      return fail('VOICE', 'Hoy la prueba ya ha cantado mucho y está descansando. Vuelve mañana y escúchala otra vez.', 429);
    }
    try {
      const { audio } = await synthesizeKingVoice(body.character, raw);
      return new NextResponse(new Uint8Array(audio), { headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' } });
    } catch (err) {
      if (err instanceof VoiceError && err.kind === 'quota') {
        return fail('VOICE', 'La voz está descansando un rato. Inténtalo un poco más tarde.', 409);
      }
      console.error('[voice-demo]', err instanceof VoiceError ? err.message : err);
      return fail('VOICE', 'La voz no está disponible ahora mismo. Inténtalo de nuevo.', 409);
    }
  });
}
