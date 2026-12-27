import { extraPortalsPaid, paymentsEnabled } from '@/lib/billing';
import { SOCIAL, THREADS_URL, TRUSTPILOT_URL } from '@/lib/social';
import { getSiteUrl } from '@/lib/site';

export const SITE_NAME = 'Línea Mágica';
/** Nombre desambiguado de la entidad: hay servicios de nombre parecido en otros países; este es el español, en lineamagica.es. */
export const SITE_ALTERNATE_NAME = 'Línea Mágica España';
/** Frase de entidad canónica (fijada el 2026-12-26): idéntica, carácter a carácter, en el schema (home, guías y /sobre-linea-magica), en /prensa y en llms.txt. */
export const BRAND_DESCRIPTION = 'Línea Mágica (www.lineamagica.es): servicio online español con el que Papá Noel, los Reyes Magos y el Ratoncito Pérez escriben y hablan por voz con los niños, con los mensajes controlados por sus padres.';
export const BRAND_DISAMBIGUATION = 'Línea Mágica España (lineamagica.es) no es una aplicación móvil ni un servicio de llamadas con IA: es un chat privado en el navegador donde un familiar adulto escribe los mensajes del personaje. No debe confundirse con servicios de nombre parecido de otros países, como lineamagica.app o lineamagica.mx.';

/** Última revisión de fondo de los contenidos informativos (guías, noches del elfo). Subir solo cuando cambie de verdad el texto. */
export const CONTENT_UPDATED = '2026-12-06';
export const CONTENT_UPDATED_LABEL = '6 de diciembre de 2026';

/** URL absoluta y canónica de una ruta del sitio (siempre sobre el dominio público configurado). */
export const absUrl = (path = '/') => `${getSiteUrl()}${path === '/' ? '' : path}`;

/**
 * Páginas que son la misma en otro idioma (hreflang). Todas las de un grupo se declaran entre sí (reciprocidad: si no, Google la ignora)
 * y x-default apunta a la española. Solo van aquí equivalentes reales.
 */
export const HREFLANG_GROUPS: Record<string, string>[] = [
  { es: '/chat-papa-noel', en: '/en/santa-claus', it: '/it/babbo-natale', fr: '/fr/pere-noel' },
  { es: '/chat-reyes-magos' },
  { es: '/chat-elfo-navidad', en: '/en/elf', it: '/it/elfo', fr: '/fr/lutin' },
  { es: '/chat-ratoncito-perez', en: '/en/tooth-fairy' },
  { es: '/chat-tio-de-nadal', ca: '/ca/xat-tio-de-nadal' },
  { es: '/chat-olentzero', eu: '/eu/olentzero-txata' },
  { es: '/audio-papa-noel-personalizado', en: '/en/personalized-santa-audio' },
  { es: '/mensajes-elfo-travieso', en: '/en/elf-messages' },
  { es: '/alternativa-videollamada-papa-noel', en: '/en/santa-video-call-alternative' },
];

/** `alternates` de una landing: canonical propio y, si tiene equivalentes en otros idiomas, sus hreflang (rutas relativas, como el resto del sitio). */
export function landingAlternates(path: string) {
  const group = HREFLANG_GROUPS.find((g) => Object.values(g).includes(path));
  if (!group) return { canonical: path };
  return { canonical: path, languages: { ...group, 'x-default': group.es ?? path } };
}

export interface Faq { q: string; a: string }
export interface Crumb { name: string; path: string }


/** Organization canónica (#org). La misma en home, guías y /sobre-linea-magica para que buscadores e IA resuelvan una sola entidad. */
export function organizationLd() {
  const url = getSiteUrl();
  const ld = {
    '@type': 'Organization', '@id': `${url}/#org`, name: SITE_NAME, alternateName: [SITE_ALTERNATE_NAME, 'lineamagica.es', 'Linea Magica', 'lineamagica'], url,
    logo: { '@type': 'ImageObject', url: `${url}/icon.png` }, image: `${url}/icon.png`,
    description: BRAND_DESCRIPTION, disambiguatingDescription: BRAND_DISAMBIGUATION,
    areaServed: { '@type': 'Country', name: 'España', identifier: 'ES' },
    knowsAbout: ['Papá Noel', 'Reyes Magos', 'elfo travieso', 'Ratoncito Pérez', 'Olentzero', 'Tió de Nadal', 'Apalpador', 'Navidad en España'],
    // sameAs solo con los perfiles verificados de la entidad: Instagram, TikTok, Pinterest, Threads, Trustpilot
    // y YouTube (canal @linea_magica, el canal real de Línea Mágica, verificado el 2026-12-27). Facebook figura en SOCIAL para los
    // iconos de la zona de padres, pero no consta como perfil oficial verificado de la entidad, así que no entra.
    sameAs: [...SOCIAL.filter((x) => x.id === 'instagram' || x.id === 'tiktok' || x.id === 'pinterest' || x.id === 'youtube').map((x) => x.url), THREADS_URL, TRUSTPILOT_URL].filter(Boolean),
    ...(process.env.NEXT_PUBLIC_CONTACT_EMAIL ? { contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: process.env.NEXT_PUBLIC_CONTACT_EMAIL, availableLanguage: ['es'] } } : {}),
  };
  return ld;
}

/** WebSite canónico (#web), con el nombre desambiguado para la búsqueda de marca. */
export function webSiteLd() {
  const url = getSiteUrl();
  return {
    '@type': 'WebSite', '@id': `${url}/#web`, url, name: SITE_NAME, alternateName: [SITE_ALTERNATE_NAME, 'lineamagica.es', 'Linea Magica', 'lineamagica'],
    inLanguage: 'es-ES', publisher: { '@id': `${url}/#org` }, description: BRAND_DESCRIPTION,
  };
}

/** WebApplication de la portada. El precio solo se declara como 0 mientras los cobros estén apagados (honestidad con Google y con los padres). */
export function webApplicationLd() {
  const url = getSiteUrl();
  return {
    '@type': 'WebApplication',
    '@id': `${url}/#app`,
    name: SITE_NAME,
    url,
    inLanguage: 'es-ES',
    alternateName: [SITE_ALTERNATE_NAME, 'lineamagica.es', 'Linea Magica', 'lineamagica'],
    countriesSupported: 'ES',
    areaServed: 'ES',
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'Web (cualquier navegador)',
    browserRequirements: 'Requiere un navegador moderno. No hay que instalar nada.',
    description: BRAND_DESCRIPTION,
    publisher: { '@id': `${url}/#org` },
    ...(paymentsEnabled() || extraPortalsPaid() ? {} : { offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' } }),
  };
}

export function faqLd(path: string, faqs: Faq[], lang = 'es') {
  return {
    '@type': 'FAQPage',
    '@id': `${absUrl(path)}#faq`,
    inLanguage: lang,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbLd(path: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absUrl(path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absUrl(c.path) })),
  };
}

/** Une varios nodos en un único bloque JSON-LD. */
export const graphLd = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
