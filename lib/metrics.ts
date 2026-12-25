import 'server-only';
import { clientIp } from '@/lib/clientIp';
import { createHash } from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { IGNORE_COOKIE, METRICS_COOKIE, cookieValid, ignoreValid } from '@/lib/metricsAuth';
import { after } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin';
import { getServerEnv } from '@/lib/env.server';
import { isMemoryStore } from '@/services/room-store';
import { VISIT_EVENTS, visitInfo, type VisitPrefix } from '@/lib/visitorInfo';

/**
 * Métricas propias: sin cookies, sin scripts en el navegador y sin terceros. Cada evento suma a un contador
 * por día (hora de Madrid), evento y origen. Para contar personas distintas se usa un hash que cambia cada día
 * (IP + navegador + día + sal): no sirve para seguir a nadie de un día a otro y no se guarda ningún dato personal.
 * Nunca rompe una página: si falla, no pasa nada.
 */
export const EVENTS = [
  'landing', // visitas a la portada
  'edad_mayor', // contesta 18 o más
  'edad_menor', // contesta menos de 18
  'mayores_edad', // llega a /mayores y ve la pregunta de Chispa
  'mayores_puerta', // ve la cuenta de cabeza
  'puerta_ok', // la acierta
  'puerta_fallo', // la falla
  'puerta_bloqueo', // queda bloqueado por fallar
  'mayores_cuenta', // entra a la zona de mayores
  'crear_vista', // ve «Abre el portal»
  'precios_vista', // ve los precios
  'prueba_vista', // ve «Pruébalo gratis» (qué recibe el peque, por qué es privado)
  'diario_vista', // diario de Chispa
  'polo_norte_vista', // rincón del Polo Norte
  'portal_nino', // un peque abre su portal (con sus etiquetas pa_*: con qué y desde dónde)
  'aviso_primero_vista', // ve el aviso «espera tu primer mensaje» (portal de más de 24 h sin mensajes de los padres)
  'aviso_primero_clic', // pulsa «Escribirle» en ese aviso
  'apoyo_aviso_vista', // ve el aviso de apoyo (padres con 5 o más mensajes; como mucho cada 30 días)
  'apoyo_aviso_cerrar', // lo cierra con «Ahora no» o la ✕
  'extra_pase_tarjeta_vista', // ve la tarjeta del empujón al siguiente ser en el panel de su familia (una vez por pestaña)
  'extra_pase_tarjeta_clic', // pulsa «Ver el Pase» en esa tarjeta
  'segundo_ser_tarjeta_vista', // ve la tarjeta «puedes tener más» (peque con un solo ser) en el panel de su familia
  'segundo_ser_tarjeta_clic', // pulsa «Crear su portal» en esa tarjeta
  'extra_pase_bloqueo', // intenta abrir un portal por encima de los gratis de su familia y se le ofrece el Pase (EXTRA_PORTALS_PAID=1)
  'extra_pase_clic', // pulsa «Conseguir el Pase» en esa oferta
  'extra_pase_pagado', // paga ese Pase (una vez por pago)
  'paje_vista', // unos padres abren el panel de un portal
  'familia_vista', // unos padres abren la página de su familia
  'video_ver', // pulsa «Ver el vídeo» de la portada (se carga el reel de Instagram)
  'video_ig_clic', // pulsa «Comenta en Instagram» bajo el vídeo de la portada
  'video_seguir_clic', // pulsa «Seguir en Instagram» bajo el vídeo de la portada
  'correo_ver', // ve el bloque «Guarda tu enlace por correo»
  'correo_enviado', // deja su correo (se le manda el enlace)
  'correo_novedades', // …y además acepta novedades
  'comentarios_abrir', // abre el formulario de comentarios
  'comentarios_enviado', // envía un comentario
  'portal_creado', // se abre un portal (alimenta el contador público de la portada; con sus etiquetas pc_*)
  'familia_nueva', // llega una familia nueva (el primer portal de su enlace de familia; alimenta el contador público de familias)
  'cta_crear', // pulsa un botón «Abrir el portal» de la portada (origen = posición: arriba/abajo)
  'red_clic', // pulsa el icono de una red (origen = red: ig, fb, tt, yt)
  'compartir_red', // comparte el diario (origen = canal: nativo, whatsapp, facebook, x, telegram, pinterest, copiar, imagen)
  'prensa_clic', // pulsa una pastilla de prensa o colaboraciones de la portada (origen = medio: pequeplan, planazo_murcia, planazo_costablanca, ladiversiva, pequeplanes, sortirambnens)
  'trustpilot_clic', // pulsa «Contarlo en Trustpilot» en la tarjeta del panel de la familia
  'prueba_voz', // escucha la prueba de voz de la portada (origen = personaje: papa_noel, melchor, gaspar, baltasar, duende_chispa, raton_perez)
  'prueba_voz_embed', // escucha la prueba de voz desde el widget embebido en una web externa (origen = personaje, igual que prueba_voz)
  'prueba_voz_muestra', // escucha la muestra ya escrita del personaje de temporada en el hero, con un solo toque (origen = personaje)
  'prueba_voz_dictado', // dicta la frase de la prueba de voz con el micrófono en vez de escribirla (portada y embed)
  'panel_dictado', // dicta el mensaje en el panel de padres en vez de escribirlo (una por transcripción completada)
  'enlace_guardar', // guarda el enlace de la familia al abrir un portal (origen = whatsapp o copiar)
  'instalar', // instalar la app (origen = clic o hecho)
  'idioma_cambio', // cambia el idioma (origen = el idioma elegido)
  'video_reel', // abre un vídeo de la portada (origen = r1 o r2)
  'contacto_clic', // pulsa «Contacto» en el pie
  'compartir_wa_clic', // pulsa «Compartir por WhatsApp» en la portada
  'compartir_nochebuena_vista', // ve la tarjeta «La magia se comparte» en el panel de los padres (solo el 25 dic)
  'compartir_nochebuena_click', // pulsa «Reenviar por WhatsApp» en esa tarjeta
  'compartir_reyes_vista', // ve la tarjeta «La magia se comparte» de Reyes en el panel de los padres (del 26 dic al 5 ene)
  'compartir_reyes_click', // pulsa «Reenviar por WhatsApp» en esa tarjeta de Reyes
  'compartir_vista', // ve la tarjeta «¿Has visto su cara?» en el panel de los padres (origen = personaje)
  'compartir_click', // pulsa compartir en esa tarjeta (origen = «canal:personaje»: whatsapp o nativo)
  'primer_mensaje', // primer mensaje del personaje en un portal: el KPI «portal creado → primer mensaje» (origen = personaje)
  'donar_vista_a', // ve la tarjeta del donativo con el titular A («¿Cuánto vale la ilusión…?»)
  'donar_vista_b', // …con el titular B («Para tu peque es gratis. Mantenerlo, no.»)
  'donar_clic_a', // pulsa «Colaborar» con el titular A
  'donar_clic_b', // pulsa «Colaborar» con el titular B
  'donar_clic', // pulsa «Colaborar» (se abre el pago de Stripe)
  'donar_gracias', // vuelve de Stripe tras un donativo
  'donativo_pase_activado', // un donativo desde el panel que alcanza el precio activa el Pase (una vez por pago)
  ...VISIT_EVENTS, // quién entra: dispositivo, sistema, navegador, idioma, región, país y ciudad (vis_ portada, pc_ portal creado, pa_ acceso del peque)
] as const;
export type MetricEvent = (typeof EVENTS)[number];

