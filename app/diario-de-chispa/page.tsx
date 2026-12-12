import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { BRAND } from '@/lib/brand';
import { siteNow } from '@/lib/clock';
import { diaryAll } from '@/lib/elfDiary';
import { elfNights } from '@/lib/elfIdeas';
import { DiarioNoche } from '@/components/features/royal-chat/DiarioNoche';
import { trackEntry } from '@/lib/metrics';
import { getSiteUrl } from '@/lib/site';
import { ShareBar } from '@/components/features/ShareBar';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#0d2b3a' };
export const metadata: Metadata = {
  title: 'Diario de travesuras del elfo travieso',
  description: 'Lo que ha hecho el elfo travieso cada noche de diciembre, contado por él mismo.',
  alternates: { canonical: '/diario-de-chispa' },
};

/** Página pública: la magia, nunca el truco (AGENTS.md). */
export default async function DiarioPage({ searchParams }: { searchParams: Promise<{ src?: string; utm_source?: string }> }) {
  const sp = await searchParams;
  await trackEntry('diario_vista', sp.src, sp.utm_source);
  const { mode, today, past, upcoming, total } = diaryAll(siteNow());
  const now = siteNow();
  const siteUrl = getSiteUrl();
  // Una BlogPosting por noche contada (ancla #noche-N de cada entrada). Sin fechas futuras.
  // Módulos 29/31 del máster: entidad editora con @id estable (la misma Organization de la
  // home), imagen y mainEntityOfPage por entrada para que cada noche sea una entidad completa.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${siteUrl}/diario-de-chispa#blog`,
    name: 'Mi diario de travesuras',
    description: 'Lo que ha hecho el elfo travieso cada noche de diciembre, contado por él mismo.',
    url: `${siteUrl}/diario-de-chispa`,
    inLanguage: 'es-ES',
    publisher: { '@id': `${siteUrl}/#org` },
    blogPost: past.map((e) => ({
      '@type': 'BlogPosting',
      '@id': `${siteUrl}/diario-de-chispa#noche-${e.day}`,
      headline: e.title,
      description: e.text,
      articleBody: e.text,
      image: `${siteUrl}/elfo/trastadas/${e.day}.jpg`,
      url: `${siteUrl}/diario-de-chispa#noche-${e.day}`,
      mainEntityOfPage: `${siteUrl}/diario-de-chispa#noche-${e.day}`,
      isPartOf: { '@id': `${siteUrl}/diario-de-chispa#blog` },
      datePublished: `${now.getFullYear()}-12-${String(e.day).padStart(2, '0')}`,
      author: { '@type': 'Person', name: 'El elfo travieso' },
      publisher: { '@id': `${siteUrl}/#org` },
      inLanguage: 'es-ES',
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#0d2b3a] text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <article className="relative mx-auto w-full max-w-md px-4 pb-12 pt-6 lg:max-w-3xl lg:pt-10">
        <nav className="mb-6 flex items-center justify-between text-[13px]">
          <Link href="/" className="font-serif text-[17px] text-[#f6d77a]">{BRAND}</Link>
        </nav>
        <header className="text-center">
          <p className="text-[12px] font-bold uppercase tracking-[.22em] text-[#7ee2a8]">Escrito por el elfo travieso</p>
          <h1 className="mt-2 font-serif text-[32px] leading-tight lg:text-[46px]">Mi diario de travesuras</h1>
          <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed text-[#fff6dc]/80">
            {mode === 'sample'
              ? '¡Hola! Soy el elfo más travieso del Polo Norte. El 1 de diciembre vuelvo a viajar y cada noche abro una página nueva. Mira todo lo que me espera.'
              : '¡Hola! Soy el elfo travieso. Cada noche hago una trastada y la apunto aquí. Mira las que ya he hecho y las que me quedan.'}
          </p>
          <div className="mx-auto mt-5 flex justify-center">
            <ShareBar path="/diario-de-chispa" title="Diario de travesuras del elfo travieso" text="El diario de travesuras del elfo travieso, contado por él mismo:" compact />
          </div>
        </header>

        {mode !== 'sample' && (
          <p className="mt-6 text-center text-[13.5px] font-semibold text-[#f6d77a]">{past.length} de {total} noches contadas</p>
        )}

        {past.length > 0 && (
          <section aria-labelledby="ya" className="mt-6">
            <h2 id="ya" className="font-serif text-[24px] text-[#fff6dc]">Lo que ya he hecho</h2>
            <ol className="mt-4 grid gap-5 lg:grid-cols-2" aria-label="Noches contadas">
              {past.map((e, i) => (
                <li key={e.day} className="flex"><DiarioNoche e={e} eager={i < 1} className="w-full" etiqueta={e.day === today ? `Anoche · ${e.day} de diciembre` : `Noche del ${e.day} de diciembre`} /></li>
              ))}
            </ol>
          </section>
        )}

        {upcoming.length > 0 && (
          <section aria-labelledby="prox" className="mt-10">
            <h2 id="prox" className="font-serif text-[24px] text-[#fff6dc]">{mode === 'sample' ? 'Mis noches de diciembre' : 'Lo que viene'}</h2>
            <p className="mt-1 text-[14px] text-[#fff6dc]/60">Una página nueva cada noche.</p>
            <ol className="mt-4 grid gap-5 lg:grid-cols-2" aria-label="Próximas noches">
              {upcoming.map((e) => (
                <li key={e.day} className="flex"><DiarioNoche e={e} proxima className="w-full" etiqueta={`Noche del ${e.day} de diciembre`} /></li>
              ))}
            </ol>
          </section>
        )}

        <section aria-labelledby="ideas-elfo" className="mt-10">
          <h2 id="ideas-elfo" className="font-serif text-[24px] text-[#fff6dc]">Ideas de elfo travieso para hacer en casa</h2>
          <p className="mt-1 text-[14px] text-[#fff6dc]/60">Las trastadas más queridas, paso a paso y con el mensaje del elfo.</p>
          <ul className="mt-3 space-y-1.5 text-[15px]">
            {elfNights().filter((n) => [4, 2, 10, 12, 8, 21].includes(n.day)).map((n) => (
              <li key={n.day}><Link href={`/ideas-elfo/${n.day}`} className="underline underline-offset-2">{n.title}</Link> <span className="text-[13px] text-[#fff6dc]/55">· {n.minutes} min</span></li>
            ))}
            <li><Link href="/ideas-elfo" className="font-semibold underline underline-offset-2">Las 24 trastadas del elfo travieso</Link></li>
            <li><Link href="/carta-elfo-travieso" className="underline underline-offset-2">Cartas del elfo travieso para copiar</Link></li>
          </ul>
        </section>

        <footer className="mt-10 border-t border-white/10 pt-5 text-center text-[12.5px] text-[#fff6dc]/45">
          <nav className="flex justify-center gap-5">
            <Link href="/" className="underline-offset-2 hover:underline">Inicio</Link>
            <Link href="/mayores" className="underline-offset-2 hover:underline">Mi cuenta</Link>
          </nav>
        </footer>
      </article>
    </div>
    </>
  );
}
