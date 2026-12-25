import type { Metadata } from 'next';
import { CharacterLanding } from '@/components/seo/CharacterLanding';
import { LANDINGS } from '@/lib/seoLandings';
import { landingAlternates } from '@/lib/seo';

const L = LANDINGS['it-babbo-natale'];

/** Landing pública por intención de búsqueda, en su idioma. Componente de servidor: el contenido SEO sale en el HTML inicial. */
export const metadata: Metadata = {
  title: { absolute: L.title + ' · Línea Mágica' },
  description: L.description,
  alternates: landingAlternates(L.path),
  openGraph: { type: 'website', siteName: 'Línea Mágica', locale: 'it_IT', title: L.title, description: L.description, url: L.path, images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: L.title, description: L.description, images: ['/opengraph-image'] },
};

export default function Page() {
  return <CharacterLanding landing={L} />;
}