export const BOT = /bot|crawl|spider|slurp|facebookexternalhit|meta-externalagent|preview|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python|node-fetch|axios|go-http|java\/|okhttp|whatsapp|telegram|slack|discord|twitter|linkedin/i;

/** Eventos que, además de contarse, apuntan con qué y desde dónde ocurren (etiquetas sueltas, nunca la IP). */
const VISIT_PREFIX_OF: Partial<Record<MetricEvent, VisitPrefix>> = { landing: 'vis', portal_creado: 'pc', portal_nino: 'pa' };

/** Madrid, formato YYYY-MM-DD. */
export function madridDay(d = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

const SOURCES: [RegExp, string][] = [
  [/facebook\.com|fb\.com|fb\.me/, 'fb'],
  [/instagram\.com/, 'ig'],
  [/tiktok\.com/, 'tt'],
  [/youtube\.com|youtu\.be/, 'yt'],
  [/google\./, 'google'],
  [/bing\.com|duckduckgo\.com|ecosia\./, 'buscador'],
  [/wa\.me|whatsapp\.com/, 'wa'],
  [/linkedin\.com|lnkd\.in/, 'li'],
  [/^t\.co$|twitter\.com|(^|\.)x\.com$/, 'x'],
];

/** Navegadores internos de las redes: dicen de dónde viene la visita aunque el enlace no lleve ?src= ni Referer. */
const APPS: [RegExp, string][] = [
  [/musical_ly|bytedancewebview|tiktok|trill_/i, 'tt'],
  [/instagram/i, 'ig'],
  [/fban|fbav|fb_iab|fbios/i, 'fb'],
];

/** Origen de la visita: ?src= (enlaces propios), la app de la red (navegador interno) o el sitio del que viene. */
export function sourceOf(srcParam: string | null | undefined, referer: string | null | undefined, ua?: string | null, ownHost?: string | null): string {
  const p = (srcParam ?? '').toLowerCase();
  if (/^[a-z0-9_]{1,20}$/.test(p)) return p;
  if (ua) for (const [re, name] of APPS) if (re.test(ua)) return name;
  if (referer) {
    try {
      const host = new URL(referer).hostname;
      // Navegar dentro de la propia web no es un origen: antes se contaba como «otra web» y lo inflaba.
      if (ownHost && (host === ownHost || host.replace(/^www\./, '') === ownHost.replace(/^www\./, ''))) return 'web';
      for (const [re, name] of SOURCES) if (re.test(host)) return name;
      return 'otra_web';
    } catch { /* referer raro */ }
  }
  return 'directo';
}

interface MemRow { total: number; uniq: number }
const mem = (): Map<string, MemRow> => {
  const g = globalThis as unknown as { __metricsMem?: Map<string, MemRow>; __metricsSeen?: Set<string> };
  return (g.__metricsMem ??= new Map());
};
const memSeen = (): Set<string> => {
  const g = globalThis as unknown as { __metricsSeen?: Set<string> };
  return (g.__metricsSeen ??= new Set());
};

async function bump(day: string, event: MetricEvent, src: string, visitor: string): Promise<void> {
  if (isMemoryStore()) {
    const key = `${day}|${event}|${src}`;
    const r = mem().get(key) ?? { total: 0, uniq: 0 };
    r.total += 1;
    const seenKey = `${day}|${event}|${visitor}`;
    if (!memSeen().has(seenKey)) { memSeen().add(seenKey); r.uniq += 1; }
    mem().set(key, r);
    return;
  }
  const { error } = await getAdminClient().rpc('metrics_bump', { p_day: day, p_event: event, p_src: src, p_visitor: visitor });
  if (error) console.error('[metrics]', error.message);
}

/** Apunta un evento (en segundo plano). `src` solo se pasa en las visitas de entrada. */
export async function track(event: MetricEvent, opts: { src?: string | null } = {}): Promise<void> {
  try {
    const h = await headers();
    // El móvil del dueño (con la cookie «lm_yo» o la sesión del panel) no cuenta.
    const jar = await cookies();
    if (ignoreValid(jar.get(IGNORE_COOKIE)?.value) || cookieValid(jar.get(METRICS_COOKIE)?.value)) return;
    const ua = h.get('user-agent') ?? '';
    if (!isMemoryStore() && (!ua || BOT.test(ua))) return;
    if (h.get('next-router-prefetch') || h.get('purpose') === 'prefetch' || h.get('sec-purpose')?.includes('prefetch')) return;
    const day = madridDay();
    const ip = clientIp(h);
    const visitor = createHash('sha256').update(`${getServerEnv().FINGERPRINT_SALT}|m|${day}|${ip}|${ua}`).digest('hex').slice(0, 32);
    const host = (h.get('x-forwarded-host') ?? h.get('host') ?? '').split(',')[0]!.trim().replace(/:\d+$/, '');
    const src = opts.src === undefined || opts.src === null ? sourceOf(null, h.get('referer'), ua, host || null) : opts.src;
    const prefix = VISIT_PREFIX_OF[event];
    const info = prefix ? visitInfo(h, ua) : null;
    after(async () => {
      await bump(day, event, src, visitor).catch((e) => console.error('[metrics]', e));
      if (info && prefix) for (const [ev, val] of Object.entries(info)) await bump(day, ev.replace(/^vis_/, `${prefix}_`) as MetricEvent, val, visitor).catch((e) => console.error('[metrics]', e));
    });
  } catch (e) {
    console.error('[metrics]', e);
  }
}

/** Los enlaces de «compartir» llevan ?utm_source=…: se traducen al mismo vocabulario de orígenes. */
const UTM_SRC: Record<string, string> = { whatsapp: 'wa', facebook: 'fb', x: 'x', telegram: 'tg', pinterest: 'pin', native: 'compartido', copy: 'compartido', app: 'app', pequeplanmadrid: 'pequeplanmadrid', pequeplan: 'pequeplanmadrid', chatgpt: 'chatgpt' };

/**
 * Traduce un utm_source al vocabulario de orígenes. Los conocidos usan UTM_SRC y
 * cualquier otro (prensa, newsletters, socios) se registra saneado con su propio
 * nombre en vez de descartarse: descartarlo perdía la atribución de campañas
 * enteras (pasó con utm_source=pequeplanmadrid del reportaje de Peque Plan
 * Madrid, dic-2026: 0 visitas registradas con ese origen). Si el valor lleva
 * dominio («chatgpt.com»), manda la primera etiqueta («chatgpt»). El resultado
 * siempre cumple el formato de origen de metrics_daily (^[a-z0-9_]{1,20}$).
 */
export function utmSourceOf(utmParam?: string | null): string | undefined {
  const raw = (utmParam ?? '').trim().toLowerCase();
  if (!raw) return undefined;
  if (UTM_SRC[raw]) return UTM_SRC[raw];
  const first = raw.split('.')[0]!;
  if (UTM_SRC[first]) return UTM_SRC[first];
  const clean = first.replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 20);
  return clean || undefined;
}

