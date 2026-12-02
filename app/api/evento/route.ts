import type { NextRequest } from 'next/server';
import { guarded, json } from '@/lib/http';
import { track, type MetricEvent } from '@/lib/metrics';

export const dynamic = 'force-dynamic';

/** Solo estos eventos pueden venir del navegador (contadores propios, sin datos). */
const ALLOWED: Record<string, MetricEvent> = { correo_ver: 'correo_ver', comentarios_abrir: 'comentarios_abrir' };

export async function POST(req: NextRequest) {
  return guarded('evento', { key: 'evento', max: 30, windowMs: 60_000 }, async () => {
    const b = (await req.json().catch(() => null)) as { ev?: unknown } | null;
    const ev = typeof b?.ev === 'string' ? ALLOWED[b.ev] : undefined;
    if (ev) await track(ev, { src: 'web' });
    return json({ ok: true });
  });
}
