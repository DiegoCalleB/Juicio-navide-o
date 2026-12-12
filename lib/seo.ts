import { paymentsEnabled } from '@/lib/billing';
import { getSiteUrl } from '@/lib/site';

export const SITE_NAME = 'Línea Mágica';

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

/** WebApplication de la portada. El precio solo se declara como 0 mientras los cobros estén apagados (honestidad con Google y con los padres). */
export function webApplicationLd() {
  const url = getSiteUrl();
  return {
    '@type': 'WebApplication',
    '@id': `${url}/#app`,
    name: SITE_NAME,
    url,
    inLanguage: 'es-ES',
    alternateName: 'Línea Mágica España',
    countriesSupported: 'ES',
    areaServed: 'ES',
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'Web (cualquier navegador)',
    browserRequirements: 'Requiere un navegador moderno. No hay que instalar nada.',
    description: 'Chat mágico y privado para niños: Papá Noel, los Reyes Magos, el Ratoncito Pérez y el elfo de Navidad escriben a tu peque por su nombre, en tiempo real, desde un enlace.',
    publisher: { '@id': `${url}/#org` },
    ...(paymentsEnabled() ? {} : { offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' } }),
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