/** Origen de la visita de entrada (el mismo que se apunta en «landing»): ?src=, o ?utm_source= de compartir, o la app/web de la que viene. */
export async function entrySource(srcParam?: string | null, utmParam?: string | null): Promise<string> {
  try {
    const h = await headers();
    const utm = utmSourceOf(utmParam);
    const host = (h.get('x-forwarded-host') ?? h.get('host') ?? '').split(',')[0]!.trim().replace(/:\d+$/, '');
    return sourceOf(srcParam || utm, h.get('referer'), h.get('user-agent'), host || null);
  } catch {
    return 'directo';
  }
}

/** Atajo para páginas de entrada: origen por ?src= o por la web de la que viene. */
export async function trackEntry(event: MetricEvent, srcParam?: string | null, utmParam?: string | null): Promise<void> {
  try {
    await track(event, { src: await entrySource(srcParam, utmParam) });
  } catch { /* nunca rompe */ }
}

export interface MetricRow { day: string; event: string; src: string; total: number; uniq: number }

/** Todas las filas desde `fromDay` (incluido). */
export async function readMetrics(fromDay: string): Promise<MetricRow[]> {
  if (isMemoryStore()) {
    const out: MetricRow[] = [];
    for (const [k, v] of mem()) {
      const [day, event, src] = k.split('|') as [string, string, string];
      if (day >= fromDay) out.push({ day, event, src, total: v.total, uniq: v.uniq });
    }
    return out;
  }
  const rows: MetricRow[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await getAdminClient().from('metrics_daily').select('day,event,src,total,uniq').gte('day', fromDay).range(from, from + 999);
    if (error) throw new Error(error.message);
    rows.push(...(data as MetricRow[]));
    if (!data || data.length < 1000) break;
  }
  return rows;
}

