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
  /** Idioma de la página desde la que se apoya (para el pago, el aviso de vuelta y la página de gracias). */
  lang: z.enum(['es', 'en', 'it', 'fr']).optional(),
  roomToken: z.string().regex(/^[A-Za-z0-9_-]{43}$/).optional(),
});

/** Crea el pago de Stripe de un donativo voluntario. Solo desde la zona de los padres; nunca desde el chat del peque. */
export async function POST(req: NextRequest) {
  return guarded('donar', { key: 'donar', max: 10, windowMs: 60_000 }, async () => {
    if (!donationsEnabled()) return fail('NOT_FOUND', 'El apoyo voluntario no está activo.', 404);
    const parsed = bodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return fail('VALIDATION', 'Elige un importe entre 1 y 200 €.', 400);

    let locale = await getRequestLocale();
    let cancel = '/';
    if (parsed.data.roomToken) {
      const found = await findRoomByToken(parsed.data.roomToken);
      if (!found || found.role !== 'parent') return fail('NOT_FOUND', 'Enlace no encontrado', 404);
      locale = found.room.locale;
      cancel = `/paje/${parsed.data.roomToken}`;
    } else if (parsed.data.lang && parsed.data.lang !== 'es') {
      locale = parsed.data.lang;
      cancel = `/${parsed.data.lang}`;
    }
    const origin = originFromHeaders(await headers());
    const session = await createDonationSession({
      amountCents: parsed.data.amountCents,
      successUrl: `${origin}/donar/gracias?session_id={CHECKOUT_SESSION_ID}${locale === 'en' || locale === 'it' || locale === 'fr' ? `&l=${locale}` : ''}`,
      cancelUrl: `${origin}${cancel}`,
      locale,
    });
    if (!session.url) return fail('UNKNOWN', 'No se pudo abrir el pago.', 502);
    await track('donar_clic', { src: 'web' });
    if (parsed.data.variant) await track(parsed.data.variant === 'b' ? 'donar_clic_b' : 'donar_clic_a', { src: 'web' });
    return json({ ok: true, data: { url: session.url } });
  });
}
