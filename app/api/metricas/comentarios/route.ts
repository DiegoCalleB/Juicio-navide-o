import { cookies } from 'next/headers';
import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { fail, json } from '@/lib/http';
import { cookieValid, METRICS_COOKIE, metricsToken } from '@/lib/metricsAuth';
import { getRoomStore } from '@/services/room-store';

export const dynamic = 'force-dynamic';

const body = z.object({ id: z.string().uuid(), status: z.enum(['nuevo', 'leido', 'resuelto']) });

/** Cambia el estado de un comentario (solo con la sesión del panel de métricas). */
export async function PATCH(req: NextRequest) {
  if (!metricsToken() || !cookieValid((await cookies()).get(METRICS_COOKIE)?.value)) return fail('NOT_FOUND', 'No encontrado.', 404);
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail('VALIDATION', 'Datos no válidos.', 400);
  const ok = await getRoomStore().setFeedbackStatus(parsed.data.id, parsed.data.status);
  return ok ? json({ ok: true }) : fail('NOT_FOUND', 'No encontrado.', 404);
}
