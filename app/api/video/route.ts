import type { NextRequest } from 'next/server';
import { json } from '@/lib/http';
import { track } from '@/lib/metrics';

export const dynamic = 'force-dynamic';

/** Cuenta una pulsación del vídeo de la portada («ver» o «comentar en Instagram»). Solo un contador propio, sin datos. */
export async function POST(req: NextRequest) {
  const b = (await req.json().catch(() => null)) as { ev?: unknown } | null;
  await track(b?.ev === 'ig' ? 'video_ig_clic' : b?.ev === 'seguir' ? 'video_seguir_clic' : b?.ev === 'wa' ? 'compartir_wa_clic' : 'video_ver');
  return json({ ok: true });
}
