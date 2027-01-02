import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { isDemoSession, sliceVisible } from '@/lib/demo';
import { consumeDemoReplyDaily } from '@/lib/demo-limits';
import { addDemoKingReply, getDemoRoom, maybeTrimDemoRoom, type DemoAccess } from '@/lib/demo-room';
import { CHILD_AUDIO_ENABLED, KING_VOICE_ENABLED } from '@/lib/features';
import { fail, guarded, json } from '@/lib/http';
import { MAX_PHOTO_BYTES, MAX_VOICE_BYTES, MAX_VOICE_SECONDS } from '@/lib/royal';
import { childTextSchema, kingReplySchema } from '@/lib/schemas';
import { getClientFingerprint, getClientNetwork, rateLimit } from '@/lib/security';
import { prepareSpeechText } from '@/lib/voice';
import { voiceDemoTextBlocked } from '@/lib/voice-demo';
import { markOpened, presenceEvent, subscribe, type RoomEvent } from '@/services/realtime';
import {
  addChildText,
  addChildVoice,
  addPhoto,
  getMessagesVersion,
  greetingAudioUrl,
  listMessages,
  normalizeAudioType,
  normalizeImageType,
  roomAccess,
  signalTyping,
  type Role,
} from '@/services/rooms';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * API de la demo pública de doble vista (ver lib/demo.ts). Espejo reducido y
 * endurecido de la API de portales (/api/rooms/[token]/…): las rutas NO llevan
 * token — la sesión fija de la URL resuelve en el servidor el único portal demo
 * (lib/demo-room.ts) — y cada escritura pasa las guardas de la demo:
 *  - respuesta del personaje: 3/min por IP, 6/min por navegador, filtro de
 *    contenido de la prueba de voz, máximo 300 caracteres (el esquema de siempre)
 *    y tope diario de respuestas con voz (cada una genera un audio de pago);
 *  - mensajes del peque: los mismos límites y validaciones que en un portal real.
 * Lo que no exista aquí (borrar, editar, pase, PIN, enlace del niño…) no existe
 * para la demo: no hay ninguna puerta a los portales de las familias.
 */

type Ctx = { params: Promise<{ session: string; path: string[] }> };

const roleOf = (lado: string | undefined): Role | null => (lado === 'padres' ? 'parent' : lado === 'peque' ? 'child' : null);

async function resolve(session: string): Promise<DemoAccess | null> {
  if (!isDemoSession(session)) return null;
  return getDemoRoom(session);
}

const notFound = () => fail('NOT_FOUND', 'Enlace no encontrado', 404);

// ── Lectura de mensajes (sondeo condicional, como en los portales) ──────────

async function messages(req: NextRequest, demo: DemoAccess, role: Role, session: string) {
  return guarded('demo-messages', { key: 'demo-poll', max: 120, windowMs: 60_000, scope: `${session}:${role}` }, async () => {
    const room = demo.room;
    const access = roomAccess(room);
    const version = await getMessagesVersion(room, role);
    if (req.nextUrl.searchParams.get('v') === version) {
      return json({ ok: true, data: { version, unchanged: true, access } });
    }
    const all = await listMessages(room, role);
    const roomCreatedAt = role === 'parent' ? room.createdAt ?? null : null;
    // La demo enseña una ventana: los últimos mensajes. La sala además se recorta
    // sola al escribir (lib/demo-room.ts), así que el historial no crece sin fin.
    return json({ ok: true, data: { version, messages: sliceVisible(all), access, roomCreatedAt } });
  });
}

// ── Tiempo real (SSE): los mismos avisos que en un portal, sin token ────────

const HEARTBEAT_MS = 20_000;

