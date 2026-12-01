import type { NextRequest } from 'next/server';
import { fail, guarded, json } from '@/lib/http';
import { MAX_PHOTO_BYTES } from '@/lib/royal';
import { avatarSignedUrl, clearAvatar, findRoomByToken, normalizeImageType, setAvatar } from '@/services/rooms';

export const dynamic = 'force-dynamic';

/** Foto de perfil del personaje: la ven el peque y los padres. Redirige a una URL firmada de corta vida. */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const found = await findRoomByToken(token);
  if (!found) return new Response('Not found', { status: 404 });
  const url = await avatarSignedUrl(found.room);
  if (!url) return new Response('Not found', { status: 404 });
  return new Response(null, { status: 302, headers: { Location: url, 'Cache-Control': 'private, max-age=1800' } });
}

/** Los padres ponen o cambian la foto de perfil (ya recortada y comprimida en el cliente). */
export async function POST(req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return guarded('avatar', { key: 'avatar', max: 8, windowMs: 60_000, scope: token }, async () => {
    if (Number(req.headers.get('content-length') ?? '0') > MAX_PHOTO_BYTES + 64 * 1024) return fail('TOO_LARGE', 'La foto es demasiado grande.', 413);
    const found = await findRoomByToken(token);
    if (!found || found.role !== 'parent') return fail('NOT_FOUND', 'Enlace no encontrado', 404);
    const file = (await req.formData()).get('image');
    if (!(file instanceof Blob)) return fail('VALIDATION', 'Foto no válida.', 400);
    if (file.size === 0 || file.size > MAX_PHOTO_BYTES) return fail('TOO_LARGE', 'La foto es demasiado grande.', 413);
    if (!normalizeImageType(file.type)) return fail('VALIDATION', 'Formato de imagen no compatible.', 415);
    await setAvatar(found.room, Buffer.from(await file.arrayBuffer()), file.type);
    return json({ ok: true, data: null }, 201);
  });
}

/** Los padres quitan la foto de perfil. */
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return guarded('avatar', { key: 'avatar', max: 8, windowMs: 60_000, scope: token }, async () => {
    const found = await findRoomByToken(token);
    if (!found || found.role !== 'parent') return fail('NOT_FOUND', 'Enlace no encontrado', 404);
    await clearAvatar(found.room);
    return json({ ok: true, data: null });
  });
}
