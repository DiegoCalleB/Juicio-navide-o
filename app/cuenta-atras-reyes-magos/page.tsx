import type { Metadata } from 'next';
import { CharacterLanding } from '@/components/seo/CharacterLanding';
import { LANDINGS } from '@/lib/seoLandings';

const L = LANDINGS['cuenta-atras-reyes'];

/** Landing pública por intención de búsqueda. Componente de servidor: el contenido SEO sale en el HTML inicial. */
export const metadata: Metadata = {
  title: L.title,
  description: L.description,
  alternates: { canonical: L.path },
  openGraph: { type: 'website', siteName: 'Línea Mágica', locale: 'es_ES', title: L.title, description: L.description, url: L.path, images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: L.title, description: L.description, images: ['/opengraph-image'] },
};

export default function Page() {
  return <CharacterLanding landing={L} />;
}
