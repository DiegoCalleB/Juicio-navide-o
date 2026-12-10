import { headers } from 'next/headers';
import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { checkoutEnabled, currentPrice } from '@/lib/billing';
import { fail, guarded, json } from '@/lib/http';
import { getRequestLocale } from '@/lib/i18n.server';
import { originFromHeaders } from '@/lib/site';
import { createCheckoutSession } from '@/lib/stripe';
import { findRoomByToken } from '@/services/rooms';

export const dynamic = 'force-dynamic';

const bodySchema = z.object({
  /** Token de padres del portal a desbloquear (opcional: también se puede comprar el pase sin sala). */
  roomToken: z.string().regex(/^[A-Za-z0-9_-]{43}$/).optional(),
  /** Renuncia expresa al desistimiento (contenido digital que se activa al momento). */
  waiver: z.literal(true),
  /** El pase se compra porque la familia llegó al tope de portales gratis (para medirlo). */
  extra: z.boolean().optional(),
});

/**
 * Crea la sesión de Stripe Checkout del Pase de Navidad. Solo desde el panel de los padres o la portada,
 * nunca desde la pantalla del niño. A Stripe solo se le pasa el id interno del portal, nunca un enlace secreto.
 */
export async function POST(req: NextRequest) {
  return guarded('checkout', { key: 'checkout', max: 10, windowMs: 60_000 }, async () => {
    if (!checkoutEnabled()) return fail('NOT_FOUND', 'Los pagos no están activos.', 404);
    const parsed = bodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return fail('VALIDATION', 'Marca la casilla para continuar.', 400);

    let roomId: string | undefined;
    let locale = await getRequestLocale();
    if (parsed.data.roomToken) {
      const found = await findRoomByToken(parsed.data.roomToken);
      if (!found || found.role !== 'parent') return fail('NOT_FOUND', 'Enlace no encontrado', 404);
      roomId = found.room.id;
      locale = found.room.locale;
    }
    const origin = originFromHeaders(await headers());
    const price = currentPrice();
    const session = await createCheckoutSession({
      amountCents: price.cents,
      successUrl: `${origin}/pase/listo?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: parsed.data.roomToken ? `${origin}/paje/${parsed.data.roomToken}` : `${origin}/precios`,
      locale,
      blackFriday: price.blackFriday,
      metadata: { ...(roomId ? { room_id: roomId } : {}), ...(parsed.data.extra ? { extra: '1' } : {}), waiver: 'accepted', price_cents: String(price.cents) },
    });
    if (!session.url) return fail('UNKNOWN', 'No se pudo abrir el pago.', 502);
    return json({ ok: true, data: { url: session.url } });
  });
}
