import { headers } from 'next/headers';
import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { donationsEnabled } from '@/lib/billing';
import { DONATION_MAX_CENTS, DONATION_MIN_CENTS } from '@/lib/donations';
import { fail, guarded, json } from '@/lib/http';
import { getRequestLocale } from '@/lib/i18n.server';
import { track } from '@/lib/metrics';
import { originFromHeaders } from '@/lib/site';
import { createDonationSession } from '@/lib/stripe';
import { findRoomByToken } from '@/services/rooms';

export const dynamic = 'force-dynamic';

const bodySchema = z.object({
  amountCents: z.number().int().min(DONATION_MIN_CENTS).max(DONATION_MAX_CENTS),
  /** Para volver al panel si se cancela (opcional). */
  variant: z.enum(['a', 'b']).optional(),
  roomToken: z.string().regex(/^[A-Za-z0-9_-]{43}$/).optional(),
});

/** Crea el pago de Stripe de un donativo voluntario. Solo desde la zona de los padres; nunca desde el chat del peque.
 * Con roomToken (panel de la familia) la sesión lleva la sala enlazada: si el importe alcanza el precio del Pase, este se activa. */
export async function POST(req: NextRequest) {
  return guarded('donar', { key: 'donar', max: 10, windowMs: 60_000 }, async () => {
    if (!donationsEnabled()) return fail('NOT_FOUND', 'El apoyo voluntario no está activo.', 404);
    const parsed = bodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return fail('VALIDATION', 'Elige un importe entre 1 y 200 €.', 400);

    let locale = await getRequestLocale();
    let cancel = '/';
    let roomId: string | undefined;
    if (parsed.data.roomToken) {
      const found = await findRoomByToken(parsed.data.roomToken);
      if (!found || found.role !== 'parent') return fail('NOT_FOUND', 'Enlace no encontrado', 404);
      locale = found.room.locale;
      cancel = `/paje/${parsed.data.roomToken}`;
      // Solo el id interno de la sala, nunca el enlace secreto: con él, si el apoyo alcanza el precio
      // del Pase, la confirmación del pago se lo activa a esta familia. Sin roomToken (portada, /precios)
      // el apoyo es anónimo y no activa nada.
      roomId = found.room.id;
    } else if (locale === 'en') cancel = '/en';
    const origin = originFromHeaders(await headers());
    const session = await createDonationSession({
      amountCents: parsed.data.amountCents,
      successUrl: `${origin}/donar/gracias?session_id={CHECKOUT_SESSION_ID}${locale === 'en' ? '&l=en' : ''}`,
      cancelUrl: `${origin}${cancel}`,
      locale,
      ...(roomId ? { metadata: { room_id: roomId } } : {}),
    });
    if (!session.url) return fail('UNKNOWN', 'No se pudo abrir el pago.', 502);
    await track('donar_clic', { src: 'web' });
    if (parsed.data.variant) await track(parsed.data.variant === 'b' ? 'donar_clic_b' : 'donar_clic_a', { src: 'web' });
    return json({ ok: true, data: { url: session.url } });
  });
}
