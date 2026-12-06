import type { NextRequest } from 'next/server';
import { fail, guarded, json } from '@/lib/http';
import { findRoomByToken, getMessagesVersion, listMessages, roomAccess } from '@/services/rooms';

export const dynamic = 'force-dynamic';

/**
 * Mensajes del portal. Sondeo condicional: si el cliente manda la `v` que recibió y
 * nada ha cambiado, responde barato ("unchanged") sin listar ni firmar archivos.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return guarded('messages', { key: 'poll', max: 120, windowMs: 60_000, scope: token }, async () => {
    const found = await findRoomByToken(token);
    if (!found) return fail('NOT_FOUND', 'Enlace no encontrado', 404);

    // El acceso va siempre: la prueba termina por tiempo, sin que cambie ningún mensaje.
    const access = roomAccess(found.room);
    const version = await getMessagesVersion(found.room, found.role);
    if (req.nextUrl.searchParams.get('v') === version) return json({ ok: true, data: { version, unchanged: true, access } });

    const messages = await listMessages(found.room, found.role);
    const roomCreatedAt = found.role === 'parent' ? found.room.createdAt ?? null : null;
    return json({ ok: true, data: { version, messages, access, roomCreatedAt } });
  });
}
