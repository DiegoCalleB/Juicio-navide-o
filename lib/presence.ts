import 'server-only';
import { getAdminClient } from '@/lib/supabase/admin';

/**
 * Presencia en vivo: cuántos navegadores han dado latido en los últimos 2,5 minutos.
 * Guarda solo un identificador aleatorio (generado en el navegador) y la hora del último latido. Nunca IP ni cabeceras.
 * Está en la tabla `presencia` de Supabase, así que todas las instancias del servidor cuentan lo mismo.
 */
const VENTANA_MS = 150_000;
const LIMPIEZA_MS = 600_000;
const ID_OK = /^[a-z0-9]{12,40}$/;

export function idValido(id: unknown): id is string {
  return typeof id === 'string' && ID_OK.test(id);
}

/** Registra un latido (con el país, si el hosting lo manda) y, de vez en cuando, borra lo que lleva más de 10 minutos sin latir. */
export async function latido(id: string, pais: string): Promise<void> {
  const db = getAdminClient();
  const ahora = Date.now();
  await db.from('presencia').upsert({ id, visto: new Date(ahora).toISOString(), pais }, { onConflict: 'id' });
  if (Math.random() < 0.05) await db.from('presencia').delete().lt('visto', new Date(ahora - LIMPIEZA_MS).toISOString());
}

/** Personas conectadas ahora mismo, cifra exacta sin redondear. Si falla la base de datos, devuelve 0 (y la portada enseña ese 0 tal cual). */
export async function conectadosAhora(): Promise<number> {
  const { count, error } = await getAdminClient()
    .from('presencia')
    .select('id', { count: 'exact', head: true })
    .gte('visto', new Date(Date.now() - VENTANA_MS).toISOString());
  if (error) return 0;
  return count ?? 0;
}

const FRANJA_MS = 300_000;
const RETENCION_MS = 30 * 86_400_000;

/** Guarda cuántas familias hay ahora en la franja de 5 minutos (la llama una tarea programada) y borra lo de más de 30 días. */
export async function guardarFranja(): Promise<number> {
  const db = getAdminClient();
  const desde = new Date(Date.now() - VENTANA_MS).toISOString();
  const { data, error } = await db.from('presencia').select('pais').gte('visto', desde).limit(10000);
  if (error) throw error;
  const porPais = new Map<string, number>();
  for (const r of data ?? []) porPais.set(r.pais ?? '', (porPais.get(r.pais ?? '') ?? 0) + 1);
  const franja = new Date(Math.floor(Date.now() / FRANJA_MS) * FRANJA_MS).toISOString();
  const filas = Array.from(porPais, ([pais, personas]) => ({ franja, pais, personas }));
  if (filas.length) await db.from('presencia_historial').upsert(filas, { onConflict: 'franja,pais' });
  const n = filas.reduce((a, f) => a + f.personas, 0);
  await db.from('presencia_historial').delete().lt('franja', new Date(Date.now() - RETENCION_MS).toISOString());
  return n;
}

/** Franjas de 5 minutos por país desde una fecha (para /metricas). Si falla, lista vacía. */
export async function historialDesde(desde: string): Promise<{ franja: string; pais: string; personas: number }[]> {
  try {
    const { data, error } = await getAdminClient()
      .from('presencia_historial')
      .select('franja,pais,personas')
      .gte('franja', desde)
      .order('franja', { ascending: true })
      .limit(10000);
    if (error) return [];
    return data ?? [];
  } catch {
    return []; // si la base de datos no responde, /metricas sigue abriendo sin esta sección
  }
}
