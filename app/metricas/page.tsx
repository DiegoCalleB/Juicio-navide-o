import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { cookieValid, METRICS_COOKIE, metricsToken } from '@/lib/metricsAuth';
import { madridDay, readBusiness, readMetrics, readUsage, type MetricRow, type UsageDay } from '@/lib/metrics';
import { CHARACTERS, type CharacterId } from '@/lib/characters';
import { historialDesde } from '@/lib/presence';
import { getSiteUrl } from '@/lib/site';
import { creditsPerChar, readAudioByRoom, readVoiceSpend, type AudioRoomRow, type SpendRow } from '@/lib/spend';
import { voiceLimits } from '@/lib/voice';
import { getRoomStore } from '@/services/room-store';
import { MetricasLogin } from './Login';
import { MetricasLogout } from './Logout';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#0f1420' };
export const metadata: Metadata = { title: 'Métricas', robots: { index: false, follow: false } };

const SRC_NAMES: Record<string, string> = { sin_origen: 'Sin origen guardado', fb: 'Facebook', ig: 'Instagram', tt: 'TikTok', yt: 'YouTube', wa: 'WhatsApp', x: 'X', li: 'LinkedIn', google: 'Google', buscador: 'Otro buscador', otra_web: 'Otra web', directo: 'Directo / sin origen', web: 'Dentro de la web (sin origen)', en: 'Portada en inglés', compartido: 'Compartido (enlace del diario)', tg: 'Telegram', pin: 'Pinterest', app: 'Compartir desde la app (panel de padres)' };


