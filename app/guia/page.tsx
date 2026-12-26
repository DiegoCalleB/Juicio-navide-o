import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { BRAND } from '@/lib/brand';
import { billingInfo } from '@/lib/billing';
import { JsonLd } from '@/components/seo/JsonLd';
import { absUrl, breadcrumbLd, faqLd, graphLd, organizationLd, SITE_NAME, webSiteLd } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
// Página pública de «cómo funciona» (indexable desde el 6-dic, con la REGLA DE ORO derogada): es la que buscan los padres y los asistentes de IA para saber qué es Línea Mágica.
const TITLE = 'Cómo funciona: guía para padres';
const DESCRIPTION = 'Cómo funciona en 5 pasos: abres el portal de tu peque, le das su enlace privado y escribes los mensajes del personaje. Privado y sin descargas.';
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/guia' },
  openGraph: { type: 'article', siteName: 'Línea Mágica', locale: 'es_ES', title: TITLE, description: DESCRIPTION, url: '/guia', images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/opengraph-image'] },
};

const PASOS: { n: string; t: string; d: string; extra?: string; imgs?: { src: string; alt: string; cap: string }[] }[] = [
  {
    n: '1',
    t: 'Abres el portal de tu peque',
    d: 'Tarda un minuto. Solo pides el nombre de pila de tu peque y eliges quién le escribe: Papá Noel, los Reyes Magos, el elfo travieso o el Ratoncito Pérez, y los de cada tierra, como el Olentzero, el Tió de Nadal o el Apalpador.',
    extra: 'Al terminar tienes dos cosas: el enlace de tu peque y tu panel, que es donde tú mandas.',
    imgs: [{ src: '/guia/1-nombre.webp', alt: 'Primer paso del formulario: el nombre de pila del peque', cap: 'Su nombre' }, { src: '/guia/2-personaje.webp', alt: 'Segundo paso: elegir al personaje', cap: 'Su personaje' }],
  },
  {
    n: '2',
    t: 'Le das su enlace privado',
    d: 'Es un enlace largo y secreto, solo suyo. Lo abre en su móvil o tablet y encuentra a su personaje esperándole: el sello se rompe y le saluda por su nombre.',
    extra: 'No hay cuentas, ni contraseñas, ni cámara. Quien no tenga el enlace no puede entrar.',
    imgs: [{ src: '/guia/3-portal-abierto.webp', alt: 'Pantalla de portal abierto, con el enlace del peque y el botón del panel', cap: 'Tu enlace y tu panel' }],
  },
  {
    n: '3',
    t: 'Tú escribes lo que le cuenta el personaje',
    d: 'Desde tu panel escribes los mensajes, con su nombre, sus gustos y sus anécdotas: su perro, su cole, lo que ha hecho esta semana. Tú decides qué le dices y cuándo le llega.',
    extra: 'Si vas con prisa, tienes mensajes ya preparados que puedes cambiar. También puedes programar uno para más tarde o para una hora especial.',
    imgs: [{ src: '/guia/4-panel.webp', alt: 'El panel: el mensaje del peque y la respuesta que escribes', cap: 'Tu panel' }],
  },
  {
    n: '4',
    t: 'Lo recibe como magia',
    d: 'Le llega por chat y, si quieres, con la voz del personaje. Para tu peque, Papá Noel o el elfo travieso le escriben de verdad.',
    extra: 'Los mensajes con voz son opcionales: los activas tú cuando quieras que suene el personaje.',
    imgs: [{ src: '/guia/5-chat.webp', alt: 'El chat del peque con la respuesta de Papá Noel', cap: 'Lo que ve el peque' }],
  },
  {
    n: '5',
    t: 'Podéis seguir conversando',
    d: 'Si tu peque contesta, escribe una pregunta o manda una foto, te llega a ti en el panel y le respondes cuando puedas, sin prisas.',
    extra: 'No hace falta estar pegado al móvil: el personaje también puede «tardar un poquito», que es muy de la magia.',
  },
];

const EXTRAS = [
  ['Modo sorpresa', 'Programas un mensaje especial con cuenta atrás, y tu peque lo ve llegar con una animación en su móvil.'],
  ['Fotos', 'Tu peque puede mandar una foto y tú contestar con otra. Las fotos se borran con la conversación.'],
  ['Cambia o cierra el portal', 'Puedes cambiar su enlace cuando quieras y pedir que se borre una conversación en cualquier momento.'],
];

const CONFIANZA = [
  ['Entra solo quien tú elijas', 'El enlace es privado, largo y aleatorio. No hay buscador ni perfiles: nadie puede encontrar a tu peque.'],
  ['Solo el nombre de pila', 'Nunca apellidos, direcciones, teléfonos ni ubicación.'],
  ['Sin cámara', 'No usa la cámara de tu peque ni graba vídeo suyo.'],
  ['Se borra solo', 'Las conversaciones, con sus fotos y audios, se eliminan a los 45 días o pasadas las fiestas.'],
];

