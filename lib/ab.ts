import 'server-only';
import { createHash } from 'node:crypto';
import { headers } from 'next/headers';
import { clientIp } from '@/lib/clientIp';
import { getServerEnv } from '@/lib/env.server';

export type DonarVariante = 'a' | 'b';

/**
 * Experimento del titular del donativo, sin cookies y sin guardar nada: la versión sale de un hash de la visita
 * (el hash no se guarda ni se une a ningún dato). `?donar=a|b` fuerza una versión para verla; `DONAR_AB=0` deja siempre la A.
 */
export async function donarVariante(forzada?: string | null): Promise<DonarVariante> {
  if (forzada === 'a' || forzada === 'b') return forzada;
  if (process.env.DONAR_AB === '0') return 'a';
  try {
    const h = await headers();
    const d = createHash('sha256').update(`${getServerEnv().FINGERPRINT_SALT}|donar|${clientIp(h)}|${h.get('user-agent') ?? ''}`).digest();
    return (d[0] ?? 0) % 2 === 0 ? 'a' : 'b';
  } catch {
    return 'a';
  }
}
