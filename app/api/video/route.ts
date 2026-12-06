import type { NextRequest } from 'next/server';
import { guarded, json } from '@/lib/http';
import { track } from '@/lib/metrics';

export const dynamic = 'force-dynamic';

/** Cuenta una pulsación del vídeo de la portada («ver» o «comentar en Instagram»). Solo un contador propio, sin datos. */
export async function POST(req: NextRequest) {
  return guarded('video-evento', { key: 'video-evento', max: 30, windowMs: 60_000 }, async () => {
    const b = (await req.json().catch(() => null)) as { ev?: unknown } | null;
    await track(b?.ev === 'ig' ? 'video_ig_clic' : b?.ev === 'seguir' ? 'video_seguir_clic' : b?.ev === 'wa' ? 'compartir_wa_clic' : 'video_ver');
    return json({ ok: true });
  });
}
