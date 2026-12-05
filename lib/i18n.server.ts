import 'server-only';
import { cookies, headers } from 'next/headers';
import { DEFAULT_LOCALE, LOCALE_COOKIE, localeFromAcceptLanguage, parseLocale, type Locale } from '@/lib/i18n';

/** Idioma de la petición: la preferencia elegida (cookie) y, si no hay, el idioma del navegador. */
export async function getRequestLocale(): Promise<Locale> {
  try {
    // Las rutas /en, /it y /fr declaran su idioma (lo pone el middleware): así <html lang> es correcto para los rastreadores.
    const byPath = parseLocale((await headers()).get('x-path-locale') ?? undefined);
    if (byPath) return byPath;
    // La cookie solo recuerda el español. Latinoamérica ya no se ofrece (las voces son de España): quien la tenía guardada
    // ve el castellano de España. Una cookie antigua de en/it/fr se ignora: esos idiomas tienen sus propias rutas (/en, /it, /fr),
    // y si no, una página en español saldría con <html lang="en"> y el navegador ofrecería «traducirla» (estropeándola).
    const chosen = parseLocale((await cookies()).get(LOCALE_COOKIE)?.value);
    if (chosen === 'es' || chosen === 'es-419') return 'es';
    return localeFromAcceptLanguage((await headers()).get('accept-language'));
  } catch {
    return DEFAULT_LOCALE;
  }
}
