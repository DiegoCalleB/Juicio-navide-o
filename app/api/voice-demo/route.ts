import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { KING_VOICE_ENABLED } from '@/lib/features';
import { fail, guarded } from '@/lib/http';
import { getClientNetwork, rateLimit } from '@/lib/security';
import { joinMp3Segments, prepareSpeechText, synthesizeKingVoice, VoiceError } from '@/lib/voice';
import { isVoiceDemoSelection, VOICE_DEMO_MAX_CHARS, VOICE_DEMO_TRIO_ID, voiceDemoTextBlocked } from '@/lib/voice-demo';
import { assignTurns, splitSentences } from '@/lib/voice-turns';
import { consumeVoiceDemoDaily } from '@/lib/voice-demo-limits';

export const dynamic = 'force-dynamic';

/** Generaciones por IP y minuto en la demo (además del límite por navegador de `guarded`). */
const PER_IP_PER_MINUTE = 5;

/**
 * La opción «Los tres Reyes»: el texto se trocea en frases y cada frase la
 * sintetiza un Rey por turnos (Melchor → Gaspar → Baltasar, con el reparto
 * de lib/voice-turns.ts), en paralelo, y las piezas se cosen en UN solo
 * audio con joinMp3Segments. Si el reparto falla por cualquier pieza,
 * repliega a la voz única del trío (Melchor de portavoz, como en los
 * portales): la prueba no se queda muda por el adorno. Las guardas son las
 * de siempre y se aplican antes, sobre la petición entera: el tope diario
 * se consume una vez por generación, la diga un Rey o los tres.
 */
async function synthesizeTrioVoice(raw: string): Promise<Buffer> {
  const turns = assignTurns(splitSentences(raw), 0);
  if (turns.length > 1) {
    try {
      const parts = await Promise.all(turns.map((t) => synthesizeKingVoice(t.character, t.text)));
      return joinMp3Segments(parts.map((p) => p.audio));
    } catch {
      // Repliegue al portavoz: se sintetiza el texto entero de una vez, abajo.
    }
  }
  const { audio } = await synthesizeKingVoice(VOICE_DEMO_TRIO_ID, raw);
  return audio;
}

/**
 * Prueba pública de voz de la portada: sintetiza un mensaje corto con la voz del personaje
 * reutilizando el mismo pipeline de los portales (lib/voice.ts), pero SIN crear ningún portal
 * y SIN guardar el texto en la base de datos (al no pasar roomId tampoco se apunta gasto a
 * ningún portal; solo quedan los contadores en memoria de los límites). Guardas: texto de
 * hasta 140 caracteres, filtro básico de contenido, 5/min por IP y tope diario global.
 * Con el personaje `reyes_magos` (la opción «Los tres Reyes» del selector) el mensaje lo
 * dicen los tres Reyes por turnos, frase a frase, en un solo audio: synthesizeTrioVoice.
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
    if (!isVoiceDemoSelection(body?.character)) return fail('VALIDATION', 'Elige un personaje.', 400);
    const raw = typeof body?.text === 'string' ? body.text : '';
    if (raw.trim().length > VOICE_DEMO_MAX_CHARS) {
      return fail('VALIDATION', `El mensaje es demasiado largo: máximo ${VOICE_DEMO_MAX_CHARS} caracteres.`, 400);
    }
    if (!prepareSpeechText(raw)) return fail('VALIDATION', 'Escribe algo que se pueda decir en voz alta.', 400);
    if (voiceDemoTextBlocked(raw)) {
      return fail('VALIDATION', 'Uy, ese mensaje no suena muy mágico. Prueba con otro texto.', 400);
    }
    if (!consumeVoiceDemoDaily()) {
      return fail('VOICE', 'Hoy la prueba ya ha cantado mucho y está descansando. Vuelve mañana y escúchala otra vez.', 429);
    }
    try {
      const audio = body.character === VOICE_DEMO_TRIO_ID
        ? await synthesizeTrioVoice(raw)
        : (await synthesizeKingVoice(body.character, raw)).audio;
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
