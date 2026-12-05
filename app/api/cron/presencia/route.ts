import { timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { getCronSecret } from '@/lib/env.server';
import { fail, json } from '@/lib/http';
import { secAlert } from '@/lib/securityAlert';
import { guardarFranja } from '@/lib/presence';

export const dynamic = 'force-dynamic';

function authorized(req: NextRequest): boolean {
  const secret = getCronSecret();
  if (!secret) return false;
  const given = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? '';
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Guarda cuántas familias hay en la web en esta franja de 5 minutos (histórico de gente conectada).
 * Llamar cada 5 minutos: `curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://tu-dominio/api/cron/presencia`
 */
export async function POST(req: NextRequest) {
  if (!authorized(req)) {
    secAlert('cron_no_autorizado');
    return fail('UNAUTHORIZED', 'No autorizado', 401);
  }
  try {
    const personas = await guardarFranja();
    return json({ ok: true, personas });
  } catch {
    return fail('ERROR', 'No se pudo guardar la franja', 500);
  }
}
