import { SOCIAL } from '@/lib/social';
import type { Metadata, Viewport } from 'next';
import { redirect } from 'next/navigation';
import { BRAND, heroFor } from '@/lib/brand';
import { RoyalLanding } from '@/components/features/royal-chat/RoyalLanding';
import { isCharacterId } from '@/lib/characters';
import { billingInfo } from '@/lib/billing';
import { siteNow } from '@/lib/clock';
import { getRequestLocale } from '@/lib/i18n.server';
import { donarVariante } from '@/lib/ab';
import { getSiteUrl } from '@/lib/site';
import { webApplicationLd } from '@/lib/seo';
import { entrySource, familiasAbiertas, portalesAbiertos, track, trackEntry } from '@/lib/metrics';

/** Dinámica: el precio de lanzamiento cambia por fecha y los pagos se activan por variable de entorno. */
export const dynamic = 'force-dynamic';

export const viewport: Viewport = { themeColor: '#1d0b3a' };

/** El título de la pestaña y la vista previa siguen a la portada de temporada (mismo gancho que el titular). */
export async function generateMetadata(): Promise<Metadata> {
  const hero = heroFor(siteNow());
  // Título estable y con las búsquedas reales (la frase de temporada vive en el titular y en la vista previa social).
  const title = `${BRAND} · Chat privado con Papá Noel, Reyes Magos, elfo y Ratoncito`;
  const social = `${BRAND} · ${hero.tagline}`;
  return {
    title: { absolute: title },
    description: 'Un chat privado donde el elfo travieso, Papá Noel, el Ratoncito Pérez o los Reyes Magos escriben a tu peque por su nombre. Sin descargas. Gratis por ahora.',
    alternates: { canonical: '/', languages: { es: '/', 'es-ES': '/', en: '/en', it: '/it', fr: '/fr', 'x-default': '/' } },
    openGraph: { type: 'website', siteName: BRAND, locale: 'es_ES', url: '/', title: social, description: hero.subtitle },
    twitter: { card: 'summary_large_image', title: social, description: hero.subtitle },
  };
}

export default async function HomePage({ searchParams }: { searchParams: Promise<{ personaje?: string; pase?: string; src?: string; utm_source?: string; donar?: string }> }) {
  // Enlaces antiguos /?personaje=duende_chispa (campañas, trastadas): van directos a crear el portal con ese personaje.
  const { personaje, pase, src, utm_source: utm, donar } = await searchParams;
  // Enlaces de pase (/?pase=…): el pase se activa en la zona de mayores, nunca en la portada pública.
  if (pase && /^[A-Za-z0-9_-]{20,80}$/.test(pase)) redirect(`/crear?pase=${pase}`);
  if (personaje && isCharacterId(personaje)) redirect(`/crear?personaje=${personaje}`);
  // El origen de esta visita se apunta aquí y se arrastra (?src= en los botones y en la sesión) hasta el portal que se cree.
  const origen = await entrySource(src, utm);
  await trackEntry('landing', src, utm);
  const donarV = await donarVariante(donar);
  if (billingInfo().donations) await track(donarV === 'b' ? 'donar_vista_b' : 'donar_vista_a', { src: 'web' });
  const url = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': `${url}/#org`, name: BRAND, alternateName: 'Línea Mágica España', url, logo: `${url}/icon.png`, areaServed: 'ES', sameAs: SOCIAL.map((x) => x.url),
        description: 'Línea Mágica es un servicio web de España: un chat privado donde Papá Noel, los Reyes Magos, el elfo travieso o el Ratoncito Pérez escriben a un niño por su nombre; los mensajes los escribe un familiar adulto.',
        disambiguatingDescription: 'Servicio web de mensajes mágicos de Navidad para familias de España (lineamagica.es). No es una aplicación móvil.',
        ...(process.env.NEXT_PUBLIC_CONTACT_EMAIL ? { contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: process.env.NEXT_PUBLIC_CONTACT_EMAIL, availableLanguage: ['es'] } } : {}),
      },
      { '@type': 'WebSite', '@id': `${url}/#web`, url, name: BRAND, inLanguage: 'es-ES', publisher: { '@id': `${url}/#org` }, description: 'Mensajes mágicos de Navidad de Papá Noel, los Reyes Magos, el elfo travieso y el Ratoncito Pérez.' },
      webApplicationLd(),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <RoyalLanding origen={origen} donarV={donarV} billing={billingInfo()} locale={await getRequestLocale()} now={siteNow()} portales={await portalesAbiertos()} familias={await familiasAbiertas()} />
    </>
  );
}
