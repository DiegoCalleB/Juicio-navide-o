import type { NextRequest } from 'next/server';
import { fail, guarded, json } from '@/lib/http';
import { childLetterSchema, childTextSchema } from '@/lib/schemas';
import { addChildText, findRoomByToken } from '@/services/rooms';

export const dynamic = 'force-dynamic';

/** Mensaje escrito del niño. Solo con el token del niño. */
export async function POST(req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return guarded('message', { key: 'message', max: 20, windowMs: 60_000, scope: token }, async () => {
    const found = await findRoomByToken(token);
    if (!found || found.role !== 'child') return fail('NOT_FOUND', 'Enlace no encontrado', 404);

    const body = await req.json().catch(() => null);
    // La carta a los Reyes lleva su marca y su propio esquema (tope 600, el
    // de la base de datos; el texto normal del chat sigue cortando a 300).
    if ((body as { letter?: unknown } | null)?.letter === true) {
      const parsed = childLetterSchema.safeParse(body);
      if (!parsed.success) {
        return fail('VALIDATION', parsed.error.flatten().fieldErrors.text?.[0] ?? 'Carta no válida.', 400);
      }
      await addChildText(found.room, parsed.data.text, { letter: true });
      return json({ ok: true, data: null }, 201);
    }
    const parsed = childTextSchema.safeParse(body);
    if (!parsed.success) {
      return fail('VALIDATION', parsed.error.flatten().fieldErrors.text?.[0] ?? 'Mensaje no válido.', 400);
    }
    await addChildText(found.room, parsed.data.text);
    return json({ ok: true, data: null }, 201);
  });
}
