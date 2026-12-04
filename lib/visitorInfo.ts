import 'server-only';

/**
 * Datos agregados de la visita para saber «quién» entra, sin identificar a nadie: tipo de dispositivo, sistema, navegador, idioma
 * y, si el hosting la da, país y ciudad (aproximados). Nunca se guarda la IP ni el texto del navegador; solo una etiqueta corta
 * que se suma a un contador por día (`metrics_daily`, eventos `vis_*`). Sin cookies, sin terceros.
 */
export const VISIT_EVENTS = ['vis_disp', 'vis_so', 'vis_nav', 'vis_idioma', 'vis_pais', 'vis_ciudad'] as const;
export type VisitEvent = (typeof VISIT_EVENTS)[number];

export interface VisitInfo {
  vis_disp: string;
  vis_so: string;
  vis_nav: string;
  vis_idioma: string;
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

/** País (ISO) y ciudad, solo si el hosting o la CDN los añaden como cabecera. Si no hay cabecera, no se inventa nada. */
export function placeOf(h: Hdr): { pais?: string; ciudad?: string } {
  const pais = (h.get('cf-ipcountry') ?? h.get('x-vercel-ip-country') ?? h.get('x-country-code') ?? h.get('cloudfront-viewer-country') ?? '').trim();
  const rawCity = h.get('cf-ipcity') ?? h.get('x-vercel-ip-city') ?? h.get('x-city') ?? '';
  let city = rawCity;
  try { city = decodeURIComponent(rawCity); } catch { /* ya venía en claro */ }
  const out: { pais?: string; ciudad?: string } = {};
  if (/^[A-Za-z]{2}$/.test(pais) && pais.toUpperCase() !== 'XX' && pais.toUpperCase() !== 'T1') out.pais = pais.toLowerCase();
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
  if (pais) info.vis_pais = pais;
  if (ciudad) info.vis_ciudad = ciudad;
  return info;
}
