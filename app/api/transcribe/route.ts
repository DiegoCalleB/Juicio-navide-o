import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { fail, guarded, json } from '@/lib/http';
import { getClientNetwork, rateLimit } from '@/lib/security';
import { transcribeSpeech, TranscribeError } from '@/lib/transcribe';
import { VOICE_DEMO_MAX_CHARS, voiceDemoTextBlocked } from '@/lib/voice-demo';
import { consumeCartaDictadoDaily, consumePanelDictadoDaily, consumeVoiceDemoDaily } from '@/lib/voice-demo-limits';
import { findRoomByToken } from '@/services/rooms';

export const dynamic = 'force-dynamic';

/** Transcripciones por IP y minuto en la demo pública (la misma cadencia que sus generaciones). */
const DEMO_PER_IP_PER_MINUTE = 5;
/** En el panel el padre dicta mensajes seguidos: cadencia más holgada, pero con su propio cubo. */
const PANEL_PER_IP_PER_MINUTE = 10;
/** Tope por familia y hora en el panel (la llave es un hash del token, nunca el token). */
const PANEL_PER_FAMILY_PER_HOUR = 40;
/** La carta del peque: la misma cadencia por IP que el panel, con su propio cubo. */
const CARTA_PER_IP_PER_MINUTE = 10;
/** Tope por portal y hora para el dictado de la carta (llave: hash del token del peque). */
const CARTA_PER_ROOM_PER_HOUR = 40;
/** Un campo de la carta dictado de una vez no pasa de aquí (los topes por campo manda el compositor). */
const CARTA_MAX_CHARS = 300;
/**
 * Techo combinado del guardián por IP+navegador: es solo un respaldo antiabuso; los límites que
 * de verdad mandan son los de cada superficie, dentro del handler (la demo conserva sus 5/min).
 */
const GUARD_PER_MINUTE = 15;
/** Una frase de ~20 s en los formatos del navegador pesa mucho menos que esto; corta abusos y despistes. */
const MAX_AUDIO_BYTES = 1_048_576;
/** Red de seguridad del texto del panel (el compositor limita a 300; aquí no se corta en serio). */
const PANEL_MAX_CHARS = 1000;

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
 * Dictado por voz: el audio se transcribe con ElevenLabs Scribe y vuelve SOLO el texto. El audio
 * NO se guarda en ningún sitio: se procesa al vuelo y se descarta; tampoco se apunta la
 * transcripción en la base de datos. Dos superficies con guardas separadas:
 *
 * - Demo pública (portada y embed, por defecto): 5/min por IP, el tope diario global de la
 *   prueba de voz, su filtro de contenido y el corte a los 140 caracteres de la demo.
 * - Panel de padres (`surface=panel`): el padre es el autor y revisa el texto en el compositor
 *   antes de enviarlo, así que NO se aplica el filtro de la demo ni el corte de 140; la
 *   transcripción entra como si la hubiera tecleado. Sus topes son propios (10/min por IP,
 *   40/h por familia y un tope diario separado) para que la demo pública jamás deje sin
 *   dictado a las familias que ya están dentro.
 * - Carta a los Reyes (`surface=carta`): el peque dicta cada campo de su carta y lo ve
 *   escrito en el compositor antes de enviarla, así que tampoco lleva el filtro de la
 *   demo. Es la única superficie autenticada: exige el token del peque de un portal
 *   real (rol «child», el mismo guardián que el resto de rutas del portal) y tiene sus
 *   topes propios (10/min por IP, 40/h por portal y un tope diario separado).
 */
export async function POST(req: NextRequest) {
  return guarded('transcribe', { key: 'transcribe', max: GUARD_PER_MINUTE, windowMs: 60_000 }, async () => {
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

    const panel = form?.get('surface') === 'panel';
    const carta = form?.get('surface') === 'carta';
    const net = await getClientNetwork();
    if (carta) {
      if (!rateLimit(`transcribe-carta-ip:${net}`, CARTA_PER_IP_PER_MINUTE, 60_000)) {
        return fail('RATE_LIMITED', 'Demasiados dictados seguidos. Espera un momento.', 429);
      }
      const room = form?.get('room');
      if (typeof room !== 'string' || room.length === 0) return fail('NOT_FOUND', 'Enlace no encontrado', 404);
      const found = await findRoomByToken(room);
      if (!found || found.role !== 'child') return fail('NOT_FOUND', 'Enlace no encontrado', 404);
      const roomKey = createHash('sha256').update(`carta-dictado|${room}`).digest('hex').slice(0, 32);
      if (!rateLimit(`transcribe-carta-room:${roomKey}`, CARTA_PER_ROOM_PER_HOUR, 3_600_000)) {
        return fail('RATE_LIMITED', 'Habéis dictado muchísimo en la última hora. Espera un poco o escribe la carta.', 429);
      }
      if (!consumeCartaDictadoDaily()) {
        return fail('VOICE', 'El dictado está descansando hasta mañana. Puedes escribir la carta como siempre.', 429);
      }
    } else if (panel) {
      if (!rateLimit(`transcribe-panel-ip:${net}`, PANEL_PER_IP_PER_MINUTE, 60_000)) {
        return fail('RATE_LIMITED', 'Demasiados dictados seguidos. Espera un momento.', 429);
      }
      const room = form?.get('room');
      if (typeof room === 'string' && room.length > 0) {
        const familyKey = createHash('sha256').update(`panel-dictado|${room}`).digest('hex').slice(0, 32);
        if (!rateLimit(`transcribe-panel-room:${familyKey}`, PANEL_PER_FAMILY_PER_HOUR, 3_600_000)) {
          return fail('RATE_LIMITED', 'Habéis dictado muchísimo en la última hora. Espera un poco o escribe el mensaje.', 429);
        }
      }
      if (!consumePanelDictadoDaily()) {
        return fail('VOICE', 'El dictado está descansando hasta mañana. Puedes escribir el mensaje como siempre.', 429);
      }
    } else {
      if (!rateLimit(`transcribe-ip:${net}`, DEMO_PER_IP_PER_MINUTE, 60_000)) {
        return fail('RATE_LIMITED', 'Demasiadas peticiones. Espera un momento.', 429);
      }
      if (!consumeVoiceDemoDaily()) {
        return fail('VOICE', 'Hoy la prueba ya ha cantado mucho y está descansando. Vuelve mañana y escúchala otra vez.', 429);
      }
    }

    try {
      const audio = new Blob([await file.arrayBuffer()], { type: baseType });
      const text = await transcribeSpeech(audio, `dictado.${ext}`);
      if (!text) return fail('VALIDATION', 'No se ha entendido bien. Acércate un poco al micrófono y repítelo, por favor.', 400);
      if (panel) {
        const corto = text.length > PANEL_MAX_CHARS ? text.slice(0, PANEL_MAX_CHARS).trimEnd() : text;
        return json({ text: corto });
      }
      if (carta) {
        const corto = text.length > CARTA_MAX_CHARS ? text.slice(0, CARTA_MAX_CHARS).trimEnd() : text;
        return json({ text: corto });
      }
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
