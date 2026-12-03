import type { Metadata, Viewport } from 'next';
import { LandingItFr } from '@/components/features/royal-chat/LandingItFr';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = {
  title: 'Línea Mágica · Messaggi magici di Natale',
  description: 'La Befana, Babbo Natale e un elfo birichino scrivono al tuo piccolo nella sua chat privata.',
  robots: { index: false, follow: true },
};

export default function ItalianHome() {
  return <LandingItFr lang="it" />;
}
