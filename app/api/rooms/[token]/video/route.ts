import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { fail, guarded, json } from '@/lib/http';
import { MAX_VIDEO_BYTES, REPLY_DELAYS, type ReplyDelay } from '@/lib/royal';
import { kingReplySchema, scheduledAtSchema } from '@/lib/schemas';
import { sanitizeText } from '@/lib/sanitize';
import { addVideo, findRoomByToken, normalizeVideoType } from '@/services/rooms';

export const dynamic = 'force-dynamic';

const captionSchema = z.string().max(600).transform(sanitizeText).pipe(z.string().max(200));
const delaySchema = z.coerce.number().refine((n): n is ReplyDelay => (REPLY_DELAYS as readonly number[]).includes(n));

/** Vídeo de los padres, como el personaje. Solo desde el panel (enlace de los padres). */
export async function POST(req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return guarded('video', { key: 'video', max: 6, windowMs: 60_000, scope: token }, async () => {
    if (Number(req.headers.get('content-length') ?? '0') > MAX_VIDEO_BYTES + 64 * 1024) {
      return fail('TOO_LARGE', 'El vídeo es demasiado grande (máximo 25 MB).', 413);
    }
    const found = await findRoomByToken(token);
    if (!found) return fail('NOT_FOUND', 'Enlace no encontrado', 404);
    if (found.role !== 'parent') return fail('FORBIDDEN', 'No permitido.', 403);

    const form = await req.formData();
    const file = form.get('video');
    if (!(file instanceof Blob)) return fail('VALIDATION', 'Vídeo no válido.', 400);
    if (file.size === 0 || file.size > MAX_VIDEO_BYTES) return fail('TOO_LARGE', 'El vídeo es demasiado grande (máximo 25 MB).', 413);
    if (!normalizeVideoType(file.type)) return fail('VALIDATION', 'Formato de vídeo no compatible (usa MP4 o MOV).', 415);

    const caption = captionSchema.safeParse(form.get('caption') ?? '');
    const delay = delaySchema.safeParse(form.get('delayMinutes') ?? 0);
    const signer = kingReplySchema.shape.signer.safeParse(form.get('signer') || undefined);
    if (!signer.success) return fail('VALIDATION', 'Firma no válida.', 400);
    const rawWhen = form.get('scheduledAt');
    const when = rawWhen ? scheduledAtSchema.safeParse(String(rawWhen)) : null;
    if (!caption.success || !delay.success || (when && !when.success)) return fail('VALIDATION', 'Datos no válidos (la fecha debe estar entre 1 minuto y 90 días).', 400);

    await addVideo(found.room, Buffer.from(await file.arrayBuffer()), file.type, caption.data || null, delay.data, when?.success ? when.data : undefined, signer.data);
    return json({ ok: true, data: null }, 201);
  });
}
