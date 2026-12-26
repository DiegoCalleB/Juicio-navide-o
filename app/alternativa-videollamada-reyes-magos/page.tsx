import type { Metadata } from 'next';
import { GuidePage } from '@/components/seo/GuidePage';
import { GUIDES } from '@/lib/seoGuides';
import { landingAlternates } from '@/lib/seo';

const G = GUIDES['alternativa-videollamada-reyes'];

/** Página pública por intención de búsqueda. Componente de servidor: el contenido SEO sale en el HTML inicial. */
export const metadata: Metadata = {
  title: G.title,
  description: G.description,
  alternates: landingAlternates(G.path),
  openGraph: { type: 'article', siteName: 'Línea Mágica', locale: 'es_ES', title: G.title, description: G.description, url: G.path },
  twitter: { card: 'summary_large_image', title: G.title, description: G.description },
};

export default function Page() {
  return <GuidePage guide={G} />;
}