/** Portales abiertos hasta el 2-dic (los que ya había al poner el contador). Cambiable con PORTALES_BASE. */
const PORTALES_BASE = 147;
let portalesCache: { n: number; at: number } | null = null;

/**
 * Total de portales abiertos desde el principio (los que se borran solos también cuentan). Punto de partida + el contador propio
 * `portal_creado`. Se guarda en memoria 5 minutos. Nunca rompe la portada: si falla, devuelve el punto de partida.
 */
export async function portalesAbiertos(): Promise<number> {
  const base = Number(process.env.PORTALES_BASE) > 0 ? Number(process.env.PORTALES_BASE) : PORTALES_BASE;
  if (portalesCache && Date.now() - portalesCache.at < 300_000) return portalesCache.n;
  try {
    const rows = await readMetrics('2000-01-01');
    const n = base + rows.filter((r) => r.event === 'portal_creado').reduce((a, r) => a + r.total, 0);
    portalesCache = { n, at: Date.now() };
    return n;
  } catch {
    return base;
  }
}

/**
 * Familias que ya habían abierto un portal el 3-dic (124 en la base de datos menos unas pocas de pruebas del dueño: se redondea a la baja).
 * Cambiable con FAMILIAS_BASE. Las familias nuevas se suman con el contador propio `familia_nueva`.
 */