export default async function MetricasPage({ searchParams }: { searchParams: Promise<{ dias?: string }> }) {
  if (!metricsToken()) notFound();
  if (!cookieValid((await cookies()).get(METRICS_COOKIE)?.value)) {
    return <div className="fixed inset-0 z-40 overflow-y-auto bg-[#0f1420] text-white"><MetricasLogin /></div>;
  }

  const q = Number((await searchParams).dias);
  const days = [7, 14, 30, 60].includes(q) ? q : 14;
  const list = Array.from({ length: days }, (_, i) => madridDay(new Date(Date.now() - (days - 1 - i) * 86_400_000)));
  const from = list[0]!;
  const today = list[list.length - 1]!;

  let rows: MetricRow[] = [];
  let biz = { portales: {} as Record<string, number>, pases: {} as Record<string, number>, ingresos: 0 };
  let problem = '';
  try {
    [rows, biz] = await Promise.all([readMetrics(from), readBusiness(from)]);
  } catch (e) {
    problem = e instanceof Error ? e.message : 'Error leyendo las métricas';
  }

  // Uso real: mensajes y portales con actividad por día (sale de los mensajes, sin textos ni nombres).
  let usage = new Map<string, UsageDay>();
  let usageProblem = '';
  try {
    usage = await readUsage(from);
  } catch (e) {
    usageProblem = e instanceof Error ? e.message : 'Error leyendo el uso';
  }

  // Gasto de voz por portal (ElevenLabs): solo cuenta desde que se activó el registro.
  let spend: SpendRow[] = [];
  let spendToday: SpendRow[] = [];
  let spendProblem = '';
  try {
    const startOfToday = new Date(`${today}T00:00:00+01:00`).toISOString();
    [spend, spendToday] = await Promise.all([readVoiceSpend(new Date(`${from}T00:00:00+01:00`).toISOString()), readVoiceSpend(startOfToday)]);
  } catch (e) {
    spendProblem = e instanceof Error ? e.message : 'Error leyendo el gasto de voz';
  }
  let audioRooms: AudioRoomRow[] = [];
  let totalRooms = 0;
  let audioProblem = '';
  try {
    ({ rooms: audioRooms, totalRooms } = await readAudioByRoom());
  } catch (e) {
    audioProblem = e instanceof Error ? e.message : 'Error leyendo los audios';
  }
  const audioRanked = audioRooms.filter((r) => r.kingCount > 0).sort((a, b) => b.kingCount - a.kingCount);
  const audioKingTotal = audioRanked.reduce((n, r) => n + r.kingCount, 0);
  const audioKingSecs = audioRanked.reduce((n, r) => n + r.kingSeconds, 0);
  const audioChildTotal = audioRooms.reduce((n, r) => n + r.childCount, 0);
  const audioChildSecs = audioRooms.reduce((n, r) => n + r.childSeconds, 0);
  const AUDIO_BUCKETS: [string, (n: number) => boolean][] = [
    ['Sin voz del personaje', (n) => n === 0],
    ['1 o 2 audios', (n) => n >= 1 && n <= 2],
    ['De 3 a 5', (n) => n >= 3 && n <= 5],
    ['De 6 a 10', (n) => n >= 6 && n <= 10],
    ['Más de 10', (n) => n > 10],
  ];
  // Correo y comentarios: cuántas familias han dejado su correo y qué llega por el formulario.
  let contactos = { total: 0, novedades: 0, familias: 0 };
  let comentarios = { total: 0, nuevos: 0 };
  try {
    const store = getRoomStore();
    const [cs, fb] = await Promise.all([store.listContacts(), store.listFeedback(500)]);
    contactos = { total: cs.length, novedades: cs.filter((c) => c.marketingOptIn).length, familias: new Set(cs.map((c) => c.scope)).size };
    comentarios = { total: fb.length, nuevos: fb.filter((f) => f.status === 'nuevo').length };
  } catch { /* el panel sigue sin esta sección */ }
  const cpc = creditsPerChar();
  const spendChars = spend.reduce((n, r) => n + r.chars, 0);
  const spendTodayChars = spendToday.reduce((n, r) => n + r.chars, 0);
  const byRoom = new Map<string, { chars: number; calls: number }>();
  const byKind = new Map<string, number>();
  for (const r of spend) {
    const x = byRoom.get(r.roomId) ?? { chars: 0, calls: 0 };
    x.chars += r.chars;
    x.calls += r.calls;
    byRoom.set(r.roomId, x);
    byKind.set(r.kind, (byKind.get(r.kind) ?? 0) + r.chars);
  }
  const roomsRanked = [...byRoom.entries()].sort((a, b) => b[1].chars - a[1].chars);
  const roomsWithVoice = roomsRanked.length;
  const KIND_NAMES: Record<string, string> = { reply: 'Respuestas de los padres', preview: 'Escuchar antes de enviar', saludo: 'Saludo al abrir el portal' };
  const BUCKETS: [string, (n: number) => boolean][] = [
    ['Menos de 500 caracteres', (n) => n < 500],
    ['De 500 a 2.000', (n) => n >= 500 && n < 2000],
    ['De 2.000 a 5.000', (n) => n >= 2000 && n < 5000],
    ['Más de 5.000', (n) => n >= 5000],
  ];
  const dailyCap = voiceLimits().dailyChars;
  const fmt = (n: number) => Math.round(n).toLocaleString('es-ES');

  // Accesos de padres y peques por idioma del portal (src = es, es_419, en, it, fr…). «web» y el resto de antes van a «Sin idioma».
  const LANG_ROWS: [string, string][] = [['es', 'Español (España)'], ['es_419', 'Español (Latinoamérica)'], ['en', 'English'], ['it', 'Italiano'], ['fr', 'Français'], ['sin', 'Sin idioma (antes del cambio)']];
  const sumSrc = (event: string, code: string) => rows
    .filter((r) => r.event === event && (code === 'sin' ? !['es', 'es_419', 'en', 'it', 'fr'].includes(r.src) : r.src === code))
    .reduce((n, r) => n + r.uniq, 0);
  const sum = (event: string, f: 'total' | 'uniq', day?: string) =>
    rows.filter((r) => r.event === event && (!day || r.day === day)).reduce((n, r) => n + r[f], 0);
  const sumBiz = (m: Record<string, number>, day?: string) => (day ? m[day] ?? 0 : Object.values(m).reduce((a, b) => a + b, 0));

  const visitas = sum('landing', 'uniq');
  const contestan = sum('edad_mayor', 'uniq') + sum('edad_menor', 'uniq');
  const funnel: [string, number][] = [
    ['Han entrado', visitas],
    ['Han contestado a Chispa', contestan],
    ['Han pulsado «Mi cuenta»', sum('mayores_cuenta', 'uniq')],
    ['Han entrado en su cuenta', sum('puerta_ok', 'uniq')],
    ['Han creado un portal', sumBiz(biz.portales)],
    ['Familias nuevas (desde que se cuentan)', sum('familia_nueva', 'total')],
    ['Han comprado el Pase', sumBiz(biz.pases)],
  ];

  // Experimento del titular del donativo: A «¿Cuánto vale la ilusión…?» frente a B «Para tu peque es gratis. Mantenerlo, no.»
  const ab = (['a', 'b'] as const).map((v) => {
    const vistas = sum(`donar_vista_${v}`, 'uniq');
    const clics = sum(`donar_clic_${v}`, 'uniq');
    return { v, vistas, clics, pct: vistas > 0 ? (clics / vistas) * 100 : null };
  });
  // Una fila por red (Instagram, TikTok…) con su total; debajo, el desglose por enlace o vídeo (tt_c19, fb_d3…).
  const NETS = ['fb', 'ig', 'tt', 'yt', 'wa', 'li', 'x', 'inf'];
  const netOf = (src: string) => { const n = src.split('_')[0] ?? src; return src.includes('_') && NETS.includes(n) ? n : src; };
  const byNet = new Map<string, { total: number; hoy: number; sub: Map<string, number> }>();
  for (const r of rows) {
    if (r.event !== 'landing') continue;
    const n = netOf(r.src);
    const s = byNet.get(n) ?? { total: 0, hoy: 0, sub: new Map<string, number>() };
    s.total += r.total;
    if (r.day === today) s.hoy += r.total;
    if (r.src !== n) s.sub.set(r.src, (s.sub.get(r.src) ?? 0) + r.total);
    byNet.set(n, s);
  }
  const srcRows = [...byNet.entries()].sort((a, b) => b[1].total - a[1].total);

  // Del origen al portal: por red, cuántos entran, cuántos ven «Abre el portal» y cuántos crean un portal.
  const funnelBySrc = new Map<string, { entran: number; ven: number; portales: number }>();
  for (const r of rows) {
    if (r.event !== 'landing' && r.event !== 'crear_vista' && r.event !== 'portal_creado') continue;
    const n = netOf(r.src);
    const f = funnelBySrc.get(n) ?? { entran: 0, ven: 0, portales: 0 };
    if (r.event === 'landing') f.entran += r.uniq;
    else if (r.event === 'crear_vista') f.ven += r.uniq;
    else f.portales += r.total;
    funnelBySrc.set(n, f);
  }
  const funnelRows = [...funnelBySrc.entries()].sort((a, b) => b[1].portales - a[1].portales || b[1].entran - a[1].entran);
  const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)} %` : '—');

  // Botones: cada pulsación, con su detalle (posición, red, canal…).
  const detail = (event: string) => {
    const m = new Map<string, { total: number; uniq: number }>();
    for (const r of rows) {
      if (r.event !== event) continue;
      const x = m.get(r.src) ?? { total: 0, uniq: 0 };
      x.total += r.total;
      x.uniq += r.uniq;
      m.set(r.src, x);
    }
    return [...m.entries()].sort((a, b) => b[1].total - a[1].total);
  };
  const BUTTON_GROUPS: { title: string; event: string; names: Record<string, string> }[] = [
    { title: 'Botones «Abrir el portal» de la portada', event: 'cta_crear', names: { arriba: 'El de arriba', abajo: 'El de «Así de fácil»' } },
    { title: 'Iconos de redes', event: 'red_clic', names: { ig: 'Instagram', fb: 'Facebook', tt: 'TikTok', yt: 'YouTube', otra: 'Otra' } },
    { title: 'Compartir el diario', event: 'compartir_red', names: { nativo: 'Menú del móvil', whatsapp: 'WhatsApp', facebook: 'Facebook', x: 'X', telegram: 'Telegram', pinterest: 'Pinterest', copiar: 'Copiar enlace', imagen: 'Guardar imagen' } },
    { title: 'Guardar el enlace de la familia', event: 'enlace_guardar', names: { whatsapp: 'Por WhatsApp', copiar: 'Copiar' } },
    { title: 'Vídeos de la portada', event: 'video_reel', names: { r1: 'Vídeo 1', r2: 'Vídeo 2' } },
    { title: 'Instalar la app', event: 'instalar', names: { clic: 'Pulsan «Instalar»', hecho: 'App instalada' } },
    { title: 'Cambiar de idioma', event: 'idioma_cambio', names: { es: 'Español', es_419: 'Español (Latinoamérica)', en: 'English', ca: 'Català', eu: 'Euskara' } },
    { title: 'Contacto', event: 'contacto_clic', names: { pie: 'Enlace del pie de la portada' } },
    { title: 'Prensa y colaboraciones', event: 'prensa_clic', names: { pequeplan: 'Peque Plan Madrid', planazo_murcia: 'Planazo Murcia', planazo_costablanca: 'Planazo Costa Blanca', ladiversiva: 'La Diversiva', pequeplanes: 'Pequeplanes', sortirambnens: 'Sortir amb Nens' } },
  ];

  // Compartir desde la app: la tarjeta del panel tras el primer mensaje de un personaje nuevo.
  // La vista lleva el personaje; el clic, «canal_personaje». Las visitas y portales que trae se cuentan con el origen «app».
  const charName = (id: string) => CHARACTERS[id as CharacterId]?.name ?? id;
  const compartirVistas = detail('compartir_vista');
  const clickCanal = new Map<string, { total: number; uniq: number }>();
  const clickPersonaje = new Map<string, { total: number; uniq: number }>();
  for (const [k, v] of detail('compartir_click')) {
    // El detalle es «canal_personaje»: el canal nunca lleva «_» y el personaje sí puede («papa_noel»…).
    const corte = k.indexOf('_');
    const canal = corte > 0 ? k.slice(0, corte) : 'web';
    let personaje = corte > 0 ? k.slice(corte + 1) : '';
    if (personaje === 'chispa') personaje = 'duende_chispa'; // en el detalle el elfo va como «chispa» (el largo no cabe en el origen)
    const c = clickCanal.get(canal) ?? { total: 0, uniq: 0 };
    c.total += v.total; c.uniq += v.uniq; clickCanal.set(canal, c);
    if (personaje) {
      const p = clickPersonaje.get(personaje) ?? { total: 0, uniq: 0 };
      p.total += v.total; p.uniq += v.uniq; clickPersonaje.set(personaje, p);
    }
  }
  const canalName = (k: string) => (k === 'whatsapp' ? 'WhatsApp' : k === 'nativo' ? 'Hoja de compartir' : k);
  const appVisitas = rows.filter((r) => r.event === 'landing' && r.src === 'app').reduce((a, r) => a + r.uniq, 0);
  const appPortales = rows.filter((r) => r.event === 'portal_creado' && r.src === 'app').reduce((a, r) => a + r.total, 0);
  const portalesPeriodo = rows.filter((r) => r.event === 'portal_creado').reduce((a, r) => a + r.total, 0);
  const primerosMensajes = rows.filter((r) => r.event === 'primer_mensaje').reduce((a, r) => a + r.total, 0);

  const regionName = (() => {
    try { const dn = new Intl.DisplayNames(['es'], { type: 'region' }); return (c: string) => { try { return dn.of(c.toUpperCase()) ?? c.toUpperCase(); } catch { return c.toUpperCase(); } }; } catch { return (c: string) => c.toUpperCase(); }
  })();
  // Mismas etiquetas para tres momentos: vis = visita a la portada, pc = portal creado, pa = el peque abre su portal.
  const visitGroups = (p: 'vis' | 'pc' | 'pa'): { title: string; event: string; names: Record<string, string>; geo?: 'region' | 'ip' }[] => [
    { title: 'Dispositivo', event: `${p}_disp`, names: { movil: 'Móvil', tablet: 'Tablet', ordenador: 'Ordenador' } },
    { title: 'Sistema', event: `${p}_so`, names: { ios: 'iPhone / iPad', android: 'Android', windows: 'Windows', macos: 'Mac', linux: 'Linux', chromeos: 'Chromebook', otro: 'Otro' } },
    { title: 'Navegador o app', event: `${p}_nav`, names: { chrome: 'Chrome', safari: 'Safari', samsung: 'Samsung Internet', firefox: 'Firefox', edge: 'Edge', opera: 'Opera', app_instagram: 'App de Instagram', app_facebook: 'App de Facebook', app_tiktok: 'App de TikTok', otro: 'Otro' } },
    { title: 'Idioma del navegador', event: `${p}_idioma`, names: { es: 'Español', en: 'Inglés', it: 'Italiano', fr: 'Francés', de: 'Alemán', pt: 'Portugués', ca: 'Catalán', eu: 'Euskera', gl: 'Gallego', desconocido: 'Desconocido' } },
    { title: 'País aproximado (región del idioma del navegador)', event: `${p}_region`, names: {}, geo: 'region' },
    { title: 'País (por la conexión)', event: `${p}_pais`, names: {}, geo: 'ip' },
    { title: 'Ciudad (por la conexión)', event: `${p}_ciudad`, names: {}, geo: 'ip' },
  ];
  const visitGrid = (p: 'vis' | 'pc' | 'pa') => (
    <div className="grid gap-3 sm:grid-cols-2">
      {visitGroups(p).map((g) => {
        const d = detail(g.event).slice(0, 12);
        const label = (k: string) => g.names[k] ?? (g.geo === 'ip' ? (g.event.endsWith('pais') ? k.toUpperCase() : k.replace(/_/g, ' ')) : g.geo === 'region' ? regionName(k) : k.replace(/_/g, ' '));
        return (
          <div key={g.event} className="rounded-2xl border border-white/10 bg-white/[.03] p-4">
            <h3 className="mb-2 text-[14px] font-semibold text-white/80">{g.title}</h3>
            {d.length === 0 ? (
              <p className="text-[13px] text-white/40">{g.geo === 'ip' ? 'Sin datos: el hosting no envía la ubicación de la conexión.' : g.geo === 'region' ? 'Sin datos todavía (hace falta que el navegador indique región, p. ej. es-ES).' : 'Sin datos todavía.'}</p>
            ) : (
              <ul className="space-y-1">
                {d.map(([k, v]) => (
                  <li key={k} className="flex items-center justify-between text-[14px]">
                    <span>{label(k)}</span>
                    <span className="tabular-nums">{v.uniq}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );

  const usageTotals = { king: 0, child: 0, rooms: new Set<string>() };
  for (const u of usage.values()) { usageTotals.king += u.king; usageTotals.child += u.child; u.rooms.forEach((r) => usageTotals.rooms.add(r)); }
  const totalRoomsNow = totalRooms;
  const maxDay = Math.max(1, ...list.map((d) => sum('landing', 'uniq', d)));
  const site = getSiteUrl();
  const links: [string, string][] = [['Facebook', 'fb'], ['Instagram (bio)', 'ig'], ['TikTok (bio)', 'tt'], ['LinkedIn', 'li'], ['YouTube', 'yt'], ['WhatsApp', 'wa']];

  const Card = ({ t, v, s }: { t: string; v: string | number; s?: string }) => (
    <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4">
      <p className="text-[12px] uppercase tracking-wider text-white/50">{t}</p>
      <p className="mt-1 text-[28px] font-bold leading-none">{v}</p>
      {s && <p className="mt-1 text-[12px] text-white/50">{s}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#0f1420] text-[#eef2ff]">
      <div className="mx-auto w-full max-w-5xl px-4 pb-16 pt-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[24px] font-bold">Métricas</h1>
          <nav aria-label="Periodo" className="flex items-center gap-2 text-[13px]">
            {[7, 14, 30, 60].map((d) => (
              <a key={d} href={`/metricas?dias=${d}`} className={`rounded-full border px-3 py-1.5 ${d === days ? 'border-[#f6d77a] text-[#f6d77a]' : 'border-white/20 text-white/70'}`}>{d} días</a>
            ))}
            <a href="/metricas/comentarios" className={`rounded-full border px-3 py-1.5 ${comentarios.nuevos > 0 ? 'border-[#f6d77a] text-[#f6d77a]' : 'border-white/20 text-white/70'}`}>Comentarios{comentarios.nuevos > 0 ? ` (${comentarios.nuevos} nuevos)` : ''}</a>
            <MetricasLogout />
          </nav>
        </header>
        <p className="mt-1 text-[12.5px] text-white/50">Cada número es «personas»: si alguien entra dos veces el mismo día cuenta una. Hora de Madrid.</p>
        {problem && <p role="alert" className="mt-4 rounded-xl border border-[#ff9a9a]/40 bg-[#ff9a9a]/10 p-3 text-[13px]">No se han podido leer las métricas: {problem}</p>}

        <section aria-label="Hoy" className="mt-5">
          <h2 className="mb-2 text-[18px] font-semibold">Hoy</h2>
          <div className="grid grid-cols-2 gap-3">
            <Card t="Han entrado" v={sum('landing', 'uniq', today)} />
            <Card t="Ayer entraron" v={sum('landing', 'uniq', list[list.length - 2] ?? today)} />
            <Card t="Han pulsado «Mi cuenta»" v={sum('mayores_cuenta', 'uniq', today)} />
            <Card t="Han creado un portal" v={sumBiz(biz.portales, today)} />
            <Card t="Peques abren su portal" v={sum('portal_nino', 'uniq', today)} s={`${sum('portal_nino', 'total', today)} aperturas`} />
            <Card t="Mensajes hoy" v={(usage.get(today)?.king ?? 0) + (usage.get(today)?.child ?? 0)} s={`${usage.get(today)?.rooms.size ?? 0} portales con actividad`} />
          </div>
        </section>

        <GenteConectada list={list} desde={new Date(Date.now() - days * 86_400_000).toISOString()} />

        <section aria-label="Accesos y uso" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Accesos y uso</h2>
          <p className="mb-3 text-[12.5px] text-white/50">
            Qué se hace de verdad en los {days} días: peques que abren su portal, padres que entran a su panel y mensajes que se escriben (sin textos ni nombres).
            «Personas» suma las de cada día; una misma familia en días distintos cuenta una vez por día.
          </p>
          {usageProblem && <p role="alert" className="mb-3 rounded-xl border border-[#ff9a9a]/40 bg-[#ff9a9a]/10 p-3 text-[13px]">No se ha podido leer el uso: {usageProblem}</p>}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card t="Peques abren su portal" v={sum('portal_nino', 'uniq')} s={`${sum('portal_nino', 'total')} aperturas`} />
            <Card t="Padres abren el panel" v={sum('paje_vista', 'uniq')} s={`${sum('paje_vista', 'total')} aperturas · ${sum('familia_vista', 'uniq')} a «Tu familia»`} />
            <Card t="Aviso «espera tu primer mensaje»" v={sum('aviso_primero_vista', 'uniq')} s={`${sum('aviso_primero_clic', 'uniq')} pulsan «Escribirle»`} />
            <Card t="Aviso de apoyo" v={sum('apoyo_aviso_vista', 'uniq')} s={`${sum('apoyo_aviso_cerrar', 'uniq')} lo cierran`} />
            <Card t="Pase para más peques" v={sum('extra_pase_bloqueo', 'uniq')} s={`llegan al tope de portales gratis · ${sum('extra_pase_clic', 'uniq')} pulsan «Conseguir el Pase» · ${sum('extra_pase_pagado', 'total')} pagos`} />
            <Card t="Mensajes de los padres" v={usageTotals.king} s={`${usageTotals.child} de los peques`} />
            <Card t="Portales con actividad" v={usageTotals.rooms.size} s={totalRoomsNow ? `de ${totalRoomsNow} que existen` : `${sumBiz(biz.portales)} creados en el periodo`} />
          </div>
          <h3 className="mb-1.5 mt-5 text-[14px] font-semibold text-white/80">Por idioma del portal (personas, sumadas día a día)</h3>
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[28rem] text-left text-[13.5px]">
              <thead className="bg-white/[.04] text-[11.5px] uppercase tracking-wider text-white/50">
                <tr><th className="px-3 py-2">Idioma</th><th className="px-3 py-2 text-right">Padres abren el panel</th><th className="px-3 py-2 text-right">Peques abren su portal</th></tr>
              </thead>
              <tbody>
                {LANG_ROWS.map(([code, name]) => (
                  <tr key={code} className="border-t border-white/10 tabular-nums">
                    <td className="px-3 py-1.5">{name}</td>
                    <td className="px-3 py-1.5 text-right">{sumSrc('paje_vista', code)}</td>
                    <td className="px-3 py-1.5 text-right">{sumSrc('portal_nino', code)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-1.5 text-[12px] text-white/45">Antes de este cambio no se guardaba el idioma; esos accesos salen como «Sin idioma».</p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[40rem] text-left text-[13.5px]">
              <thead className="bg-white/[.04] text-[11.5px] uppercase tracking-wider text-white/50">
                <tr><th className="px-3 py-2">Día</th><th className="px-3 py-2 text-right">Portada</th><th className="px-3 py-2 text-right">Portales creados</th><th className="px-3 py-2 text-right">Peques (aperturas)</th><th className="px-3 py-2 text-right">Padres panel</th><th className="px-3 py-2 text-right">Mens. padres</th><th className="px-3 py-2 text-right">Mens. peques</th><th className="px-3 py-2 text-right">Portales activos</th></tr>
              </thead>
              <tbody>
                {[...list].reverse().map((d) => {
                  const u = usage.get(d);
                  return (
                    <tr key={d} className="border-t border-white/10 tabular-nums">
                      <td className="px-3 py-1.5 text-white/60">{d.slice(5)}</td>
                      <td className="px-3 py-1.5 text-right">{sum('landing', 'uniq', d)}</td>
                      <td className="px-3 py-1.5 text-right font-semibold">{sumBiz(biz.portales, d)}</td>
                      <td className="px-3 py-1.5 text-right">{sum('portal_nino', 'uniq', d)} <span className="text-[11.5px] text-white/45">({sum('portal_nino', 'total', d)})</span></td>
                      <td className="px-3 py-1.5 text-right">{sum('paje_vista', 'uniq', d)}</td>
                      <td className="px-3 py-1.5 text-right">{u?.king ?? 0}</td>
                      <td className="px-3 py-1.5 text-right">{u?.child ?? 0}</td>
                      <td className="px-3 py-1.5 text-right">{u?.rooms.size ?? 0}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-label="Desde dónde se crean los portales" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Portales creados: con qué y desde dónde</h2>
          <p className="mb-3 text-[12.5px] text-white/50">
            Cada portal nuevo apunta etiquetas sueltas (dispositivo, sistema, navegador, idioma, país aproximado). Se guardan como contadores y no se borran con el portal.
            Solo cuentan los portales creados desde que se activó esta etiqueta. Total en el periodo: <strong className="text-white/80">{sumBiz(biz.portales)}</strong> portales.
          </p>
          {visitGrid('pc')}
        </section>

        <section aria-label="Desde dónde abren los peques" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Accesos de los peques: con qué y desde dónde</h2>
          <p className="mb-3 text-[12.5px] text-white/50">Mismas etiquetas, cada vez que un peque abre su portal (personas distintas por día). Sirve para ver qué dispositivos usan en casa.</p>
          {visitGrid('pa')}
        </section>

        <section aria-label="Origen" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">De dónde llegan</h2>
          <p className="mb-2 text-[12.5px] text-white/50">Entradas en los últimos {days} días. Hoy entre paréntesis.</p>
          {srcRows.length === 0 ? (
            <p className="text-[13px] text-white/50">Aún no hay visitas en este periodo.</p>
          ) : (
            <ul className="space-y-1.5">
              {srcRows.map(([s, v]) => (
                <li key={s} className="rounded-xl border border-white/10 bg-white/[.03] px-4 py-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[16px]">{SRC_NAMES[s] ?? (s === 'inf' ? 'Colaboraciones' : s)}</span>
                    <span className="text-[22px] font-bold tabular-nums">{v.total}<span className="ml-2 text-[13px] font-normal text-white/50">({v.hoy})</span></span>
                  </div>
                  {v.sub.size > 0 && (
                    <p className="mt-1 text-[12.5px] leading-relaxed text-white/50">
                      {[...v.sub.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, n]) => `${k.slice(s.length + 1)}: ${n}`).join(' · ')}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-label="Del origen al portal" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Del origen al portal</h2>
          <p className="mb-3 text-[12.5px] text-white/50">
            Por red: cuántas personas entran, cuántas ven «Abre el portal» y cuántos portales se crean. El origen se arrastra desde la portada hasta el portal;
            «Dentro de la web» es navegación interna o visitas anteriores al cambio, sin origen conocido.
          </p>
          {funnelRows.length === 0 ? (
            <p className="text-[13px] text-white/50">Aún no hay datos en este periodo.</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[34rem] text-left text-[14px]">
                <thead className="bg-white/[.04] text-[12px] uppercase tracking-wider text-white/50">
                  <tr><th className="px-3 py-2">Origen</th><th className="px-3 py-2 text-right">Entran</th><th className="px-3 py-2 text-right">Ven «Abre»</th><th className="px-3 py-2 text-right">Portales</th><th className="px-3 py-2 text-right">Portales / entran</th></tr>
                </thead>
                <tbody>
                  {funnelRows.map(([n, f]) => (
                    <tr key={n} className="border-t border-white/10">
                      <td className="px-3 py-2">{SRC_NAMES[n] ?? (n === 'inf' ? 'Colaboraciones' : n)}</td>
                      <td className="px-3 py-2 text-right tabular-nums">{f.entran}</td>
                      <td className="px-3 py-2 text-right tabular-nums">{f.ven}</td>
                      <td className="px-3 py-2 text-right font-bold tabular-nums">{f.portales}</td>
                      <td className="px-3 py-2 text-right tabular-nums text-white/70">{n === 'web' ? '—' : pct(f.portales, f.entran)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section aria-label="Quién entra" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Quién entra</h2>
          <p className="mb-3 text-[12.5px] text-white/50">
            Personas distintas que visitan la portada en los {days} días: dispositivo, sistema, navegador, idioma y país aproximado. El país exacto y la ciudad solo salen si el hosting los manda con la conexión; mientras no, la «región del idioma» (es-ES, es-MX…) es la mejor pista.
            No se guarda la IP ni nada que identifique a nadie. Solo cuentan desde que se activó cada etiqueta.
          </p>
          {visitGrid('vis')}
        </section>

        <section aria-label="Botones" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Botones</h2>
          <p className="mb-3 text-[12.5px] text-white/50">Cada pulsación (y cuántas personas distintas) en los {days} días. Solo cuentan desde que se activó cada contador. El botón de WhatsApp de la portada y los de vídeo e Instagram están en «Compartir y redes».</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {BUTTON_GROUPS.map((g) => {
              const d = detail(g.event);
              return (
                <div key={g.event} className="rounded-2xl border border-white/10 bg-white/[.03] p-4">
                  <h3 className="mb-2 text-[14px] font-semibold text-white/80">{g.title}</h3>
                  {d.length === 0 ? (
                    <p className="text-[13px] text-white/40">Sin pulsaciones todavía.</p>
                  ) : (
                    <ul className="space-y-1">
                      {d.map(([k, v]) => (
                        <li key={k} className="flex items-center justify-between text-[14px]">
                          <span>{g.names[k] ?? (k === 'web' ? 'Sin detalle' : k)}</span>
                          <span className="tabular-nums">{v.total} <span className="text-[12px] text-white/50">({v.uniq})</span></span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section aria-label="Compartir desde la app" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Compartir desde la app</h2>
          <p className="mb-3 text-[12.5px] text-white/50">
            La tarjeta «¿Has visto su cara?» del panel de los padres: sale tras el primer mensaje de un personaje nuevo, una vez por portal y como mucho cada 7 días.
            Las visitas y los portales que trae llevan el origen «app» (utm_source=app) y también se ven en «Del origen al portal». Solo cuenta desde que se activó cada contador.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card t="Ven la tarjeta" v={compartirVistas.reduce((a, [, v]) => a + v.uniq, 0)} s={`${days} días`} />
            <Card t="Pulsan compartir" v={[...clickCanal.values()].reduce((a, v) => a + v.total, 0)} s={compartirVistas.length ? 'pulsaciones en total' : undefined} />
            <Card t="Visitas desde la app" v={appVisitas} s="personas distintas" />
            <Card t="Portales desde la app" v={appPortales} s={appVisitas ? `${pct(appPortales, appVisitas)} de las visitas` : undefined} />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              { title: 'La ven, por personaje', data: compartirVistas.map(([k, v]) => [charName(k), v] as [string, { total: number; uniq: number }]) },
              { title: 'Comparten, por canal', data: [...clickCanal.entries()].map(([k, v]) => [canalName(k), v] as [string, { total: number; uniq: number }]) },
              { title: 'Comparten, por personaje', data: [...clickPersonaje.entries()].map(([k, v]) => [charName(k), v] as [string, { total: number; uniq: number }]) },
            ].map((g) => (
              <div key={g.title} className="rounded-2xl border border-white/10 bg-white/[.03] p-4">
                <h3 className="mb-2 text-[14px] font-semibold text-white/80">{g.title}</h3>
                {g.data.length === 0 ? (
                  <p className="text-[13px] text-white/40">Sin datos todavía.</p>
                ) : (
                  <ul className="space-y-1">
                    {g.data.map(([k, v]) => (
                      <li key={k} className="flex items-center justify-between text-[14px]">
                        <span>{k}</span>
                        <span className="tabular-nums">{v.total} <span className="text-[12px] text-white/50">({v.uniq})</span></span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-white/60">
            KPI portal → primer mensaje: <strong className="text-white/85">{primerosMensajes}</strong> primeros mensajes del personaje en {days} días
            frente a <strong className="text-white/85">{portalesPeriodo}</strong> portales creados en el mismo periodo (los portales anteriores a este contador no tienen primer mensaje medido).
          </p>
        </section>

        <section aria-label="Correo y comentarios" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Correo y comentarios</h2>
          <p className="mb-3 text-[12.5px] text-white/50">Familias que han dejado su correo para guardar su enlace y mensajes del formulario de contacto. Aquí solo hay recuentos; los correos no se muestran.</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card t="Ven el aviso del correo" v={sum('correo_ver', 'uniq')} s={`${days} días`} />
            <Card t="Dejan su correo" v={sum('correo_enviado', 'uniq')} s={sum('correo_ver', 'uniq') ? `${Math.round((sum('correo_enviado', 'uniq') / sum('correo_ver', 'uniq')) * 100)} % de quienes lo ven` : undefined} />
            <Card t="Aceptan novedades" v={sum('correo_novedades', 'uniq')} s={sum('correo_enviado', 'uniq') ? `${Math.round((sum('correo_novedades', 'uniq') / sum('correo_enviado', 'uniq')) * 100)} % de los correos` : undefined} />
            <Card t="Comentarios enviados" v={sum('comentarios_enviado', 'total')} s={`${sum('comentarios_abrir', 'uniq')} abren el formulario`} />
          </div>
          <p className="mt-3 text-[13px] text-white/60">
            En total: <strong className="text-white/85">{contactos.familias}</strong> familias con correo guardado{contactos.novedades ? ` (${contactos.novedades} aceptan novedades)` : ''}.
            {' '}<a href="/metricas/comentarios" className="underline underline-offset-2">{comentarios.total} comentarios{comentarios.nuevos ? `, ${comentarios.nuevos} sin leer` : ''}</a>
          </p>
        </section>

        <section aria-label="Gasto de voz" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Gasto de voz por portal</h2>
          <p className="mb-3 text-[12.5px] text-white/50">
            Caracteres sintetizados por ElevenLabs, últimos {days} días. Los créditos son una estimación ({cpc} por carácter; ajusta VOICE_CREDITS_PER_CHAR comparando con tu saldo real).
            Solo cuenta desde que se activó el registro; no guarda textos ni nombres.
          </p>
          {spendProblem ? (
            <p role="alert" className="rounded-xl border border-[#ff9a9a]/40 bg-[#ff9a9a]/10 p-3 text-[13px]">No se ha podido leer el gasto de voz: {spendProblem}</p>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Card t="Caracteres" v={fmt(spendChars)} s={`≈ ${fmt(spendChars * cpc)} créditos`} />
                <Card t="Hoy" v={fmt(spendTodayChars)} s={`tope diario ${fmt(dailyCap)} (${Math.round((spendTodayChars / dailyCap) * 100)} %)`} />
                <Card t="Portales con voz" v={roomsWithVoice} s={sumBiz(biz.portales) ? `de ${sumBiz(biz.portales)} creados` : undefined} />
                <Card t="Media por portal" v={roomsWithVoice ? fmt(spendChars / roomsWithVoice) : 0} s={roomsWithVoice ? `≈ ${fmt((spendChars / roomsWithVoice) * cpc)} créditos` : 'caracteres'} />
              </div>

              {roomsWithVoice > 0 && (
                <>
                  <h3 className="mb-1.5 mt-5 text-[14px] font-semibold text-white/80">En qué se gasta</h3>
                  <ul className="space-y-1.5">
                    {[...byKind.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => (
                      <li key={k} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[.03] px-4 py-2.5 text-[14.5px]">
                        <span>{KIND_NAMES[k] ?? k}</span>
                        <span className="tabular-nums">{fmt(n)} <span className="text-[12px] text-white/50">({Math.round((n / spendChars) * 100)} %)</span></span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="mb-1.5 mt-5 text-[14px] font-semibold text-white/80">Cuántos portales gastan cuánto</h3>
                  <ul className="space-y-1.5">
                    {BUCKETS.map(([label, test]) => (
                      <li key={label} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[.03] px-4 py-2.5 text-[14.5px]">
                        <span>{label}</span>
                        <span className="tabular-nums">{roomsRanked.filter(([, v]) => test(v.chars)).length}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="mb-1.5 mt-5 text-[14px] font-semibold text-white/80">Los 10 portales que más gastan</h3>
                  <ol className="space-y-1.5">
                    {roomsRanked.slice(0, 10).map(([id, v], i) => (
                      <li key={id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[.03] px-4 py-2.5 text-[14.5px]">
                        <span><span className="text-white/40">{i + 1}.</span> portal <code className="text-white/70">{id.slice(0, 8)}</code> <span className="text-[12px] text-white/50">· {v.calls} audios</span></span>
                        <span className="tabular-nums">{fmt(v.chars)} <span className="text-[12px] text-white/50">({Math.round((v.chars / spendChars) * 100)} %)</span></span>
                      </li>
                    ))}
                  </ol>
                </>
              )}
              {roomsWithVoice === 0 && <p className="mt-3 text-[13px] text-white/50">Aún no hay audios registrados en este periodo.</p>}
            </>
          )}
        </section>

        <section aria-label="Audios por portal" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Audios y minutos por portal</h2>
          <p className="mb-3 text-[12.5px] text-white/50">Histórico completo (sale de los mensajes, no solo desde que se registra el gasto). «Personaje» es la voz de ElevenLabs, que cuesta; «niño» son sus notas de voz, que no.</p>
          {audioProblem ? (
            <p role="alert" className="rounded-xl border border-[#ff9a9a]/40 bg-[#ff9a9a]/10 p-3 text-[13px]">No se han podido leer los audios: {audioProblem}</p>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Card t="Audios del personaje" v={audioKingTotal} s={`${Math.round((audioKingSecs / 60) * 10) / 10} minutos`} />
                <Card t="Audios del niño" v={audioChildTotal} s={`${Math.round((audioChildSecs / 60) * 10) / 10} minutos`} />
                <Card t="Portales con voz" v={audioRanked.length} s={`de ${totalRooms}`} />
                <Card t="Media por portal" v={totalRooms ? Math.round((audioKingTotal / totalRooms) * 10) / 10 : 0} s="audios del personaje" />
              </div>
              <h3 className="mb-1.5 mt-5 text-[14px] font-semibold text-white/80">Cuántos portales tienen cuántos audios</h3>
              <ul className="space-y-1.5">
                {AUDIO_BUCKETS.map(([label, test]) => (
                  <li key={label} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[.03] px-4 py-2.5 text-[14.5px]">
                    <span>{label}</span>
                    <span className="tabular-nums">{test(0) ? Math.max(0, totalRooms - audioRanked.length) : audioRanked.filter((r) => test(r.kingCount)).length}</span>
                  </li>
                ))}
              </ul>
              {audioRanked.length > 0 && (
                <>
                  <h3 className="mb-1.5 mt-5 text-[14px] font-semibold text-white/80">Los 10 portales con más audios del personaje</h3>
                  <ol className="space-y-1.5">
                    {audioRanked.slice(0, 10).map((r, i) => (
                      <li key={r.roomId} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[.03] px-4 py-2.5 text-[14.5px]">
                        <span><span className="text-white/40">{i + 1}.</span> portal <code className="text-white/70">{r.roomId.slice(0, 8)}</code> <span className="text-[12px] text-white/50">· niño: {r.childCount} audios</span></span>
                        <span className="tabular-nums">{r.kingCount} <span className="text-[12px] text-white/50">({Math.round((r.kingSeconds / 60) * 10) / 10} min · {Math.round((r.kingCount / Math.max(1, audioKingTotal)) * 100)} %)</span></span>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </>
          )}
        </section>

        <section aria-label="Pasos" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Qué hacen {days} días</h2>
          <ol className="space-y-1.5">
            {funnel.map(([label, n]) => (
              <li key={label} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[.03] px-4 py-3">
                <span className="text-[16px]">{label}</span>
                <span className="text-[22px] font-bold tabular-nums">{n}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="Compartir y redes" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Compartir y redes</h2>
          <p className="mb-2 text-[13px] text-white/55">Pulsaciones de los botones de la portada: personas distintas y total en {days} días.</p>
          <ul className="space-y-1.5">
            {([['Compartir por WhatsApp', 'compartir_wa_clic'], ['Ver un vídeo', 'video_ver'], ['Comentar en Instagram', 'video_ig_clic'], ['Seguir en Instagram', 'video_seguir_clic']] as const).map(([label, ev]) => (
              <li key={ev} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[.03] px-4 py-3">
                <span className="text-[16px]">{label}</span>
                <span className="text-right text-[14px] tabular-nums text-white/80"><strong className="text-[20px] text-white">{sum(ev, 'uniq')}</strong> personas · {sum(ev, 'total')} pulsaciones</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Apoyo voluntario: experimento" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Apoyo voluntario: qué titular funciona mejor</h2>
          <p className="mb-2 text-[13px] text-white/55">A: «¿Cuánto vale la ilusión de tu peque?» · B: «Para tu peque es gratis. Mantenerlo, no.» Cuenta visitas distintas que ven la tarjeta y las que pulsan «Colaborar». Con pocas visitas no se decide nada: espera a tener unos cientos por versión.</p>
          <ul className="space-y-1.5">
            {ab.map((r) => (
              <li key={r.v} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[.03] px-4 py-3">
                <span className="text-[16px]">Versión {r.v.toUpperCase()}</span>
                <span className="text-right text-[14px] tabular-nums text-white/80">{r.vistas} vistas · {r.clics} clics · <strong className="text-[18px] text-white">{r.pct === null ? '—' : `${r.pct.toFixed(1)} %`}</strong></span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Por día" className="mt-8">
          <h2 className="mb-2 text-[18px] font-semibold">Día a día</h2>
          <ul className="space-y-1">
            {[...list].reverse().map((d) => {
              const v = sum('landing', 'uniq', d);
              return (
                <li key={d} className="flex items-center gap-3 px-1 py-1 text-[15px]">
                  <span className="w-12 tabular-nums text-white/60">{d.slice(5)}</span>
                  <span className="w-8 text-right text-[17px] font-bold tabular-nums">{v}</span>
                  <span aria-hidden className="h-2 rounded bg-[#f6d77a]" style={{ width: `${Math.max(v ? 4 : 0, (v / maxDay) * 60)}%` }} />
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-label="Enlaces para redes" className="mt-8">
          <h2 className="mb-1 text-[18px] font-semibold">Enlaces con seguimiento</h2>
          <p className="mb-2 text-[12.5px] text-white/50">Pon cada uno en la bio o en el enlace de su red y aquí verás cuánta gente llega de cada sitio.</p>
          <ul className="space-y-1.5 text-[13.5px]">
            {links.map(([name, s]) => (
              <li key={s} className="flex flex-wrap gap-x-3 rounded-xl border border-white/10 bg-white/[.03] px-3 py-2"><span className="w-32 text-white/60">{name}</span><code className="break-all select-all">{`${site}/?src=${s}`}</code></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

/** Pico de gente conectada por día, con la hora y los países en ese pico (cada 5 minutos se guarda una cifra). Hora de Madrid. */
async function GenteConectada({ list, desde }: { list: string[]; desde: string }) {
  const historial = await historialDesde(desde);
  const hora = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' });
  // Por franja: total y desglose por país.
  const porFranja = new Map<string, { total: number; paises: Map<string, number> }>();
  for (const f of historial) {
    const cur = porFranja.get(f.franja) ?? { total: 0, paises: new Map<string, number>() };
    cur.total += f.personas;
    if (f.pais) cur.paises.set(f.pais, f.personas);
    porFranja.set(f.franja, cur);
  }
  // Por día: la franja con más gente.
  const porDia = new Map<string, { max: number; cuando: string; paises: Map<string, number> }>();
  for (const [franja, v] of porFranja) {
    const d = madridDay(new Date(franja));
    const cur = porDia.get(d);
    if (!cur || v.total > cur.max) porDia.set(d, { max: v.total, cuando: hora.format(new Date(franja)), paises: v.paises });
  }
  return (
    <section aria-label="Gente conectada a la vez" className="mt-8">
      <h2 className="mb-1 text-[18px] font-semibold">Gente conectada a la vez</h2>
      <p className="mb-2 text-[12.5px] text-white/50">Cada 5 minutos se guarda cuántas familias hay en la web y de qué país. Aquí, el pico de cada día, a qué hora y desde dónde. Solo cuenta desde que se activó.</p>
      {porDia.size === 0 ? (
        <p className="text-[13px] text-white/60">Todavía no hay datos.</p>
      ) : (
        <table className="w-full text-[13.5px]">
          <thead><tr className="text-left text-white/50"><th className="py-1">Día</th><th className="py-1">Pico</th><th className="py-1">Hora</th><th className="py-1">Desde</th></tr></thead>
          <tbody>
            {[...list].reverse().filter((d) => porDia.has(d)).map((d) => {
              const v = porDia.get(d)!;
              const paises = [...v.paises].sort((a, b) => b[1] - a[1]).map(([p, n]) => `${p.toUpperCase()} ${n}`).join(' · ') || '—';
              return (
                <tr key={d} className="border-t border-white/10"><td className="py-1">{d}</td><td className="py-1 font-semibold">{v.max}</td><td className="py-1">{v.cuando}</td><td className="py-1">{paises}</td></tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
