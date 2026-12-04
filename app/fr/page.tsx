import type { Metadata, Viewport } from 'next';
import { LandingItFr } from '@/components/features/royal-chat/LandingItFr';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = {
  title: { absolute: 'Línea Mágica · Messages magiques de Noël' },
  description: 'Saint Nicolas, le Père Noël et un lutin espiègle écrivent à votre petit dans sa discussion privée.',
  openGraph: { type: 'website', url: '/fr', siteName: 'Línea Mágica', locale: 'fr_FR', title: 'Línea Mágica · Messages magiques de Noël', description: 'Saint Nicolas, le Père Noël et un lutin espiègle écrivent à votre petit.' },
  alternates: { canonical: '/fr', languages: { fr: '/fr', it: '/it', en: '/en', es: '/', 'x-default': '/' } },
};

export default function FrenchHome() {
  return <LandingItFr lang="fr" />;
}
