import { headers } from 'next/headers';
import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { CONSENT_VERSION, unsubscribeUrl } from '@/lib/contacts';
import { fail, guarded, json } from '@/lib/http';
import { mailEnabled, sendMail } from '@/lib/mail';
import { savedLinkMail, type EnlaceGuardado } from '@/lib/mailTemplates';
import { deriveChildToken, deriveParentToken, hashToken } from '@/lib/tokens';
import { rateLimit } from '@/lib/security';
import { track } from '@/lib/metrics';
import { originFromHeaders } from '@/lib/site';
import { isUnlocked, resolveByToken } from '@/services/pin';
import { getRoomStore } from '@/services/room-store';

export const dynamic = 'force-dynamic';

const bodySchema = z.object({
  token: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  email: z.string().trim().toLowerCase().max(120).email(),
  /** Consentimiento SEPARADO y expreso para novedades: la casilla nunca viene marcada. */
  marketing: z.boolean().optional(),
});

/** ¿Está activo el envío de correo? (la web oculta el formulario si no). */
export async function GET() {
  return json({ ok: true, data: { enabled: mailEnabled() } });
}

/**
 * Manda por correo los enlaces que el token presentado puede abrir (el panel y la pantalla del peque;
 * desde el enlace de familia, también el de familia y los de cada portal) y, solo si la persona
 * lo acepta expresamente, la apunta para novedades. Nunca se confirma si el correo ya estaba guardado.
 */
export async function POST(req: NextRequest) {
  return guarded('correo', { key: 'correo', max: 6, windowMs: 60_000 }, async () => {
    if (!mailEnabled()) return fail('DISABLED', 'El envío por correo aún no está disponible.', 503);
    const parsed = bodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return fail('VALIDATION', 'Escribe un correo válido.', 400);
    const { token, email, marketing } = parsed.data;

    const found = await resolveByToken(token);
    if (!found) return fail('NOT_FOUND', 'Enlace no encontrado', 404);
    // Con PIN, el panel tiene que estar abierto.
    // (El enlace existe: se dice qué falta en vez de un «no encontrado» que confunde.)
    if (found.rec.parentPin && !(await isUnlocked(found.scope))) {
      return fail('LOCKED', 'Tu panel está protegido con PIN. Ábrelo desde «Mi familia» con tu PIN y vuelve a pedir el correo.', 403);
    }

    // Frena el uso para molestar a un tercero: pocas veces al día por familia y por correo.
    if (!rateLimit(`correo:s:${found.scope}`, 3, 86_400_000) || !rateLimit(`correo:e:${email}`, 3, 86_400_000)) {
      return fail('RATE_LIMITED', 'Ya te lo hemos enviado. Revisa tu correo (y la carpeta de spam).', 429);
    }

    const origin = originFromHeaders(await headers());
    // Al correo van TODOS los enlaces que este token puede abrir (1-ene-2027: antes iba solo
    // el enlace en la mano, y la pantalla del peque — la que se le enseña — quedaba fuera).
    // Desde el panel: su panel y la pantalla de su peque (el token del peque se deriva del
    // de padres aquí mismo, en el servidor). Desde el enlace de familia: el de familia y,
    // derivando con el seed de cada portal, el panel y la pantalla de cada uno.
    const links: EnlaceGuardado[] = [];
    if (found.viaParent) {
      links.push({ label: 'Tu panel de padres', url: `${origin}/paje/${token}` });
      links.push({ label: 'La pantalla de tu peque', url: `${origin}/r/${deriveChildToken(token, found.rec.childLinkVersion)}` });
    } else {
      links.push({ label: 'Tu enlace de familia (todos tus portales)', url: `${origin}/familia/${token}` });
      const fam = await getRoomStore().listRoomsByFamilyHash(hashToken(token));
      fam.forEach((rec, i) => {
        if (!rec.familySeed) return;
        const parent = deriveParentToken(token, rec.familySeed);
        links.push({ label: `Panel de padres · portal ${i + 1}`, url: `${origin}/paje/${parent}` });
        links.push({ label: `Pantalla del peque · portal ${i + 1}`, url: `${origin}/r/${deriveChildToken(parent, rec.childLinkVersion)}` });
      });
    }
    await getRoomStore().upsertContact({ scope: found.scope, email, marketing: marketing === true, consentVersion: CONSENT_VERSION });
    const unsub = marketing === true ? unsubscribeUrl(origin, email) : undefined;
    const ok = await sendMail({ to: email, ...savedLinkMail(links, unsub), unsubscribeUrl: unsub });
    if (!ok) return fail('UNKNOWN', 'No hemos podido enviarlo. Inténtalo de nuevo en un rato.', 502);
    await track('correo_enviado', { src: 'web' });
    if (marketing === true) await track('correo_novedades', { src: 'web' });
    return json({ ok: true, data: null });
  });
}
