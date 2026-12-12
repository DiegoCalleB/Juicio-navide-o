import type { Metadata } from 'next';
import { GuidePage } from '@/components/seo/GuidePage';
import { KW_PAPA_NOEL_REYES } from '@/lib/seoKwPapaNoelReyes';

const G = KW_PAPA_NOEL_REYES['mensaje-papa-noel-personalizado']!;

/** Página pública por intención de búsqueda. Componente de servidor: el contenido SEO sale en el HTML inicial. */
export const metadata: Metadata = {
  title: G.title,
  description: G.description,
  alternates: { canonical: G.path },
  openGraph: { type: 'article', siteName: 'Línea Mágica', locale: 'es_ES', title: G.title, description: G.description, url: G.path },
  twitter: { card: 'summary_large_image', title: G.title, description: G.description },
};

export default function Page() {
  return <GuidePage guide={G} />;
}
