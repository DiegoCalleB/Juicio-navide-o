import type { NextRequest } from 'next/server';
import { FEEDBACK_LABELS, feedbackSchema } from '@/lib/feedback';
import { fail, guarded, json } from '@/lib/http';
import { mailEnabled, sendMail } from '@/lib/mail';
import { feedbackMail } from '@/lib/mailTemplates';
import { track } from '@/lib/metrics';
import { originFromHeaders } from '@/lib/site';
import { resolveByToken } from '@/services/pin';
import { getRoomStore } from '@/services/room-store';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

const CONTACT = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '').trim();

/**
 * Comentarios, problemas e ideas de los padres. Se guardan siempre; si el correo está activo, además se avisa al dueño
 * (con «Responder» directo a la familia si dejó su correo). No se guarda el nombre del niño ni nada que lo identifique.
 */
export async function POST(req: NextRequest) {
  return guarded('comentarios', { key: 'comentarios', max: 5, windowMs: 3_600_000 }, async () => {
    const parsed = feedbackSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return fail('VALIDATION', parsed.error.issues[0]?.message ?? 'Revisa lo que has escrito.', 400);
    const f = parsed.data;

    // Campo trampa: un bot lo rellena. Se responde «bien» sin guardar nada.
    if (f.website) return json({ ok: true, data: null });

    let scope: string | null = null;
    if (f.token) {
      const found = await resolveByToken(f.token).catch(() => null);
      scope = found?.scope ?? null;
    }
    // La ruta puede llevar el token secreto del panel (/paje/<token>): se tapa antes de guardar nada.
    const path = f.path && f.path.startsWith('/') ? f.path.split('?')[0]!.replace(/[A-Za-z0-9_-]{24,}/g, '…').slice(0, 120) : null;

    await getRoomStore().insertFeedback({ kind: f.kind, message: f.message, email: f.email ?? null, path, scope });
    await track('comentarios_enviado', { src: 'web' });

    if (mailEnabled() && /^\S+@\S+\.\S+$/.test(CONTACT)) {
      const origin = originFromHeaders(await headers());
      const m = feedbackMail({ kind: f.kind, kindLabel: FEEDBACK_LABELS[f.kind].label, message: f.message, email: f.email, path, adminUrl: `${origin}/metricas/comentarios` });
      // Un fallo al avisar no debe perder el comentario: ya está guardado.
      await sendMail({ to: CONTACT, ...m, ...(f.email ? { replyTo: f.email } : {}) }).catch(() => false);
    }
    return json({ ok: true, data: null });
  });
}
