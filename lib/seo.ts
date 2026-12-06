import { paymentsEnabled } from '@/lib/billing';
import { getSiteUrl } from '@/lib/site';

export const SITE_NAME = 'Línea Mágica';

/** Última revisión de fondo de los contenidos informativos (guías, noches del elfo). Subir solo cuando cambie de verdad el texto. */
export const CONTENT_UPDATED = '2026-12-06';
export const CONTENT_UPDATED_LABEL = '6 de diciembre de 2026';

/** URL absoluta y canónica de una ruta del sitio (siempre sobre el dominio público configurado). */
export const absUrl = (path = '/') => `${getSiteUrl()}${path === '/' ? '' : path}`;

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