const FAMILIAS_BASE = 118;
let familiasCache: { n: number; at: number } | null = null;

/**
 * Total de familias que han abierto un portal desde el principio. Como los portales se borran solos, no se cuentan en la base de datos
 * (el número bajaría): punto de partida + contador propio `familia_nueva`. Se guarda 5 minutos. Nunca rompe la portada.
 */
export async function familiasAbiertas(): Promise<number> {
  const base = Number(process.env.FAMILIAS_BASE) > 0 ? Number(process.env.FAMILIAS_BASE) : FAMILIAS_BASE;
  if (familiasCache && Date.now() - familiasCache.at < 300_000) return familiasCache.n;
  try {
    const rows = await readMetrics('2000-01-01');
    const n = base + rows.filter((r) => r.event === 'familia_nueva').reduce((a, r) => a + r.total, 0);
    familiasCache = { n, at: Date.now() };
    return n;
  } catch {
    return base;
  }
}

let familiasHoyCache: { n: number; day: string; at: number } | null = null;

/**
 * Familias distintas ACTIVAS hoy (hora de Madrid): las que han creado un portal hoy
 * (`rooms.created_at`) más las que han enviado mensajes hoy en portales que ya tenían
 * (`room_messages` del día, unido a su portal). Cuenta también a las que vuelven, no
 * solo a las nuevas. La portada enseñaba esta cifra («Hoy ya la han usado X
 * familias») hasta el 24-dic, cuando el dueño pidió contar peques: ahora enseña
 * `pequesActivosHoy`. Se lee una ventana amplia (48 h) y se filtra por el día de Madrid de
 * cada fecha, para no depender de la zona horaria guardada. Se guarda 1 minuto en
 * memoria para no leer las tablas en cada latido de presencia. Nunca rompe: si falla,
 * 0 (y la línea no se enseña).
 */
