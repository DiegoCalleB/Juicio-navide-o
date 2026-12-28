import 'server-only';
import { getAdminClient } from '@/lib/supabase/admin';
import { familiasAbiertas, pequesUnicos, portalesAbiertos } from '@/lib/metrics';

/**
 * Cifras públicas de Línea Mágica para las webs propias que las enlazan (el portfolio de Diego):
 * los mismos contadores que enseña la portada, leídos de las MISMAS funciones que la alimentan
 * (app/page.tsx), más los seguidores de redes apuntados en `social_followers`.
 * Solo agregados: ninguna fila individual ni ningún dato de ninguna familia sale por aquí.
 */

export interface SeguidoresRedes {
  tiktok: number;
  instagram: number;
  /** Día (AAAA-MM-DD) del último conteo apuntado. */
  actualizadoEl: string;
}

export interface StatsPublicas {
  portales: number;
  familias: number;
  peques: number;
  tiktok: number;
  instagram: number;
  redesActualizadoEl: string;
  /** Cuándo se generó esta respuesta (ISO, UTC). */
  generadoEl: string;
}

/**
 * Último conteo verificado a mano en los perfiles (28-dic-2026: TikTok a las 14:03,
 * Instagram esa misma tarde). Solo se sirve si la tabla `social_followers` no responde:
 * el endpoint nunca devuelve huecos ni rompe.
 */
export const SEGUIDORES_VERIFICADOS: SeguidoresRedes = { tiktok: 843, instagram: 103, actualizadoEl: '2026-12-28' };

export interface FilaSeguidores {
  day: string;
  platform: string;
  followers: number | null;
}

/** De las filas diarias de `social_followers`, la más reciente de cada red. Función pura: la fijan los tests. */
export function ultimosSeguidores(filas: FilaSeguidores[], respaldo: SeguidoresRedes = SEGUIDORES_VERIFICADOS): SeguidoresRedes {
  const mejor = new Map<'tiktok' | 'instagram', FilaSeguidores>();
  for (const f of filas) {
    if (f.platform !== 'tiktok' && f.platform !== 'instagram') continue;
    if (typeof f.followers !== 'number') continue;
    const prev = mejor.get(f.platform);
    if (!prev || f.day > prev.day) mejor.set(f.platform, f);
  }
  const tt = mejor.get('tiktok');
  const ig = mejor.get('instagram');
  const dias = [tt?.day, ig?.day].filter((d): d is string => typeof d === 'string').sort();
  return {
    tiktok: tt?.followers ?? respaldo.tiktok,
    instagram: ig?.followers ?? respaldo.instagram,
    actualizadoEl: dias.length ? dias[dias.length - 1] : respaldo.actualizadoEl,
  };
}

/** Seguidores según la tabla que mantienen las revisiones sociales. Si falla, el último conteo verificado. */
async function seguidoresRedes(): Promise<SeguidoresRedes> {
  try {
    const { data, error } = await getAdminClient()
      .from('social_followers')
      .select('day,platform,followers')
      .order('day', { ascending: false })
      .limit(60);
    if (error) throw new Error(error.message);
    return ultimosSeguidores((data ?? []) as FilaSeguidores[]);
  } catch {
    return SEGUIDORES_VERIFICADOS;
  }
}

/** La forma pública del JSON. Función pura: la fijan los tests. */
export function formaStatsPublicas(
  contadores: { portales: number; familias: number; peques: number },
  redes: SeguidoresRedes,
  ahora: Date,
): StatsPublicas {
  return {
    portales: contadores.portales,
    familias: contadores.familias,
    peques: contadores.peques,
    tiktok: redes.tiktok,
    instagram: redes.instagram,
    redesActualizadoEl: redes.actualizadoEl,
    generadoEl: ahora.toISOString(),
  };
}

/** Los tres contadores salen de las mismas funciones que la portada: quien consuma esto nunca discrepa de la home. */
export async function statsPublicas(ahora: Date = new Date()): Promise<StatsPublicas> {
  const [portales, familias, peques, redes] = await Promise.all([
    portalesAbiertos(),
    familiasAbiertas(),
    pequesUnicos(),
    seguidoresRedes(),
  ]);
  return formaStatsPublicas({ portales, familias, peques }, redes, ahora);
}
