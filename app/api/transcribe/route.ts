import type { NextRequest } from 'next/server';
import { fail, guarded, json } from '@/lib/http';
import { getClientNetwork, rateLimit } from '@/lib/security';
import { transcribeSpeech, TranscribeError } from '@/lib/transcribe';
import { VOICE_DEMO_MAX_CHARS, voiceDemoTextBlocked } from '@/lib/voice-demo';
import { consumeVoiceDemoDaily } from '@/lib/voice-demo-limits';

export const dynamic = 'force-dynamic';

/** Transcripciones por IP y minuto (la misma cadencia que las generaciones de la demo). */
const PER_IP_PER_MINUTE = 5;
/** Una frase de ~20 s en los formatos del navegador pesa mucho menos que esto; corta abusos y despistes. */
const MAX_AUDIO_BYTES = 1_048_576;

/** Formatos que produce MediaRecorder según el navegador, y la extensión que espera ElevenLabs. */
const EXT_BY_TYPE: Record<string, string> = {
  'audio/webm': 'webm',
  'audio/ogg': 'ogg',
  'audio/mp4': 'm4a',
  'audio/mpeg': 'mp3',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/aac': 'aac',
  'audio/flac': 'flac',
};

/**
 * Dictado de la prueba de voz de la portada (y del embed): el visitante graba una frase con el
 * micrófono, se transcribe con ElevenLabs Scribe y el texto vuelve al campo de la demo para que
 * lo revise, lo edite si quiere y lo escuche con la voz del personaje (POST /api/voice-demo).
 * El audio NO se guarda en ningún sitio: se procesa al vuelo y se descarta; tampoco se apunta
 * la transcripción en la base de datos. Guardas: audio de hasta ~1 MB (una frase corta de
 * ~20 s), 5/min por IP, el mismo tope diario global de la demo y el mismo filtro de contenido
 * de la demo aplicado a lo transcrito.
 */
export async function POST(req: NextRequest) {
  return guarded('transcribe', { key: 'transcribe', max: PER_IP_PER_MINUTE, windowMs: 60_000 }, async () => {
    const net = await getClientNetwork();
    if (!rateLimit(`transcribe-ip:${net}`, PER_IP_PER_MINUTE, 60_000)) {
      return fail('RATE_LIMITED', 'Demasiadas peticiones. Espera un momento.', 429);
    }
    if (!process.env.ELEVENLABS_API_KEY?.trim()) {
      return fail('VOICE', 'El dictado no está disponible ahora mismo. Puedes escribir el mensaje como siempre.', 409);
    }
    const form = await req.formData().catch(() => null);
    const file = form?.get('audio');
    if (!(file instanceof Blob)) return fail('VALIDATION', 'No he recibido tu grabación. Inténtalo de nuevo.', 400);
    if (file.size === 0) return fail('VALIDATION', 'La grabación ha llegado vacía. Inténtalo de nuevo.', 400);
    if (file.size > MAX_AUDIO_BYTES) {
      return fail('VALIDATION', 'La grabación es demasiado larga. Prueba con una frase más cortita.', 413);
    }
    const baseType = ((file.type || '').split(';')[0] ?? '').trim().toLowerCase();
    const ext = EXT_BY_TYPE[baseType];
    if (!ext) return fail('VALIDATION', 'Este formato de audio no vale para dictar. Prueba con otro navegador.', 415);
    if (!consumeVoiceDemoDaily()) {
      return fail('VOICE', 'Hoy la prueba ya ha cantado mucho y está descansando. Vuelve mañana y escúchala otra vez.', 429);
    }
    try {
      const audio = new Blob([await file.arrayBuffer()], { type: baseType });
      const text = await transcribeSpeech(audio, `dictado.${ext}`);
      if (!text) return fail('VALIDATION', 'No se ha entendido bien. Acércate un poco al micrófono y repítelo, por favor.', 400);
      const corto = text.length > VOICE_DEMO_MAX_CHARS ? text.slice(0, VOICE_DEMO_MAX_CHARS).trimEnd() : text;
      if (voiceDemoTextBlocked(corto)) {
        return fail('VALIDATION', 'Uy, ese mensaje no suena muy mágico. Prueba con otro texto.', 400);
      }
      return json({ text: corto });
    } catch (err) {
      if (err instanceof TranscribeError && err.kind === 'quota') {
        return fail('VOICE', 'El dictado está descansando un rato. Inténtalo un poco más tarde.', 409);
      }
      console.error('[transcribe]', err instanceof TranscribeError ? err.message : err);
      return fail('VOICE', 'El dictado no está disponible ahora mismo. Puedes escribir el mensaje como siempre.', 409);
    }
  });
}
