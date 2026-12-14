import 'server-only';
import { clientIp } from '@/lib/clientIp';
import { countryOf } from '@/lib/geoip';

/**
 * Datos agregados de la visita para saber «quién» entra, sin identificar a nadie: tipo de dispositivo, sistema, navegador, idioma
 * y, si el hosting la da, país y ciudad (aproximados). Nunca se guarda la IP ni el texto del navegador; solo una etiqueta corta
 * que se suma a un contador por día (`metrics_daily`, eventos `vis_*`). Sin cookies, sin terceros.
 */
export const VISIT_KEYS = ['disp', 'so', 'nav', 'idioma', 'region', 'pais', 'ciudad'] as const;
/** vis = visita a la portada · pc = portal creado · pa = el peque abre su portal. Mismas etiquetas, distinto momento. */
export const VISIT_PREFIXES = ['vis', 'pc', 'pa'] as const;
export type VisitPrefix = (typeof VISIT_PREFIXES)[number];
export type VisitEvent = `${VisitPrefix}_${(typeof VISIT_KEYS)[number]}`;
export const VISIT_EVENTS: VisitEvent[] = VISIT_PREFIXES.flatMap((p) => VISIT_KEYS.map((k) => `${p}_${k}` as VisitEvent));

export interface VisitInfo {
  vis_disp: string;
  vis_so: string;
  vis_nav: string;
  vis_idioma: string;
  /** Región del idioma del navegador (es-ES → «es», es-MX → «mx»): aproxima el país cuando el hosting no manda geolocalización. */
  vis_region?: string;
  vis_pais?: string;
  vis_ciudad?: string;
}

type Hdr = { get(name: string): string | null };

/** Etiqueta segura para la columna `src` (`^[a-z0-9_]{1,20}$`). */
export function slug(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 20);
}

export function deviceOf(ua: string): string {
  if (/ipad|tablet|kindle|silk|playbook/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua))) return 'tablet';
  if (/mobi|iphone|ipod|android|windows phone/i.test(ua)) return 'movil';
  return 'ordenador';
}

export function osOf(ua: string): string {
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
  if (/android/i.test(ua)) return 'android';
  if (/windows/i.test(ua)) return 'windows';
  if (/mac os x|macintosh/i.test(ua)) return 'macos';
  if (/cros/i.test(ua)) return 'chromeos';
  if (/linux/i.test(ua)) return 'linux';
  return 'otro';
}

export function browserOf(ua: string): string {
  if (/instagram/i.test(ua)) return 'app_instagram';
  if (/fban|fbav|fb_iab/i.test(ua)) return 'app_facebook';
  if (/musical_ly|bytedancewebview|tiktok/i.test(ua)) return 'app_tiktok';
  if (/edg(e|a|ios)?\//i.test(ua)) return 'edge';
  if (/opr\/|opera/i.test(ua)) return 'opera';
  if (/samsungbrowser/i.test(ua)) return 'samsung';
  if (/firefox|fxios/i.test(ua)) return 'firefox';
  if (/crios|chrome/i.test(ua)) return 'chrome';
  if (/safari/i.test(ua)) return 'safari';
  return 'otro';
}

/** Idioma preferido del navegador (primer código, p. ej. «es», «en», «it»). */
export function languageOf(acceptLanguage: string | null): string {
  const first = (acceptLanguage ?? '').split(',')[0]?.trim().split(/[-;]/)[0] ?? '';
  return /^[a-z]{2,3}$/i.test(first) ? first.toLowerCase() : 'desconocido';
}

/** Región del idioma preferido (es-ES → «es», es-MX → «mx», en-GB → «gb»). Sin región en la cabecera, nada. */
export function regionOf(acceptLanguage: string | null): string | undefined {
  const m = (acceptLanguage ?? '').split(',')[0]?.trim().match(/^[a-z]{2,3}-([a-z]{2})(?:[;-]|$)/i);
  return m ? m[1]!.toLowerCase() : undefined;
}

/** País (ISO) y ciudad: cabecera del hosting o CDN si la hay; si no, país por IP con DB-IP (sin ciudad). Nunca se guarda la IP. */
export function placeOf(h: Hdr): { pais?: string; ciudad?: string } {
  const pais = (h.get('cf-ipcountry') ?? h.get('x-vercel-ip-country') ?? h.get('x-country-code') ?? h.get('cloudfront-viewer-country') ?? '').trim();
  const rawCity = h.get('cf-ipcity') ?? h.get('x-vercel-ip-city') ?? h.get('x-city') ?? '';
  let city = rawCity;
  try { city = decodeURIComponent(rawCity); } catch { /* ya venía en claro */ }
  const out: { pais?: string; ciudad?: string } = {};
  if (/^[A-Za-z]{2}$/.test(pais) && pais.toUpperCase() !== 'XX' && pais.toUpperCase() !== 'T1') out.pais = pais.toLowerCase();
  // Sin cabecera del hosting: país de la IP con DB-IP (la IP no sale de aquí ni se guarda).
  else {
    const byIp = countryOf(clientIp(h));
    if (byIp) out.pais = byIp;
  }
  const c = slug(city);
  if (c) out.ciudad = c;
  return out;
}

export function visitInfo(h: Hdr, ua: string): VisitInfo {
  const { pais, ciudad } = placeOf(h);
  const info: VisitInfo = {
    vis_disp: deviceOf(ua),
    vis_so: osOf(ua),
    vis_nav: browserOf(ua),
    vis_idioma: languageOf(h.get('accept-language')),
  };
  const region = regionOf(h.get('accept-language'));
  if (region) info.vis_region = region;
  if (pais) info.vis_pais = pais;
  if (ciudad) info.vis_ciudad = ciudad;
  return info;
}
