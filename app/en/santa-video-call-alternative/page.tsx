import type { Metadata } from 'next';
import { GuidePage } from '@/components/seo/GuidePage';
import { GUIDES_EN } from '@/lib/seoGuidesEn';
import { landingAlternates } from '@/lib/seo';

const G = GUIDES_EN['santa-video-call-alternative'];

/** English high-intent guide. Server component: SEO content ships in the initial HTML. */
export const metadata: Metadata = {
  title: G.title,
  description: G.description,
  alternates: landingAlternates(G.path),
  openGraph: { type: 'article', siteName: 'Línea Mágica', locale: 'en_GB', title: G.title, description: G.description, url: G.path },
  twitter: { card: 'summary_large_image', title: G.title, description: G.description },
};

export default function Page() {
  return <GuidePage guide={G} />;
}
