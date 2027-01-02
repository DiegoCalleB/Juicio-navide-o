import type { NextRequest } from 'next/server';
import { json } from '@/lib/http';
import { track } from '@/lib/metrics';

export const dynamic = 'force-dynamic';

/** Cuenta una pulsación social: «seguir» (el icono de Instagram del pie) o «wa» (compartir por WhatsApp en la portada). Solo un contador propio, sin datos. */
export async function POST(req: NextRequest) {
  const b = (await req.json().catch(() => null)) as { ev?: unknown } | null;
  if (b?.ev === 'seguir') await track('video_seguir_clic');
  else if (b?.ev === 'wa') await track('compartir_wa_clic');
  return json({ ok: true });
}
