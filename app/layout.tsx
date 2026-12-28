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
  description: 'Papá Noel, los Reyes Magos, el elfo travieso y el Ratoncito Pérez escriben a tu peque por su nombre, con el texto que prepara su familia. Chat privado, sin cuentas ni descargas.',
  // Permite imágenes grandes y fragmentos completos en los resultados (y Discover). Las páginas privadas definen su propio noindex y no heredan esto.
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  openGraph: { type: 'website', siteName: 'Línea Mágica', locale: 'es_ES' },
  twitter: { card: 'summary_large_image' },
  appleWebApp: { capable: true, title: 'Línea Mágica', statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#2a0f4a', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getRequestLocale();
  return (
    // Las páginas en español no se ofrecen a traducir: el traductor automático del navegador, si confunde el idioma,
    // estropea los textos («nombre de pila» → «cantidad de pilas»). Las de /en, /it y /fr sí pueden traducirse.
    <html lang={locale} translate={locale === 'es' || locale === 'es-419' ? 'no' : undefined}>
      {/* Verificación de Bing Webmaster Tools (código público). Va en <head> a mano: con metadatos asíncronos Next los envía dentro de <body> y Bing no los encuentra. */}
      <head>
        <meta name="msvalidate.01" content="A1FD2E6E6E05C39A8764BE3D09F1E9BB" />
        {(locale === 'es' || locale === 'es-419') && <meta name="google" content="notranslate" />}
      </head>
      <body className="min-h-dvh font-sans">
        <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6">
          <LocaleProvider locale={locale}>{children}</LocaleProvider>
          <PwaRegister />
        </main>
      </body>
    </html>
  );
}