export async function familiasActivasHoy(): Promise<number> {
  const day = madridDay();
  if (familiasHoyCache && familiasHoyCache.day === day && Date.now() - familiasHoyCache.at < 60_000) return familiasHoyCache.n;
  if (isMemoryStore()) return 0;
  try {
    const db = getAdminClient();
    const desde = new Date(Date.now() - 48 * 3_600_000).toISOString();
    const familias = new Set<string>();
    // Portales creados hoy: su familia cuenta como activa.
    for (let i = 0; ; i += 1000) {
      const { data, error } = await db.from('rooms').select('family_hash,created_at').gte('created_at', desde).order('created_at', { ascending: true }).range(i, i + 999);
      if (error) throw new Error(error.message);
      for (const r of (data ?? []) as { family_hash: string | null; created_at: string }[]) {
        if (r.family_hash && madridDay(new Date(r.created_at)) === day) familias.add(r.family_hash);
      }
      if (!data || data.length < 1000) break;
    }
    // Mensajes de hoy en cualquier portal: la familia de ese portal también cuenta.
    const salasConMensajes = new Set<string>();
    for (let i = 0; ; i += 1000) {
      const { data, error } = await db.from('room_messages').select('room_id,created_at').gte('created_at', desde).order('created_at', { ascending: true }).range(i, i + 999);
      if (error) throw new Error(error.message);
      for (const m of (data ?? []) as { room_id: string; created_at: string }[]) {
        if (madridDay(new Date(m.created_at)) === day) salasConMensajes.add(m.room_id);
      }
      if (!data || data.length < 1000) break;
    }
    const ids = [...salasConMensajes];
    for (let i = 0; i < ids.length; i += 200) {
      const { data, error } = await db.from('rooms').select('family_hash').in('id', ids.slice(i, i + 200));
      if (error) throw new Error(error.message);
      for (const r of (data ?? []) as { family_hash: string | null }[]) {
        if (r.family_hash) familias.add(r.family_hash);
      }
    }
    familiasHoyCache = { n: familias.size, day, at: Date.now() };
    return familias.size;
  } catch {
    return 0;
  }
}

let pequesHoyCache: { n: number; day: string; at: number } | null = null;

/**
 * Peques distintos ACTIVOS hoy (hora de Madrid): los de los portales creados hoy más
 * los de los portales con mensajes hoy. Es la misma actividad que cuenta
 * `familiasActivasHoy`, pero por peque (familia + nombre, como en `pequesUnicos`: un
 * peque con varios seres cuenta una sola vez) en vez de por familia. Es la cifra que
 * enseña la portada desde el 24-dic por decisión del dueño: «Hoy ya la han usado X
 * peques». Misma ventana (48 h con filtro por día de Madrid) y misma caché de 1
 * minuto. Nunca rompe: si falla, 0 (y la línea no se enseña).
 */
export async function pequesActivosHoy(): Promise<number> {
  const day = madridDay();
  if (pequesHoyCache && pequesHoyCache.day === day && Date.now() - pequesHoyCache.at < 60_000) return pequesHoyCache.n;
  if (isMemoryStore()) return 0;
  try {
    const db = getAdminClient();
    const desde = new Date(Date.now() - 48 * 3_600_000).toISOString();
    const peques = new Set<string>();
    const clave = (familyHash: string | null, childName: string | null) =>
      familyHash && childName ? `${familyHash}|${childName.toLowerCase()}` : null;
    // Portales creados hoy: su peque cuenta como activo.
    for (let i = 0; ; i += 1000) {
      const { data, error } = await db.from('rooms').select('family_hash,child_name,created_at').gte('created_at', desde).order('created_at', { ascending: true }).range(i, i + 999);
      if (error) throw new Error(error.message);
      for (const r of (data ?? []) as { family_hash: string | null; child_name: string | null; created_at: string }[]) {
        const k = clave(r.family_hash, r.child_name);
        if (k && madridDay(new Date(r.created_at)) === day) peques.add(k);
      }
      if (!data || data.length < 1000) break;
    }
    // Mensajes de hoy en cualquier portal: el peque de ese portal también cuenta.
    const salasConMensajes = new Set<string>();
    for (let i = 0; ; i += 1000) {
      const { data, error } = await db.from('room_messages').select('room_id,created_at').gte('created_at', desde).order('created_at', { ascending: true }).range(i, i + 999);
      if (error) throw new Error(error.message);
      for (const m of (data ?? []) as { room_id: string; created_at: string }[]) {
        if (madridDay(new Date(m.created_at)) === day) salasConMensajes.add(m.room_id);
      }
      if (!data || data.length < 1000) break;
    }
    const ids = [...salasConMensajes];
    for (let i = 0; i < ids.length; i += 200) {
      const { data, error } = await db.from('rooms').select('family_hash,child_name').in('id', ids.slice(i, i + 200));
      if (error) throw new Error(error.message);
      for (const r of (data ?? []) as { family_hash: string | null; child_name: string | null }[]) {
        const k = clave(r.family_hash, r.child_name);
        if (k) peques.add(k);
      }
    }
    pequesHoyCache = { n: peques.size, day, at: Date.now() };
    return peques.size;
  } catch {
    return 0;
  }
}

