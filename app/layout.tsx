import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { LocaleProvider } from '@/components/LocaleProvider';
import { PwaRegister } from '@/components/PwaRegister';
import { getRequestLocale } from '@/lib/i18n.server';
import { getSiteUrl } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: 'Línea Mágica · Mensajes mágicos de Navidad', template: '%s · Línea Mágica' },
  description: 'Papá Noel, los Reyes Magos, el elfo Chispa y el Ratoncito Pérez escriben en directo a los peques desde el Polo Norte, Oriente y su castillo.',
  openGraph: { type: 'website', siteName: 'Línea Mágica', locale: 'es_ES' },
  twitter: { card: 'summary_large_image' },
  appleWebApp: { capable: true, title: 'Línea Mágica', statusBarStyle: 'black-translucent' },
  authors: [{ name: 'Línea Mágica' }],
  creator: 'Línea Mágica',
  other: { copyright: '© 2026 Línea Mágica. Todos los derechos reservados.', rights: 'Todos los derechos reservados' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#2a0f4a', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getRequestLocale();
  return (
    <html lang={locale}>
      <body className="min-h-dvh font-sans">
        <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6">
          <LocaleProvider locale={locale}>{children}</LocaleProvider>
          <PwaRegister />
        </main>
      </body>
    </html>
  );
}
