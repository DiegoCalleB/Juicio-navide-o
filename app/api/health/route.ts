import { json } from '@/lib/http';
import { logError } from '@/lib/log';
import { getAdminClient } from '@/lib/supabase/admin';
import { isMemoryStore } from '@/services/room-store';

export const dynamic = 'force-dynamic';

/**
 * Comprobación de salud para el monitor de Railway (o cualquier sondeo externo).
 * Solo dice si la web y la base de datos responden; no expone variables, claves ni datos de nadie.
 * Se guarda 15 s en memoria para que un sondeo frecuente no martillee la base de datos.
 */
let last: { at: number; db: 'ok' | 'error' | 'memory' } | null = null;
const TTL_MS = 15_000;

async function checkDb(): Promise<'ok' | 'error' | 'memory'> {
  if (isMemoryStore()) return 'memory';
  if (last && Date.now() - last.at < TTL_MS) return last.db;
  let db: 'ok' | 'error' = 'ok';
  try {
    const { error } = await getAdminClient().from('rooms').select('id').limit(1);
    if (error) throw error;
  } catch (err) {
    db = 'error';
    logError('health', err);
  }
  last = { at: Date.now(), db };
  return db;
}

export async function GET() {
  const started = Date.now();
  const db = await checkDb();
  const ok = db !== 'error';
  return json(
    {
      ok,
      db,
      ms: Date.now() - started,
      // Versión desplegada (no es secreta): sirve para saber qué commit está sirviendo Railway.
      commit: (process.env.RAILWAY_GIT_COMMIT_SHA ?? '').slice(0, 7) || null,
    },
    ok ? 200 : 503,
  );
}
