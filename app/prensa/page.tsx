import type { Metadata } from 'next';
import { GuidePage } from '@/components/seo/GuidePage';
import { trackEntry } from '@/lib/metrics';

export const dynamic = 'force-dynamic';
import type { Guide } from '@/lib/seoGuides';

const G: Guide = {
  id: 'prensa',
  path: '/prensa',
  short: 'Prensa',
  title: 'Prensa: reportajes sobre Línea Mágica',
  description: 'Reportajes y colaboraciones sobre Línea Mágica en medios de planes en familia: qué han publicado sobre el proyecto, con enlace a cada reportaje.',
  h1: 'Han hablado de Línea Mágica',
  lead: 'Línea Mágica es un proyecto personal: un chat privado donde Papá Noel, los Reyes Magos, el elfo travieso y el Ratoncito Pérez escriben a cada peque por su nombre, con los mensajes que escribe y controla su familia. Estos medios han publicado sobre el proyecto; aquí está cada reportaje, con su enlace.',
  characterId: 'reyes_magos',
  ctaLabel: 'Crear el portal de mi peque',
  mediosStrip: true,
  portfolioBlock: true,
  published: '2026-12-21',
  publishedLabel: '21 de diciembre de 2026',
  modified: '2026-12-31',
  modifiedLabel: '31 de diciembre de 2026',
  sections: [
    {
      h2: 'Peque Plan Madrid — 18 de diciembre de 2026',
      paras: [
        'El primer reportaje: «Chat gratis con Papá Noel y los Reyes Magos». Peque Plan Madrid explica que aquí no es el niño quien escribe una carta, sino que es el personaje quien le escribe a él, llamándole por su nombre, y que la conversación la prepara y la controla la familia desde su panel. También cuenta las 24 ideas de trastadas del elfo travieso y que los dos primeros seres mágicos de cada peque son gratis.',
      ],
    },
    {
      h2: 'Planazo Murcia y Planazo Costa Blanca — 20 de diciembre de 2026',
      paras: [
        'Planazo publicó la ficha de Línea Mágica en su agenda de planes en Murcia y en Costa Blanca: chat privado con los Reyes Magos desde un enlace, sin cuentas ni descargas, con la familia escribiendo y aprobando cada mensaje. Su mascota Plani presenta el plan en ambas webs, y la ficha sigue en su agenda hasta el 5 de enero.',
      ],
    },
    {
      h2: 'La Diversiva (Málaga) — 21 de diciembre de 2026',
      paras: [
        'Con el titular «Los Reyes Magos pueden escribirle a tu peque y tener una conversación», La Diversiva cuenta cómo Melchor, Gaspar y Baltasar pueden escribir antes de la noche del 5 de enero mencionando lo que el peque ha pedido o una anécdota que solo sabe la familia. Destaca que ningún mensaje llega al peque sin pasar antes por un adulto, y que también están el Olentzero, el Tió de Nadal, el Apalpador y el Ratoncito Pérez.',
      ],
    },
    {
      h2: 'Peques Planes Badajoz — 24 de diciembre de 2026',
      paras: [
        'La cuenta extremeña de planes en familia contó el chat de los Reyes en su Instagram con un cartel diseñado por ellas mismas: los peques escribiendo a su ser mágico favorito, los dos primeros gratis y sin registro ni descargas.',
      ],
    },
    {
      h2: 'Colaboraciones',
      paras: [
        'Además de los reportajes, hay medios y proyectos que colaboran difundiendo Línea Mágica sin publicar un reportaje. Los cuento aquí tal cual, para que se sepa qué es cada cosa:',
        'Pequeplanes: prueba comercial por clics. Su banner de Reyes lleva a esta web y solo pago por las visitas reales que llegan desde España, con un tope acordado; ni es un reportaje ni pretende parecerlo.',
        'Sortir amb Nens: el medio catalán de planes en familia comparte el chat del Tió de Nadal en su Instagram, para que las familias catalanas lo descubran antes de la noche del 24.',
        'Agenda Navarra (Plan N): la agenda de planes de Navarra publicó la ficha del chat del Olentzero la víspera de Nochebuena, gratis, para que las familias navarras lo descubrieran justo a tiempo.',
        'Bilbao Planes y Ocio: la agenda de planes de Bilbao publicó la ficha del chat del Olentzero para la noche de Nochebuena, gratis, dentro de su agenda de planes con niños, y el 26 de diciembre sumó el evento de los Reyes Magos, que queda en su agenda hasta el 6 de enero.',
        'Piturda: la agenda de eventos y ocio de Jaén publicó el evento «Los Reyes Magos escriben a tu peque por chat» para el 5 de enero, gratis, dentro de su agenda de planes en familia.',
        'Mi Mundo Plan Peques: la cuenta madrileña de planes con peques abrió el portal de los Reyes para su peque y el 29 de diciembre lo compartió en una historia de su Instagram, enseñando el aviso del mensaje de los Reyes y mencionando a Línea Mágica ante su comunidad.',
      ],
    },
    {
      h2: 'Para medios y blogs',
      paras: [
        'Si quieres contar Línea Mágica en tu medio, escríbeme a hola@lineamagica.es: te paso fotos de los personajes, los datos del proyecto y acceso completo para que lo pruebes con tu familia antes de escribir una línea. Sin compromiso.',
        'Y si necesitas una descripción breve del proyecto para citarla tal cual, esta es la oficial: Línea Mágica (www.lineamagica.es): servicio online español con el que Papá Noel, los Reyes Magos y el Ratoncito Pérez escriben y hablan por voz con los niños, con los mensajes controlados por sus padres.',
      ],
    },
  ],
  faq: [
    { q: '¿Qué medios han hablado de Línea Mágica?', a: 'Peque Plan Madrid (18 de diciembre de 2026), Planazo Murcia y Planazo Costa Blanca (20 de diciembre de 2026), La Diversiva (21 de diciembre de 2026), Sortir amb Nens, Agenda Navarra, Bilbao Planes y Ocio, Peques Planes Badajoz (24 de diciembre de 2026) y la Agenda de Piturda. Cada publicación está enlazada en esta página.' },
    { q: '¿Los reportajes son publicidad pagada?', a: 'Peque Plan Madrid y La Diversiva son colaboraciones comerciales y así consta en sus páginas. La ficha de Planazo es una colaboración gratuita entre los dos proyectos. Pequeplanes es una prueba comercial por clics, Sortir amb Nens comparte el Tió de forma gratuita y Agenda Navarra publicó gratis la ficha del Olentzero en su agenda; Bilbao Planes y Ocio, también gratis, la del Olentzero y el evento de los Reyes Magos en la suya; y la Agenda de Piturda publicó gratis en la suya el evento de los Reyes Magos.' },
    { q: '¿Puedo publicar un reportaje sobre Línea Mágica?', a: 'Sí. Escribe a hola@lineamagica.es y te paso material, fotos y acceso completo para probarlo. Línea Mágica es un proyecto personal, sin empresa detrás.' },
  ],
  links: [
    { href: 'https://www.pequeplanmadrid.es/noticias/especial-navidad-chat-gratis-con-papa-noel-y-los-reyes-magos-descubre-la-magia-de-hablar-con-ellos-esta-navidad-9265.aspx', label: 'El reportaje de Peque Plan Madrid' },
    { href: 'https://planazomurcia.com/linea-magica-reyes/', label: 'La ficha de Planazo Murcia' },
    { href: 'https://planazocostablanca.com/linea-magica-reyes/', label: 'La ficha de Planazo Costa Blanca' },
    { href: 'https://ladiversiva.com/los-reyes-magos-pueden-escribirle-a-tu-peque-y-tener-una-conversacion/', label: 'La noticia de La Diversiva' },
    { href: 'https://pequeplanes.com/', label: 'Pequeplanes' },
    { href: 'https://sortirambnens.cat/', label: 'Sortir amb Nens' },
    { href: 'https://agendanavarra.com/eventos/olentzero-ya-puede-escribir-a-los-peques-por-chat-3095', label: 'La ficha de Agenda Navarra' },
    { href: 'https://bilbao.planesyocio.com/event/88d858fd-0a0d-4825-93ce-4587ce603adc', label: 'La ficha de Bilbao Planes y Ocio' },
    { href: 'https://bilbao.planesyocio.com/event/53ad1561-9852-492f-af14-146760285333', label: 'El evento de los Reyes Magos en Bilbao Planes y Ocio' },
    { href: 'https://piturda.com/evento/los-reyes-magos-escriben-a-tu-peque-por-chat-en-casa/', label: 'El evento en la Agenda de Piturda' },
    { href: 'https://www.instagram.com/pequesplanesbadajoz/', label: 'Peques Planes Badajoz (Instagram)' },
    { href: 'https://www.instagram.com/mimundoplanpeques', label: 'Mi Mundo Plan Peques (Instagram)' },
    { href: '/hablar-con-los-reyes-magos', label: 'Hablar con los Reyes Magos por chat' },
    { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez, para cuando se cae un diente' },
    { href: '/sobre-linea-magica', label: 'Qué es Línea Mágica y qué no es' },
  ],
};

export const metadata: Metadata = {
  title: G.title,
  description: G.description,
  alternates: { canonical: G.path },
  openGraph: { type: 'article', siteName: 'Línea Mágica', locale: 'es_ES', title: G.title, description: G.description, url: G.path },
  twitter: { card: 'summary_large_image', title: G.title, description: G.description },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ src?: string; utm_source?: string }> }) {
  const sp = await searchParams;
  await trackEntry('prensa_vista', sp.src, sp.utm_source);
  return <GuidePage guide={G} />;
}
