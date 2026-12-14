import type { Metadata } from 'next';
import { CharacterLanding } from '@/components/seo/CharacterLanding';
import { LANDINGS } from '@/lib/seoLandings';
import { landingAlternates } from '@/lib/seo';

const L = LANDINGS['tio-de-nadal-ca'];

/** Landing pública por intención de búsqueda, en su idioma (borrador: revisión nativa antes de producción). */
export const metadata: Metadata = {
  title: { absolute: L.title + ' · Línea Mágica' },
  description: L.description,
  alternates: landingAlternates(L.path),
  openGraph: { type: 'website', siteName: 'Línea Mágica', locale: 'ca_ES', title: L.title, description: L.description, url: L.path },
  twitter: { card: 'summary_large_image', title: L.title, description: L.description },
};

export default function Page() {
  return <CharacterLanding landing={L} />;
}
