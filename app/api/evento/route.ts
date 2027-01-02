import type { NextRequest } from 'next/server';
import { guarded, json } from '@/lib/http';
import { track, type MetricEvent } from '@/lib/metrics';
import { CHARACTER_IDS } from '@/lib/characters';

export const dynamic = 'force-dynamic';

/**
 * Solo estos eventos pueden venir del navegador (contadores propios, sin datos personales).
 * `d` es el detalle (qué botón, qué red…): solo valen los valores de la lista; si no, se cuenta sin detalle.
 */
const ALLOWED: Record<string, { ev: MetricEvent; detail?: readonly string[]; detailPattern?: RegExp }> = {
  correo_ver: { ev: 'correo_ver' },
  comentarios_abrir: { ev: 'comentarios_abrir' },
  cta_crear: { ev: 'cta_crear', detail: ['arriba', 'abajo'] },
  red_clic: { ev: 'red_clic', detail: ['ig', 'fb', 'tt', 'yt', 'pin', 'otra'] },
  compartir_red: { ev: 'compartir_red', detail: ['nativo', 'whatsapp', 'facebook', 'x', 'telegram', 'pinterest', 'copiar', 'imagen'] },
  // Tarjeta «¿Has visto su cara?» del panel: la vista lleva el personaje; el clic, «canal_personaje» con «_»
  // (el detalle viaja como origen y metrics_daily.src no admite «:»: con «canal:personaje» el apunte se
  // rechazaba en silencio y no se grabó ni un clic). El elfo va como «chispa»: «whatsapp_duende_chispa»
  // supera los 20 caracteres del origen. Debe coincidir con ShareMomentCard.
  compartir_vista: { ev: 'compartir_vista', detail: CHARACTER_IDS },
  compartir_click: { ev: 'compartir_click', detail: CHARACTER_IDS.flatMap((id) => { const p = id === 'duende_chispa' ? 'chispa' : id; return [`whatsapp_${p}`, `nativo_${p}`]; }) },
  enlace_guardar: { ev: 'enlace_guardar', detail: ['whatsapp', 'copiar'] },
  instalar: { ev: 'instalar', detail: ['clic', 'hecho'] },
  idioma_cambio: { ev: 'idioma_cambio', detail: ['es', 'es_419', 'en', 'ca', 'eu', 'it', 'fr'] },
  contacto_clic: { ev: 'contacto_clic', detail: ['pie'] },
  prensa_clic: { ev: 'prensa_clic', detail: ['pequeplan', 'ladiversiva', 'planazo_murcia', 'planazo_costablanca', 'pequesbadajoz', 'pequeplanes', 'sortirambnens', 'agendanavarra', 'bilbaoplanes', 'piturda', 'mimundoplanpeques'] },
  // Enlace a la vista personal del portfolio de Diego: el detalle es la superficie (pie público, bloque de /prensa o bloque de /sobre-linea-magica).
  portfolio_clic: { ev: 'portfolio_clic', detail: ['pie', 'prensa', 'sobre'] },
  trustpilot_clic: { ev: 'trustpilot_clic' },
  prueba_voz: { ev: 'prueba_voz', detail: ['papa_noel', 'melchor', 'gaspar', 'baltasar', 'reyes_magos', 'duende_chispa', 'raton_perez', 'olentzero', 'apalpador', 'tio_nadal'] },
  prueba_voz_embed: { ev: 'prueba_voz_embed', detail: ['papa_noel', 'melchor', 'gaspar', 'baltasar', 'reyes_magos', 'duende_chispa', 'raton_perez', 'olentzero', 'apalpador', 'tio_nadal'] },
  prueba_voz_muestra: { ev: 'prueba_voz_muestra', detail: ['papa_noel', 'melchor', 'gaspar', 'baltasar', 'reyes_magos', 'duende_chispa', 'raton_perez', 'olentzero', 'apalpador', 'tio_nadal'] },
  prueba_voz_dictado: { ev: 'prueba_voz_dictado' },
  // Compartir el audio generado en la prueba de voz: el detalle es el método (hoja nativa,
  // descarga del fichero o enlace copiado); cortos y con «_», como exige metrics_daily.src.
  prueba_voz_compartir: { ev: 'prueba_voz_compartir', detail: ['nativo', 'descarga', 'copiar'] },
  // Dictado imposible en el embed porque la web que lo incrusta no dio permiso de micrófono
  // (iframe sin allow="microphone"): el visitante ve el aviso con la cura. Sin detalle.
  prueba_voz_micro_bloqueado: { ev: 'prueba_voz_micro_bloqueado' },
  panel_dictado: { ev: 'panel_dictado' },
  // Frases de apertura en un toque del panel (P2): el detalle es el personaje de la sala,
  // con el mismo formato seguro que el resto de detalles de personaje (CHARACTER_IDS).
  panel_frase: { ev: 'panel_frase', detail: CHARACTER_IDS },
  // El inicio guiado del panel (1-ene-2027): vistas de cada paso y acciones del embudo;
  // el detalle es el personaje de la sala, como en panel_frase (formato seguro de metrics_daily).
  flujo_paso_mensaje: { ev: 'flujo_paso_mensaje', detail: CHARACTER_IDS },
  flujo_paso_previa: { ev: 'flujo_paso_previa', detail: CHARACTER_IDS },
  flujo_paso_enlaces: { ev: 'flujo_paso_enlaces', detail: CHARACTER_IDS },
  flujo_paso_entrega: { ev: 'flujo_paso_entrega', detail: CHARACTER_IDS },
  flujo_rescate: { ev: 'flujo_rescate', detail: CHARACTER_IDS },
  flujo_mensaje: { ev: 'flujo_mensaje', detail: CHARACTER_IDS },
  flujo_correo: { ev: 'flujo_correo', detail: CHARACTER_IDS },
  flujo_sin_correo: { ev: 'flujo_sin_correo', detail: CHARACTER_IDS },
  flujo_fin: { ev: 'flujo_fin', detail: CHARACTER_IDS },
  // Demo doble en vivo (portada y portfolio): el detalle es la superficie, para no
  // mezclar la de la web principal con la misma demo incrustada en webs externas.
  demo_doble_vista: { ev: 'demo_doble_vista', detail: ['web'] },
  demo_doble_inicio: { ev: 'demo_doble_inicio', detail: ['web'] },
  demo_doble_ciclo: { ev: 'demo_doble_ciclo', detail: ['web'] },
  // Tarjeta «Síguenos en Instagram» del panel de padres (tras el primer mensaje): sin detalle.
  insta_seguir_vista: { ev: 'insta_seguir_vista' },
  insta_seguir_clic: { ev: 'insta_seguir_clic' },
  aviso_primero_vista: { ev: 'aviso_primero_vista' },
  aviso_primero_clic: { ev: 'aviso_primero_clic' },
  extra_pase_clic: { ev: 'extra_pase_clic' },
  extra_pase_tarjeta_vista: { ev: 'extra_pase_tarjeta_vista' },
  extra_pase_tarjeta_clic: { ev: 'extra_pase_tarjeta_clic' },
  segundo_ser_tarjeta_vista: { ev: 'segundo_ser_tarjeta_vista', detail: CHARACTER_IDS },
  segundo_ser_tarjeta_clic: { ev: 'segundo_ser_tarjeta_clic', detail: CHARACTER_IDS },
  // Tarjeta del Ratoncito y el Pase anual en el panel de padres (desde el 26-dic-2026): sin detalle.
  ratoncito_tarjeta_vista: { ev: 'ratoncito_tarjeta_vista' },
  ratoncito_tarjeta_clic: { ev: 'ratoncito_tarjeta_clic' },
  apoyo_aviso_vista: { ev: 'apoyo_aviso_vista' },
  apoyo_aviso_cerrar: { ev: 'apoyo_aviso_cerrar' },
  compartir_nochebuena_vista: { ev: 'compartir_nochebuena_vista' },
  compartir_nochebuena_click: { ev: 'compartir_nochebuena_click' },
  compartir_reyes_vista: { ev: 'compartir_reyes_vista' },
  compartir_reyes_click: { ev: 'compartir_reyes_click' },
  compartir_portada_click: { ev: 'compartir_portada_click', detail: ['heroe_nativo', 'heroe_whatsapp', 'heroe_copiar', 'flotante_nativo', 'flotante_whatsapp', 'flotante_copiar'] },
  invitar_clic: { ev: 'invitar_clic', detail: ['whatsapp', 'nativo'] },
  // Chat de ayuda para padres (superficies públicas): el detalle es la superficie, el id de la
  // respuesta curada o el destino del botón; todos cortos y con «_» (metrics_daily.src: [a-z0-9_], máx. 20).
  ayuda_abrir: { ev: 'ayuda_abrir', detail: ['portada', 'landing', 'precios', 'prueba'] },
  ayuda_pregunta: { ev: 'ayuda_pregunta', detail: ['como_funciona', 'es_gratis', 'seguridad', 'seres', 'crear_portal', 'voz_no_funciona', 'coles_ampas', 'pase', 'sin_respuesta'] },
  ayuda_cta: { ev: 'ayuda_cta', detail: ['crear', 'prueba', 'precios', 'prensa', 'contacto'] },
  // Visitas a las superficies SEO (VistaTracker en landings y guías): el detalle es
  // dinámico — la página vista o el origen de entrada — y no cabe en una lista
  // cerrada, así que se valida por formato: el mismo que exige metrics_daily.src.
  // El cliente ya lo sanea (lib/vistaSeo); esto es la segunda barrera.
  landing_vista: { ev: 'landing_vista', detailPattern: /^[a-z0-9_]{1,20}$/ },
  guia_vista: { ev: 'guia_vista', detailPattern: /^[a-z0-9_]{1,20}$/ },
  seo_origen: { ev: 'seo_origen', detailPattern: /^[a-z0-9_]{1,20}$/ },
};

export async function POST(req: NextRequest) {
  return guarded('evento', { key: 'evento', max: 60, windowMs: 60_000 }, async () => {
    const b = (await req.json().catch(() => null)) as { ev?: unknown; d?: unknown } | null;
    const rule = typeof b?.ev === 'string' ? ALLOWED[b.ev] : undefined;
    if (rule) {
      const d = typeof b?.d === 'string' ? b.d : '';
      const ok = rule.detail ? rule.detail.includes(d) : rule.detailPattern ? rule.detailPattern.test(d) : false;
      await track(rule.ev, { src: ok ? d : 'web' });
    }
    return json({ ok: true });
  });
}