const preguntas = (pagos: boolean, anual = false) => [
  ['¿Quién escribe los mensajes?', 'Tú. Lo haces desde tu panel, con tu estilo, y los dice el personaje. Solo lee el chat quien tenga su enlace privado.'],
  ['¿Tengo que estar delante todo el tiempo?', 'No. Puedes preparar mensajes, programarlos y contestar cuando puedas.'],
  ['¿Qué pasa si mi peque me pregunta algo difícil?', 'Tú lo ves antes de contestar. Tienes todo el tiempo que necesites para pensar la respuesta.'],
  ['¿Hace falta tarjeta para probarlo?', pagos ? 'No. La prueba es de 3 días y no se paga nada. Solo si quieres seguir después, eliges el Pase.' : 'No. Los dos primeros seres mágicos de tu peque son gratis y no hace falta tarjeta.'],
  ['¿Es una suscripción?', pagos ? 'No. Es un pago único y no hay nada que cancelar.' : anual ? 'No. Solo pagas si quieres que a tu peque le escriban más seres mágicos o abrirle el portal del Ratoncito Pérez: un pago único (el Pase anual, 12 meses), sin nada que cancelar.' : 'No. Solo pagas si quieres que a tu peque le escriban más seres mágicos: un pago único (el Pase de Navidad), sin nada que cancelar.'],
  ['¿Línea Mágica es una app?', 'No. Línea Mágica España (www.lineamagica.es) funciona en el navegador, sin descargas ni cuentas: tu peque entra con su enlace privado y tú escribes los mensajes desde tu panel. No es una llamada con IA.'],
  ['¿Para qué edades?', 'Pensado para peques que aún creen en la magia de la Navidad y de los Reyes. Tú conoces mejor que nadie qué le va a hacer ilusión a tu peque.'],
];

