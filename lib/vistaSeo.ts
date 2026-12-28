/**
 * Medición de las superficies SEO (landings de personaje y guías): qué página
 * se ha visto y de dónde venía la visita. Funciones puras, sin efectos y sin
 * nada de servidor: las usa el cliente `VistaTracker` al montar la página y se
 * prueban tal cual en tests/unit/vista-seo.test.ts.
 *
 * El detalle de un evento viaja como `src` de metrics_daily, que solo admite
 * ^[a-z0-9_]{1,20}$ (minúsculas, dígitos y «_», máximo 20): lo que no cumple
 * ese formato se descarta EN SILENCIO en la base de datos. De ahí el saneo de
 * aquí: es la primera barrera, y /api/evento pone la segunda con el mismo
 * formato.
 */

/** El formato que exige metrics_daily.src. */
const SRC_FORMAT = /^[a-z0-9_]{1,20}$/;

/**
 * Hash corto y estable (djb2 en base 36) para desambiguar al recortar: dos
 * páginas largas que comparten los 20 primeros caracteres (p. ej.
 * «alternativa-videollamada» y «alternativa-videollamada-reyes») no pueden
 * acabar en el mismo detalle o sus visitas se mezclarían para siempre.
 */
function hashCorto(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36).padStart(4, '0').slice(-4);
}

/**
 * Convierte el id de una landing o guía («rey-melchor», «carta-reyes»,
 * «nombres-elfo») en un detalle válido para metrics_daily: sin acentos, en
 * minúsculas y con «_» en vez de guiones. Los ids de más de 20 caracteres se
 * recortan a 15 y llevan el hash del id completo detrás, para no mezclar
 * páginas distintas. Sin id reconocible, «otra».
 */
export function paginaSegura(id: string): string {
  const base = (id ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  if (!base) return 'otra';
  if (base.length <= 20) return base;
  const head = base.slice(0, 15).replace(/_+$/g, '');
  return `${head}_${hashCorto(base)}`;
}

/** Los enlaces de «compartir» llevan ?utm_source=…: se traducen al mismo vocabulario de orígenes que usa el servidor (UTM_SRC de lib/metrics). */
const UTM_SRC: Record<string, string> = { whatsapp: 'wa', facebook: 'fb', x: 'x', telegram: 'tg', pinterest: 'pin', native: 'compartido', copy: 'compartido', app: 'app', pequeplanmadrid: 'pequeplanmadrid', pequeplan: 'pequeplanmadrid', chatgpt: 'chatgpt' };

/**
 * Traduce un utm_source al vocabulario de orígenes, igual que utmSourceOf en
 * el servidor: los conocidos usan UTM_SRC y cualquier otro (prensa,
 * newsletters, socios) se registra saneado con su propio nombre. Si el valor
 * lleva dominio («chatgpt.com»), manda la primera etiqueta («chatgpt»). El
 * resultado siempre cumple el formato de metrics_daily.
 */
function utmSourceOfClient(utmParam?: string | null): string | undefined {
  const raw = (utmParam ?? '').trim().toLowerCase();
  if (!raw) return undefined;
  if (UTM_SRC[raw]) return UTM_SRC[raw];
  const first = raw.split('.')[0]!;
  if (UTM_SRC[first]) return UTM_SRC[first];
  const clean = first.replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 20);
  return clean || undefined;
}

/** Sitios de los que puede venir una visita, con su código (espejo de SOURCES en lib/metrics). */
const HOST_SOURCES: [RegExp, string][] = [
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

/** Navegadores internos de las redes: dicen de dónde viene la visita aunque el enlace no lleve ?src= ni referer (espejo de APPS en lib/metrics). */
const APP_SOURCES: [RegExp, string][] = [
  [/musical_ly|bytedancewebview|tiktok|trill_/i, 'tt'],
  [/instagram/i, 'ig'],
  [/fban|fbav|fb_iab|fbios/i, 'fb'],
];

/**
 * Origen de la visita a una landing o guía, leído en el navegador (que es
 * quien conoce la URL con la que se ha aterrizado): el mismo cálculo que
 * entrySource hace en el servidor para la portada, /crear o /prensa.
 * Precedencia: ?src= válido (o el utm_source traducido, si no hay src) → la
 * app de la red si es su navegador interno → el sitio del que viene («web» si
 * es la propia web) → «directo».
 */
export function origenEntradaCliente(search: string, referrer: string, ua: string, ownHost: string): string {
  let srcParam: string | null = null;
  let utmParam: string | null = null;
  try {
    const q = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
    srcParam = q.get('src');
    utmParam = q.get('utm_source');
  } catch { /* query irrecuperable: se sigue sin parámetros */ }
  const effective = srcParam || utmSourceOfClient(utmParam);
  const p = (effective ?? '').toLowerCase();
  if (SRC_FORMAT.test(p)) return p;
  if (ua) for (const [re, name] of APP_SOURCES) if (re.test(ua)) return name;
  if (referrer) {
    try {
      const host = new URL(referrer).hostname;
      // Navegar dentro de la propia web no es un origen (igual que en el servidor).
      if (ownHost && (host === ownHost || host.replace(/^www\./, '') === ownHost.replace(/^www\./, ''))) return 'web';
      for (const [re, name] of HOST_SOURCES) if (re.test(host)) return name;
      return 'otra_web';
    } catch { /* referer raro */ }
  }
  return 'directo';
}