async function events(req: NextRequest, demo: DemoAccess, role: Role, session: string) {
  const fp = await getClientFingerprint();
  if (!rateLimit(`all:${fp}`, 600, 60_000) || !rateLimit(`sse-demo:${session}:${role}`, 40, 60_000)) {
    return fail('RATE_LIMITED', 'Demasiadas conexiones.', 429);
  }
  const room = demo.room;
  const encoder = new TextEncoder();
  let cleanup: (() => void) | undefined;

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      let closed = false;
      const send = (chunk: string) => {
        if (closed) return;
        try {
          controller.enqueue(encoder.encode(chunk));
        } catch {
          close();
        }
      };
      const onEvent = (e: RoomEvent) => send(`event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`);

      const unsubscribe = subscribe(room.id, role, onEvent);
      if (!unsubscribe) {
        send('event: busy\ndata: {}\n\n');
        controller.close();
        return;
      }
      const heartbeat = setInterval(() => send(': ping\n\n'), HEARTBEAT_MS);

      function close() {
        if (closed) return;
        closed = true;
        clearInterval(heartbeat);
        unsubscribe?.();
        try {
          controller.close();
        } catch {
          /* ya cerrado */
        }
      }
      cleanup = close;
      req.signal.addEventListener('abort', close);
      send('retry: 3000\n\nevent: ready\ndata: {}\n\n');
      if (role === 'parent') onEvent(presenceEvent(room.id));
    },
    cancel() {
      cleanup?.();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}

// ── Saludo con el nombre (solo la vista del peque; se genera una vez) ───────

async function greeting(demo: DemoAccess, session: string) {
  return guarded('demo-greeting', { key: 'demo-greeting', max: 6, windowMs: 60_000, scope: session }, async () => {
    const room = demo.room;
    const speak = KING_VOICE_ENABLED;
    const url = speak ? await greetingAudioUrl(room) : null;
    return json({ ok: true, data: { speak, url, character: room.character, clip: room.character } });
  });
}

// ── Escrituras ───────────────────────────────────────────────────────────────

async function reply(req: NextRequest, demo: DemoAccess, session: string) {
  return guarded('demo-reply', { key: 'demo-reply', max: 6, windowMs: 60_000, scope: session }, async () => {
    const net = await getClientNetwork();
    if (!rateLimit(`demo-reply-ip:${net}`, 3, 60_000)) {
      return fail('RATE_LIMITED', 'Demasiadas peticiones. Espera un momento.', 429);
    }
    const body = (await req.json().catch(() => null)) as { text?: unknown; mode?: unknown } | null;
    // La demo no programa ni sorprende: siempre entrega inmediata, con voz salvo que se pida texto.
    const parsed = kingReplySchema.safeParse({ text: body?.text, mode: body?.mode === 'text' ? 'text' : 'voice', delayMinutes: 0 });
    if (!parsed.success) {
      return fail('VALIDATION', parsed.error.flatten().fieldErrors.text?.[0] ?? 'Mensaje no válido.', 400);
    }
    const text = parsed.data.text;
    if (!prepareSpeechText(text)) return fail('VALIDATION', 'Escribe algo que se pueda decir en voz alta.', 400);
    if (voiceDemoTextBlocked(text)) {
      return fail('VALIDATION', 'Uy, ese mensaje no suena muy mágico. Prueba con otro texto.', 400);
    }
    if (parsed.data.mode === 'voice' && !consumeDemoReplyDaily()) {
      return fail('VOICE', 'La demo ya ha hablado mucho por hoy y la voz está descansando. Vuelve mañana.', 429);
    }
    // En la demo, la respuesta con voz se reparte por frases entre los tres Reyes
    // (addDemoKingReply repliega solo al camino de siempre si algo falla).
    const outcome = await addDemoKingReply(demo.room, text, parsed.data.mode);
    void maybeTrimDemoRoom(demo.room);
    return json({ ok: true, data: outcome }, 201);
  });
}

async function childMessage(req: NextRequest, demo: DemoAccess, session: string) {
  return guarded('demo-message', { key: 'demo-message', max: 20, windowMs: 60_000, scope: session }, async () => {
    const body = await req.json().catch(() => null);
    // Defensa en profundidad: la sala demo es compartida por todos los que
    // abren la portada o el portfolio, así que la carta a los Reyes (marca
    // «letter») no existe aquí aunque alguien la fuerce a mano.
    if ((body as { letter?: unknown } | null)?.letter === true) {
      return fail('VALIDATION', 'Mensaje no válido.', 400);
    }
    const parsed = childTextSchema.safeParse(body);
    if (!parsed.success) {
      return fail('VALIDATION', parsed.error.flatten().fieldErrors.text?.[0] ?? 'Mensaje no válido.', 400);
    }
    await addChildText(demo.room, parsed.data.text);
    void maybeTrimDemoRoom(demo.room);
    return json({ ok: true, data: null }, 201);
  });
}

