import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { absUrl, breadcrumbLd, graphLd, SITE_NAME } from '@/lib/seo';

const TITLE = 'Cartas, ideas y guías de Navidad';
const DESCRIPTION = 'Todos los recursos de Línea Mágica: cartas de Papá Noel, los Reyes, el elfo y el Ratoncito Pérez para copiar, ideas del elfo travieso y guías.';
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/recursos' },
  openGraph: { type: 'website', siteName: 'Línea Mágica', locale: 'es_ES', title: TITLE, description: DESCRIPTION, url: '/recursos' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/** Índice de todas las páginas de recursos, por tema. Enlazado desde el pie de la portada y de las landings. */
const GRUPOS: { h: string; items: [string, string][] }[] = [
  {
    // La marca primero: quien llega buscando «Línea Mágica» encuentra la portada, qué es y cómo funciona
    // antes que el catálogo, y el enlazado interno refuerza la entidad frente a homónimos.
    h: 'Línea Mágica',
    items: [
      ['/', 'Línea Mágica: Papá Noel, los Reyes, el elfo travieso y el Ratoncito Pérez escriben a tu peque'],
      ['/sobre-linea-magica', 'Qué es Línea Mágica y qué no es'],
      ['/guia', 'Guía para padres: cómo funciona, qué ve tu peque y qué datos se guardan'],
      ['/seres-magicos', 'Todos los seres mágicos que escriben en Línea Mágica'],
    ],
  },
  {
    h: 'Elfo travieso',
    items: [
      ['/ideas-elfo', 'Las 24 trastadas del elfo travieso, una por noche'],
      ['/ideas-elfo/sin-tiempo', '15 trastadas exprés para cuando no hay tiempo'],
      ['/carta-elfo-travieso', 'Cartas del elfo travieso: llegada, bienvenida y despedida'],
      ['/nombres-elfo-travieso', 'Nombres para el elfo travieso: 60 ideas'],
      ['/diario-de-chispa', 'Diario de Chispa: lo que hizo el elfo cada noche'],
      ['/mensajes-elfo-travieso', 'Mensajes del elfo travieso para dejar cada mañana'],
      ['/chat-elfo-navidad', 'Chat con el elfo travieso'],
    ],
  },
  {
    h: 'Papá Noel',
    items: [
      ['/como-escribir-carta-papa-noel', 'Cómo escribir la carta a Papá Noel, con ejemplos por edad'],
      ['/carta-papa-noel', 'Cartas de Papá Noel para copiar (respuesta a su carta y más)'],
      ['/renos-de-papa-noel', 'Los renos de Papá Noel: nombres y dónde vive'],
      ['/polo-norte', 'Rincones del Polo Norte: chistes, adivinanzas y el mapa'],
      ['/audio-papa-noel-personalizado', 'Audio de Papá Noel personalizado con su nombre'],
      ['/alternativa-videollamada-papa-noel', '¿Videollamada con Papá Noel o chat controlado por la familia?'],
      ['/chat-papa-noel', 'Chat con Papá Noel'],
    ],
  },
  {
    h: 'Reyes Magos',
    items: [
      ['/como-escribir-carta-reyes-magos', 'Cómo escribir la carta a los Reyes Magos, con ejemplos por edad'],
      ['/carta-reyes-magos', 'Cartas de los Reyes Magos para copiar'],
      ['/historia-reyes-magos', 'La historia de los Reyes Magos contada para niños'],
      ['/mensaje-reyes-magos-personalizado', 'Mensaje de los Reyes Magos personalizado con su nombre'],
      ['/chat-reyes-magos', 'Chat con los Reyes Magos'],
      ['/chat-rey-melchor', 'Chat con el Rey Melchor'],
      ['/chat-rey-gaspar', 'Chat con el Rey Gaspar'],
      ['/chat-rey-baltasar', 'Chat con el Rey Baltasar'],
      ['/cuenta-atras-reyes-magos', 'Cuántos días faltan para los Reyes Magos'],
    ],
  },
  {
    h: 'Ratoncito Pérez',
    items: [
      ['/carta-ratoncito-perez', 'Cartas del Ratoncito Pérez: primer diente, último diente y más'],
      ['/cuanto-deja-el-ratoncito-perez', 'Cuánto deja el Ratoncito Pérez por un diente'],
      ['/cuento-ratoncito-perez', 'El cuento del Ratoncito Pérez, resumido'],
      ['/chat-ratoncito-perez', 'Chat con el Ratoncito Pérez'],
    ],
  },
  {
    h: 'Tradiciones de cada región',
    items: [
      ['/chat-olentzero', 'Olentzero (País Vasco y Navarra): chat'],
      ['/carta-olentzero', 'Cartas de Olentzero para copiar'],
      ['/chat-tio-de-nadal', 'Tió de Nadal (Cataluña): chat'],
      ['/carta-tio-de-nadal', 'Cartas del Tió de Nadal para copiar'],
      ['/chat-apalpador', 'Apalpador (Galicia): chat'],
      ['/carta-apalpador', 'Cartas del Apalpador para copiar'],
    ],
  },
];

export default function RecursosPage() {
  const all = GRUPOS.flatMap((g) => g.items);
  const ld = graphLd(
    {
      '@type': 'CollectionPage', '@id': `${absUrl('/recursos')}#page`, url: absUrl('/recursos'), name: TITLE, description: DESCRIPTION, inLanguage: 'es-ES',
      isPartOf: { '@id': `${absUrl('/')}#web` },
      mainEntity: { '@type': 'ItemList', itemListElement: all.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(href), name })) },
    },
    breadcrumbLd('/recursos', [{ name: SITE_NAME, path: '/' }, { name: 'Recursos', path: '/recursos' }]),
  );
  return (
    <div data-scroll-root lang="es" className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <JsonLd data={ld} />
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-6 lg:max-w-3xl lg:pt-12">
        <nav aria-label="Migas de pan" className="mb-4 text-[13px] text-[#fff6dc]/60">
          <Link href="/" className="underline underline-offset-2">{SITE_NAME}</Link> <span aria-hidden>›</span> <span>Recursos</span>
        </nav>
        <header className="text-center">
          <h1 className="font-serif text-[31px] leading-tight lg:text-[42px]">Cartas, ideas y guías de Navidad para familias</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#fff6dc]/80">Todo lo que hemos preparado para que la Navidad, los Reyes y el Ratoncito Pérez sean más fáciles en casa: cartas para copiar, ideas del elfo travieso y guías con la historia de cada personaje. Es gratis y no hace falta registrarse.</p>
        </header>
        {GRUPOS.map((g, i) => (
          <section key={g.h} aria-labelledby={`g${i}`} className="mt-9">
            <h2 id={`g${i}`} className="mb-2 font-serif text-[24px] text-[#f6d77a]">{g.h}</h2>
            <ul className="space-y-1.5 text-[15.5px]">
              {g.items.map(([href, label]) => <li key={href}><Link href={href} className="underline underline-offset-2">{label}</Link></li>)}
            </ul>
          </section>
        ))}
        <footer className="mt-10 border-t border-white/10 pt-5 text-center text-[12.5px] text-[#fff6dc]/45">
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            <Link href="/" className="underline-offset-2 hover:underline">Inicio</Link>
            <Link href="/guia" className="underline-offset-2 hover:underline">Cómo funciona</Link>
            <Link href="/terminos" className="underline-offset-2 hover:underline">Condiciones de uso</Link>
          </nav>
        </footer>
      </div>
    </div>
  );
}
