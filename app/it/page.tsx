import type { Metadata, Viewport } from 'next';
import { LandingItFr } from '@/components/features/royal-chat/LandingItFr';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = {
  title: { absolute: 'Línea Mágica · Messaggi magici di Natale' },
  description: 'La Befana, Babbo Natale e un elfo birichino scrivono al tuo piccolo nella sua chat privata.',
  openGraph: { type: 'website', url: '/it', siteName: 'Línea Mágica', locale: 'it_IT', title: 'Línea Mágica · Messaggi magici di Natale', description: 'La Befana, Babbo Natale e un elfo birichino scrivono al tuo piccolo.' },
  alternates: { canonical: '/it', languages: { it: '/it', fr: '/fr', en: '/en', es: '/', 'x-default': '/' } },
};

export default function ItalianHome() {
  return <LandingItFr lang="it" />;
}
