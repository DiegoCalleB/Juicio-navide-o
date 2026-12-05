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

/** Registra un latido y, de vez en cuando, borra lo que lleva más de 10 minutos sin latir. */
export async function latido(id: string): Promise<void> {
  const db = getAdminClient();
  const ahora = Date.now();
  await db.from('presencia').upsert({ id, visto: new Date(ahora).toISOString() }, { onConflict: 'id' });
  if (Math.random() < 0.05) await db.from('presencia').delete().lt('visto', new Date(ahora - LIMPIEZA_MS).toISOString());
}

/** Personas conectadas ahora mismo. Si falla la base de datos, devuelve 0 (no se enseña nada). */
export async function conectadosAhora(): Promise<number> {
  const { count, error } = await getAdminClient()
    .from('presencia')
    .select('id', { count: 'exact', head: true })
    .gte('visto', new Date(Date.now() - VENTANA_MS).toISOString());
  if (error) return 0;
  const n = count ?? 0;
  return n < 10 ? n : Math.floor(n / 5) * 5; // por debajo de 10, la cifra exacta; desde 10, redondeada a la baja de 5 en 5
}