let pequesCache: { n: number; at: number } | null = null;

/**
 * Peques únicos con línea mágica: combinaciones distintas de familia y nombre en
 * `rooms` (un peque con tres seres cuenta una sola vez). Alimenta la tercera señal de
 * la portada, «Más de N peques ya están hablando en directo con sus seres mágicos»: adopción, no contenido —
 * ningún contador público toca los mensajes de las familias. Se guarda 5 minutos en
 * memoria, como los demás contadores de la portada. Nunca rompe: si falla, 0 (y la
 * línea no se enseña).
 */
export async function pequesUnicos(): Promise<number> {
  if (pequesCache && Date.now() - pequesCache.at < 300_000) return pequesCache.n;
  if (isMemoryStore()) return 0;
  try {
    const { data, error } = await getAdminClient().from('rooms').select('family_hash,child_name').limit(10_000);
    if (error) throw new Error(error.message);
    const vistos = new Set<string>();
    for (const r of (data ?? []) as { family_hash: string | null; child_name: string | null }[]) {
      if (r.family_hash && r.child_name) vistos.add(`${r.family_hash}|${r.child_name.toLowerCase()}`);
    }
    pequesCache = { n: vistos.size, at: Date.now() };
    return vistos.size;
  } catch {
    return 0;
  }
}

/** Borra los hashes de visitantes de días anteriores (se llama desde la limpieza diaria). */
export async function purgeSeen(): Promise<void> {
  if (isMemoryStore()) return;
  const { error } = await getAdminClient().rpc('metrics_purge_seen');
  if (error) console.error('[metrics purge]', error.message);
}

export interface UsageDay { king: number; child: number; rooms: Set<string> }

/** Uso real por día (hora de Madrid): mensajes de los padres («king») y de los peques, y portales con actividad. Sin textos ni nombres. */
export async function readUsage(fromDay: string): Promise<Map<string, UsageDay>> {
  const out = new Map<string, UsageDay>();
  if (isMemoryStore()) return out;
  const db = getAdminClient();
  const from = `${fromDay}T00:00:00+02:00`;
  for (let i = 0; ; i += 1000) {
    const { data, error } = await db.from('room_messages').select('room_id,sender,created_at').in('sender', ['king', 'child']).gte('created_at', from).order('created_at', { ascending: true }).range(i, i + 999);
    if (error) throw new Error(error.message);
    for (const m of (data ?? []) as { room_id: string; sender: string; created_at: string }[]) {
      const d = madridDay(new Date(m.created_at));
      const u = out.get(d) ?? { king: 0, child: 0, rooms: new Set<string>() };
      if (m.sender === 'king') u.king += 1; else u.child += 1;
      u.rooms.add(m.room_id);
      out.set(d, u);
    }
    if (!data || data.length < 1000) break;
  }
  return out;
}

/** Cosas que ya guarda la base de datos: portales abiertos y pases, por día de Madrid. */
export async function readBusiness(fromDay: string): Promise<{ portales: Record<string, number>; pases: Record<string, number>; ingresos: number }> {
  const portales: Record<string, number> = {};
  const pases: Record<string, number> = {};
  let ingresos = 0;
  if (isMemoryStore()) return { portales, pases, ingresos };
  const db = getAdminClient();
  const from = `${fromDay}T00:00:00+02:00`;
  const r = await db.from('rooms').select('created_at').gte('created_at', from).limit(5000);
  for (const x of r.data ?? []) { const d = madridDay(new Date(x.created_at as string)); portales[d] = (portales[d] ?? 0) + 1; }
  const p = await db.from('passes').select('created_at,kind,amount_cents').eq('kind', 'paid').gte('created_at', from).limit(5000);
  for (const x of p.data ?? []) {
    const d = madridDay(new Date(x.created_at as string));
    pases[d] = (pases[d] ?? 0) + 1;
    ingresos += (x.amount_cents as number | null) ?? 0;
  }
  return { portales, pases, ingresos };
}