export default async function GuiaPage() {
  const billing = billingInfo();
  const cta = (
    <Link href="/crear" className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-6 text-[17px] font-extrabold text-[#2a0f4a] shadow-lg active:scale-[0.99]">
      Crear el portal de mi peque
    </Link>
  );
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <JsonLd data={graphLd(
        { '@type': 'HowTo', '@id': `${absUrl('/guia')}#howto`, name: 'Cómo funciona Línea Mágica', description: DESCRIPTION, inLanguage: 'es-ES', step: PASOS.map((p, i) => ({ '@type': 'HowToStep', position: i + 1, name: p.t, text: `${p.d}${p.extra ? ` ${p.extra}` : ''}` })) },
        organizationLd(),
        webSiteLd(),
        faqLd('/guia', preguntas(billing.enabled, billing.annual).map(([q, a]) => ({ q: q ?? '', a: a ?? '' }))),
        breadcrumbLd('/guia', [{ name: SITE_NAME, path: '/' }, { name: 'Cómo funciona', path: '/guia' }]),
      )} />
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-5 lg:max-w-3xl lg:pt-10">
        <nav className="mb-6 flex items-center justify-between">
          <Link href="/" className="min-h-10 rounded-full border border-white/15 px-3 py-2 text-[13px] font-semibold text-[#fff6dc]/80 active:scale-95">← Inicio</Link>
          <p className="flex items-center gap-2 font-serif text-[17px] text-[#f6d77a]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-128.png" width={32} height={32} alt="" className="size-8 rounded-full" />
            {BRAND}
          </p>
          <span className="w-16" />
        </nav>

        <header className="text-center">
          <h1 className="font-serif text-[30px] leading-tight text-[#fff6dc] lg:text-[44px]">Cómo funciona, paso a paso</h1>
          <p className="mx-auto mt-3 max-w-sm text-[15.5px] leading-snug text-[#fff6dc]/80">
            Tu peque recibe un chat mágico con su personaje favorito. Tú le das voz. Todo en 5 pasos y en menos de un minuto para empezar.
          </p>
          <div className="mx-auto mt-5 max-w-sm">{cta}</div>
          <p className="mt-2 text-[13px] text-[#fff6dc]/60">{billing.enabled ? '3 días gratis, sin tarjeta.' : 'Sus dos seres mágicos, gratis y sin tarjeta.'}</p>
        </header>

        <section aria-labelledby="pasos" className="mt-9">
          <h2 id="pasos" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">Los 5 pasos</h2>
          <ol className="space-y-3">
            {PASOS.map((p) => (
              <li key={p.n} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f6d77a] text-[18px] font-extrabold text-[#2a0f4a]">{p.n}</span>
                <span>
                  <span className="block text-[17px] font-bold">{p.t}</span>
                  <span className="mt-1 block text-[14.5px] leading-snug text-[#fff6dc]/85">{p.d}</span>
                  {p.extra && <span className="mt-1.5 block text-[13.5px] leading-snug text-[#fff6dc]/65">{p.extra}</span>}
                  {p.imgs && (
                    <span className="mt-3 flex flex-wrap gap-3">
                      {p.imgs.map((im) => (
                        <figure key={im.src} className="w-[44%] min-w-[130px] max-w-[200px]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={im.src} alt={im.alt} width={390} height={844} loading="lazy" className="block h-auto w-full rounded-xl border border-white/15" />
                          <figcaption className="mt-1 text-center text-[12px] text-[#fff6dc]/60">{im.cap}</figcaption>
                        </figure>
                      ))}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="ves" className="mt-10 grid gap-3 lg:grid-cols-2">
          <h2 id="ves" className="sr-only">Qué ve cada uno</h2>
          <div className="rounded-3xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.07] p-5">
            <p className="font-serif text-[20px] text-[#f6d77a]">Lo que ve tu peque</p>
            <p className="mt-2 text-[14.5px] leading-snug text-[#fff6dc]/85">Un chat con su personaje: le saluda por su nombre, le escribe y le habla con su voz. Sin llamadas, sin vídeos y sin desconocidos.</p>
          </div>
          <div className="rounded-3xl border-2 border-[#7ee2a8]/50 bg-[#7ee2a8]/[.06] p-5">
            <p className="font-serif text-[20px] text-[#bff3d6]">Lo que ves tú</p>
            <p className="mt-2 text-[14.5px] leading-snug text-[#fff6dc]/85">Tu panel privado: escribes los mensajes, los programas, ves lo que cuenta tu peque y contestas cuando quieras.</p>
          </div>
        </section>

        <section aria-labelledby="extras" className="mt-10">
          <h2 id="extras" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">Y además</h2>
          <ul className="space-y-2.5">
            {EXTRAS.map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-white/10 bg-white/[.04] p-4">
                <span className="block text-[15.5px] font-bold">{t}</span>
                <span className="mt-0.5 block text-[13.5px] leading-snug text-[#fff6dc]/75">{d}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="seguro" className="mt-10">
          <h2 id="seguro" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">Y es privado</h2>
          <ul className="space-y-2.5">
            {CONFIANZA.map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-[#7ee2a8]/25 bg-[#7ee2a8]/[.06] p-4">
                <span className="block text-[15.5px] font-bold text-[#bff3d6]">✓ {t}</span>
                <span className="mt-0.5 block text-[13.5px] leading-snug text-[#fff6dc]/75">{d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-[12.5px] text-[#fff6dc]/55">
            Más detalle en la <Link href="/privacidad" className="underline underline-offset-2">política de privacidad</Link>.
          </p>
        </section>

        {billing.enabled ? (
<section aria-labelledby="coste" className="mt-10 rounded-3xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.07] p-5 text-center">
          <h2 id="coste" className="font-serif text-[22px] text-[#f6d77a]">Primero pruébalo gratis</h2>
          <p className="mt-2 text-[14.5px] leading-snug text-[#fff6dc]/85">
            {billing.annual ? '3 días sin pagar nada, sin tarjeta. Si te gusta, sigues durante 12 meses con el Pase anual' : '3 días sin pagar nada, sin tarjeta. Si te gusta, sigues hasta el 20 de enero con el Pase de Navidad'}
            {billing.enabled ? <> por <strong className="text-[#fff6dc]">{billing.price}</strong>, pago único</> : ', ahora mismo gratis'}.
            {billing.enabled && billing.campaign ? <> <span className="font-semibold text-[#f6d77a]">{billing.campaign.label}</span> hasta el {billing.campaign.until}.</> : null}
          </p>
          <div className="mx-auto mt-4 max-w-sm">{cta}</div>
        </section>
        ) : (
          <section aria-labelledby="coste" className="mt-10 rounded-3xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.07] p-5 text-center">
            <h2 id="coste" className="font-serif text-[22px] text-[#f6d77a]">Sus dos primeros seres mágicos, gratis</h2>
            <p className="mt-2 text-[14.5px] leading-snug text-[#fff6dc]/85">{billing.annual ? 'Sin pagar nada y sin tarjeta: elige hasta dos seres mágicos para tu peque y abre sus portales cuando quieras. El portal del Ratoncito Pérez —que trabaja todo el año— y cualquier ser más se abren con el Pase anual, un pago único para 12 meses.' : 'Sin pagar nada y sin tarjeta: elige hasta dos seres mágicos para tu peque y abre sus portales cuando quieras. Si más adelante quieres que le escriban todos los seres mágicos, podrás seguir la aventura con el Pase de Navidad, un pago único.'}</p>
            <div className="mx-auto mt-4 max-w-sm">{cta}</div>
          </section>
        )}

        <section aria-labelledby="faq" className="mt-10">
          <h2 id="faq" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">Preguntas rápidas</h2>
          <div className="space-y-2">
            {preguntas(billing.enabled, billing.annual).map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3">
                <summary className="cursor-pointer list-none text-[15px] font-semibold marker:content-none">{q}</summary>
                <p className="mt-2 text-[13.5px] leading-snug text-[#fff6dc]/75">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="mt-8 text-center">
          <Link href="/mayores" className="text-[13px] text-[#fff6dc]/55 underline underline-offset-2">Volver a mi cuenta</Link>
        </p>
      </div>
    </div>
  );
}
