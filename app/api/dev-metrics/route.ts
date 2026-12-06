import { readMetrics } from '@/lib/metrics';
import { isMemoryStore } from '@/services/room-store';

export const dynamic = 'force-dynamic';

/** Contadores de PRUEBA (suma por evento). Solo con almacén en memoria y MAIL_FAKE=1; si no, 404. */
export async function GET() {
  if (!isMemoryStore() || process.env.MAIL_FAKE !== '1') return new Response('Not found', { status: 404 });
  const totals: Record<string, number> = {};
  for (const r of await readMetrics('2000-01-01')) totals[r.event] = (totals[r.event] ?? 0) + r.total;
  return Response.json({ totals });
}
