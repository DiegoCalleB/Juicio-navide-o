import { outbox } from '@/lib/mail';
import { fakeVoiceLog } from '@/lib/voice';
import { isMemoryStore } from '@/services/room-store';

export const dynamic = 'force-dynamic';

/** Buzón, correos, comentarios y llamadas de voz simulada (VOICE_FAKE) de PRUEBA. Solo con almacén en memoria y MAIL_FAKE=1; si no, 404. */
export async function GET() {
  if (!isMemoryStore() || process.env.MAIL_FAKE !== '1') return new Response('Not found', { status: 404 });
  const { getRoomStore } = await import('@/services/room-store');
  const store = getRoomStore();
  return Response.json({ outbox: outbox(), contacts: await store.listContacts(), feedback: await store.listFeedback(100), voiceCalls: fakeVoiceLog() });
}