const durationSchema = z.coerce.number().min(0.8).max(MAX_VOICE_SECONDS + 2);

async function childVoice(req: NextRequest, demo: DemoAccess, session: string) {
  return guarded('demo-voice', { key: 'demo-voice', max: 12, windowMs: 60_000, scope: session }, async () => {
    if (!CHILD_AUDIO_ENABLED) return fail('DISABLED', 'Los audios aún no están disponibles.', 403);
    const length = Number(req.headers.get('content-length') ?? '0');
    if (length > MAX_VOICE_BYTES + 64 * 1024) return fail('TOO_LARGE', 'La nota de voz es demasiado larga.', 413);
    const form = await req.formData();
    const file = form.get('audio');
    const duration = durationSchema.safeParse(form.get('duration'));
    if (!(file instanceof Blob) || !duration.success) return fail('VALIDATION', 'Nota de voz no válida.', 400);
    if (file.size === 0 || file.size > MAX_VOICE_BYTES) return fail('TOO_LARGE', 'La nota de voz es demasiado larga.', 413);
    if (!normalizeAudioType(file.type)) return fail('VALIDATION', 'Formato de audio no compatible.', 415);
    await addChildVoice(demo.room, Buffer.from(await file.arrayBuffer()), file.type, Math.round(duration.data * 10) / 10);
    void maybeTrimDemoRoom(demo.room);
    return json({ ok: true, data: null }, 201);
  });
}

async function childPhoto(req: NextRequest, demo: DemoAccess, session: string) {
  return guarded('demo-photo', { key: 'demo-photo', max: 12, windowMs: 60_000, scope: session }, async () => {
    if (Number(req.headers.get('content-length') ?? '0') > MAX_PHOTO_BYTES + 64 * 1024) {
      return fail('TOO_LARGE', 'La foto es demasiado grande.', 413);
    }
    const form = await req.formData();
    const file = form.get('image');
    if (!(file instanceof Blob)) return fail('VALIDATION', 'Foto no válida.', 400);
    if (file.size === 0 || file.size > MAX_PHOTO_BYTES) return fail('TOO_LARGE', 'La foto es demasiado grande.', 413);
    if (!normalizeImageType(file.type)) return fail('VALIDATION', 'Formato de imagen no compatible.', 415);
    await addPhoto(demo.room, 'child', Buffer.from(await file.arrayBuffer()), file.type, null, 0);
    void maybeTrimDemoRoom(demo.room);
    return json({ ok: true, data: null }, 201);
  });
}

async function typing(demo: DemoAccess, role: Role, session: string) {
  return guarded('demo-typing', { key: 'demo-typing', max: 60, windowMs: 60_000, scope: `${session}:${role}` }, async () => {
    signalTyping(demo.room, role);
    return json({ ok: true, data: null });
  });
}

async function opened(demo: DemoAccess, session: string) {
  return guarded('demo-opened', { key: 'demo-opened', max: 10, windowMs: 60_000, scope: session }, async () => {
    markOpened(demo.room.id);
    return json({ ok: true, data: null });
  });
}

// ── Despacho ─────────────────────────────────────────────────────────────────

export async function GET(req: NextRequest, { params }: Ctx) {
  const { session, path } = await params;
  const demo = await resolve(session);
  if (!demo) return notFound();
  const role = roleOf(path[0]);
  const action = path[1];
  if (!role || path.length !== 2) return notFound();
  if (action === 'messages') return messages(req, demo, role, session);
  if (action === 'events') return events(req, demo, role, session);
  if (action === 'greeting' && role === 'child') return greeting(demo, session);
  return notFound();
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const { session, path } = await params;
  const demo = await resolve(session);
  if (!demo) return notFound();
  const role = roleOf(path[0]);
  const action = path[1];
  if (!role || path.length !== 2) return notFound();
  if (action === 'reply' && role === 'parent') return reply(req, demo, session);
  if (action === 'typing') return typing(demo, role, session);
  if (role === 'child') {
    if (action === 'message') return childMessage(req, demo, session);
    if (action === 'voice') return childVoice(req, demo, session);
    if (action === 'photo') return childPhoto(req, demo, session);
    if (action === 'opened') return opened(demo, session);
  }
  return notFound();
}
