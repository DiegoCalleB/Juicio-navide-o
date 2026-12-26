import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { BRAND } from '@/lib/brand';
import { annualPassActive, billingInfo } from '@/lib/billing';
import { donarVariante } from '@/lib/ab';
import { track, trackEntry } from '@/lib/metrics';
import { DonateCard } from '@/components/features/royal-chat/DonateCard';
import { BTN_PRIMARY } from '@/components/features/ui';
import { PricingSection } from '@/components/features/royal-chat/PricingSection';
import { ShareBar } from '@/components/features/ShareBar';
import { AyudaChat } from '@/components/features/AyudaChat';
import { JsonLd } from '@/components/seo/JsonLd';
import { absUrl, graphLd } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
const PRECIOS_DESCRIPTION =
  'Los dos primeros seres mágicos de cada peque son gratis, sin tarjeta. Si quieres que le escriban todos, el Pase de Navidad cuesta 3,99 €, pago único.';
const PRECIOS_DESCRIPTION_ANUAL =
  'Los dos primeros seres mágicos de cada peque son gratis, sin tarjeta. El Pase anual (4,99 €, pago único) abre todos los seres durante 12 meses, el Ratoncito Pérez todo el año incluido.';
// Los textos públicos cambian con el modelo en vigor (puerta por fecha: Pase anual desde el 26-dic-2026).
export async function generateMetadata(): Promise<Metadata> {
  const annual = annualPassActive();
  const title = annual ? 'Precios · Prueba gratis y Pase anual' : 'Precios · Prueba gratis y Pase de Navidad';
  const description = annual ? PRECIOS_DESCRIPTION_ANUAL : PRECIOS_DESCRIPTION;
  return {
    title,
    description,
    alternates: { canonical: '/precios' },
    openGraph: { type: 'website', siteName: 'Línea Mágica', locale: 'es_ES', title, description, url: '/precios', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  };
}

export default async function PreciosPage({ searchParams }: { searchParams: Promise<{ donar?: string; src?: string; utm_source?: string }> }) {
  const sp = await searchParams;
  await trackEntry('precios_vista', sp.src, sp.utm_source);
  const billing = billingInfo();
  const donarV = await donarVariante(sp.donar);
  if (!billing.enabled && billing.donations) await track(donarV === 'b' ? 'donar_vista_b' : 'donar_vista_a', { src: 'web' });
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822]">
      {billing.annual ? (
        <JsonLd data={graphLd({ '@type': 'Product', name: 'Pase anual de Línea Mágica', description: 'El Pase anual de Línea Mágica: pago único de 4,99 € que abre todos los seres mágicos para todos los peques de la familia durante 12 meses. Sin suscripción.', offers: { '@type': 'Offer', url: absUrl('/precios'), price: '4.99', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' } })} />
      ) : (
        <JsonLd data={graphLd({ '@type': 'Product', name: 'Pase de Navidad de Línea Mágica', description: 'El Pase de Navidad de Línea Mágica: pago único de 3,99 € que abre todos los seres mágicos para todos los peques de la familia. Sin suscripción.', offers: { '@type': 'Offer', url: absUrl('/precios'), price: '3.99', priceCurrency: 'EUR', priceValidUntil: '2027-01-20', availability: 'https://schema.org/InStock' } })} />
      )}
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 lg:max-w-5xl lg:pt-10">
        <nav className="mb-6 flex items-center justify-between">
          <Link href="/" className="min-h-10 rounded-full border border-white/15 px-3 py-2 text-[13px] font-semibold text-[#fff6dc]/80 active:scale-95">← Inicio</Link>
          <p className="font-serif text-[17px] text-[#f6d77a]">{BRAND}</p>
          <span className="w-16" />
        </nav>
        {!billing.enabled && billing.donations && <DonateCard variante={donarV} className="mx-auto mb-8 max-w-md" />}
        {billing.enabled ? (
          <>
            <PricingSection billing={billing} />
            <ul className="mx-auto mt-6 max-w-md space-y-1.5 rounded-2xl border border-[#7ee2a8]/30 bg-[#7ee2a8]/[.07] p-4 text-[13.5px] leading-snug text-[#fff6dc]/85">
              <li>✓ Primero 3 días gratis, sin tarjeta.</li>
              <li>✓ Pago único: no es una suscripción y no hay nada que cancelar.</li>
              <li>✓ Solo el nombre de pila de tu peque, enlace privado y lo borras cuando quieras.</li>
            </ul>
            <div className="mx-auto mt-5 max-w-md"><Link href="/crear" className={BTN_PRIMARY}>Abrir el portal de mi peque</Link></div>
          </>
        ) : (
          <section aria-labelledby="precio-titulo" className="mx-auto max-w-md rounded-3xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.07] px-4 py-6 text-center">
            <h1 id="precio-titulo" className="font-serif text-[30px] leading-tight text-[#f6d77a]">{billing.extraPortals ? 'Empezar es gratis' : 'Gratis por ahora'}</h1>
            <p className="mx-auto mt-2 max-w-xs text-[15px] leading-snug text-[#fff6dc]/85">Sin pagar nada y sin tarjeta. Abre el portal de tu peque y empieza cuando quieras.</p>
            <ul className="mx-auto mt-4 max-w-xs space-y-1 text-left text-[13.5px] leading-snug text-[#fff6dc]/80">
              <li>✓ Solo el nombre de pila de tu peque</li>
              <li>✓ Enlace privado, sin cuentas</li>
              <li>✓ Lo borras cuando quieras</li>
            </ul>
            {billing.extraPortals && (
              <p className="mx-auto mt-4 max-w-xs text-[12.5px] leading-snug text-[#fff6dc]/60">
                {billing.annual
                  ? <>Los dos primeros seres mágicos de cada peque son gratis, sin tarjeta, para todos los peques de tu familia. El portal del Ratoncito Pérez —que trabaja todo el año— y cualquier ser más se abren con el Pase anual ({billing.price}, pago único), que los incluye todos durante 12 meses y ayuda a mantener la web. Y si ya tenéis portales abiertos, no cambia nada: siguen siendo vuestros y gratis.</>
                  : <>Los dos primeros seres mágicos de cada peque son gratis, sin tarjeta, para todos los peques de tu familia. Si quieres que les escriban todos los seres mágicos, el Pase de Navidad ({billing.price}, pago único, hasta el 20 de enero) los abre todos y ayuda a mantener la web. Y si ya tenéis portales abiertos, no cambia nada: siguen siendo vuestros y gratis.</>}
              </p>
            )}
            <div className="mt-6"><Link href="/crear" className={BTN_PRIMARY}>Abrir el portal de mi peque</Link></div>
          </section>
        )}
        <section aria-labelledby="compartir-precios" className="mx-auto mt-8 max-w-md rounded-2xl border border-white/10 bg-white/[.04] p-4 text-center">
          <h2 id="compartir-precios" className="font-serif text-[18px] leading-snug text-[#fff6dc]">Si no puedes apoyar con dinero, compártelo con tus amigos</h2>
          <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/70">Mándalo por WhatsApp o en tus redes a las familias que conozcas. Empezar es gratis.</p>
          <div className="mt-3 flex justify-center">
            <ShareBar path="/precios" title="Línea Mágica · Papá Noel, los Reyes Magos y el elfo travieso" text="Papá Noel, los Reyes Magos o el elfo travieso pueden escribirle a tu peque esta Navidad. Sus dos primeros seres mágicos son gratis:" />
          </div>
        </section>
        <p className="mt-6 text-center text-[13.5px]"><Link href="/prueba" className="text-[#f6d77a] underline underline-offset-2">¿Cómo funciona y qué recibe mi peque?</Link></p>
      </div>
      <AyudaChat superficie="precios" />
    </div>
  );
}
