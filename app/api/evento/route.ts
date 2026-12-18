import type { NextRequest } from 'next/server';
import { guarded, json } from '@/lib/http';
import { track, type MetricEvent } from '@/lib/metrics';
import { CHARACTER_IDS } from '@/lib/characters';

export const dynamic = 'force-dynamic';

/**
 * Solo estos eventos pueden venir del navegador (contadores propios, sin datos personales).
 * `d` es el detalle (qué botón, qué red…): solo valen los valores de la lista; si no, se cuenta sin detalle.
 */
const ALLOWED: Record<string, { ev: MetricEvent; detail?: readonly string[] }> = {
  correo_ver: { ev: 'correo_ver' },
  comentarios_abrir: { ev: 'comentarios_abrir' },
  cta_crear: { ev: 'cta_crear', detail: ['arriba', 'abajo'] },
  red_clic: { ev: 'red_clic', detail: ['ig', 'fb', 'tt', 'yt', 'otra'] },
  compartir_red: { ev: 'compartir_red', detail: ['nativo', 'whatsapp', 'facebook', 'x', 'telegram', 'pinterest', 'copiar', 'imagen'] },
  // Tarjeta «¿Has visto su cara?» del panel: la vista lleva el personaje; el clic, «canal:personaje».
  compartir_vista: { ev: 'compartir_vista', detail: CHARACTER_IDS },
  compartir_click: { ev: 'compartir_click', detail: CHARACTER_IDS.flatMap((id) => [`whatsapp:${id}`, `nativo:${id}`]) },
  enlace_guardar: { ev: 'enlace_guardar', detail: ['whatsapp', 'copiar'] },
  instalar: { ev: 'instalar', detail: ['clic', 'hecho'] },
  idioma_cambio: { ev: 'idioma_cambio', detail: ['es', 'es_419', 'en', 'ca', 'eu', 'it', 'fr'] },
  video_reel: { ev: 'video_reel', detail: ['r1', 'r2'] },
  contacto_clic: { ev: 'contacto_clic', detail: ['pie'] },
  aviso_primero_vista: { ev: 'aviso_primero_vista' },
  aviso_primero_clic: { ev: 'aviso_primero_clic' },
  extra_pase_clic: { ev: 'extra_pase_clic' },
  apoyo_aviso_vista: { ev: 'apoyo_aviso_vista' },
  apoyo_aviso_cerrar: { ev: 'apoyo_aviso_cerrar' },
};

export async function POST(req: NextRequest) {
  return guarded('evento', { key: 'evento', max: 60, windowMs: 60_000 }, async () => {
    const b = (await req.json().catch(() => null)) as { ev?: unknown; d?: unknown } | null;
    const rule = typeof b?.ev === 'string' ? ALLOWED[b.ev] : undefined;
    if (rule) {
      const d = typeof b?.d === 'string' ? b.d : '';
      await track(rule.ev, { src: rule.detail?.includes(d) ? d : 'web' });
    }
    return json({ ok: true });
  });
}
