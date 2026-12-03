import type { Metadata, Viewport } from 'next';
import { LandingItFr } from '@/components/features/royal-chat/LandingItFr';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = {
  title: 'Línea Mágica · Messages magiques de Noël',
  description: 'Saint Nicolas, le Père Noël et un lutin espiègle écrivent à votre petit dans sa discussion privée.',
  robots: { index: false, follow: true },
};

export default function FrenchHome() {
  return <LandingItFr lang="fr" />;
}
