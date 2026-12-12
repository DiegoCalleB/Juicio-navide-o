import type { Metadata, Viewport } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CopyMessage } from '@/components/features/CopyMessage';
import { JsonLd } from '@/components/seo/JsonLd';
import { absUrl, breadcrumbLd, CONTENT_UPDATED, faqLd, graphLd, SITE_NAME, type Faq } from '@/lib/seo';
import { elfArt } from '@/lib/elfArt';
import { ELF_HASHTAGS, elfNights, MESS_LABEL, nightDate } from '@/lib/elfIdeas';

const CTA_HREF = '/crear?personaje=duende_chispa';

export function generateStaticParams() {
  return elfNights().map((n) => ({ noche: String(n.day) }));
}

async function findNight(param: string) {
  const n = Number(param);
  return Number.isInteger(n) ? elfNights().find((x) => x.day === n) : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ noche: string }> }): Promise<Metadata> {
  const night = await findNight((await params).noche);
  if (!night) return { title: 'Trastada no encontrada' };
  // Título de búsqueda (≤ 60 caracteres, sin el sufijo de marca) y descripción recortada a ~158: Google corta lo que sobra.
  const title = [`Idea de elfo travieso: ${night.title}`, `Elfo travieso: ${night.title}`, night.title].find((c) => c.length <= 60) ?? night.title;
  const tail = ` Paso a paso, en ${night.minutes} min.`;
  const lead = `Idea de elfo travieso, noche ${night.day}: ${night.idea}`;
  const description = (lead.length + tail.length <= 158 ? lead : lead.slice(0, 158 - tail.length - 1).replace(/[\s,;:.]+\S*$/, '') + '…') + tail;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/ideas-elfo/${night.day}` },
    openGraph: { type: 'article', title, description, locale: 'es_ES', siteName: 'Línea Mágica' },
    twitter: { card: 'summary_large_image', title, description },
  };
}
export const viewport: Viewport = { themeColor: '#120822' };

export default async function NightPage({ params }: { params: Promise<{ noche: string }> }) {
  const night = await findNight((await params).noche);
  if (!night) notFound();
  const prev = night.day > 1 ? night.day - 1 : null;
  const next = night.day < 24 ? night.day + 1 : null;
  const shareText = `Trastada ${night.day} del elfo travieso: ${night.title}. ${night.why}`;
  const image = `/ideas-elfo/${night.day}/imagen`;
  const art = elfArt(night.day);
  const url = absUrl(`/ideas-elfo/${night.day}`);
  // Preguntas con respuesta sacada de los datos reales de la trastada (tiempo, material, lío y mensaje): contenido propio de cada noche.
  const lio: Record<1 | 2 | 3, string> = { 1: 'Poco lío: apenas hay que recoger por la mañana.', 2: 'Algo de lío: tendrás que recoger un poco por la mañana.', 3: 'Lío gordo: reserva unos minutos para recoger.' };
  const faqs: Faq[] = [
    { q: `¿Cuánto tarda en montarse la trastada «${night.title}»?`, a: `Unos ${night.minutes} minutos. ${night.idea}` },
    { q: `¿Qué material necesito para «${night.title}»?`, a: `${night.need}. Son cosas que suele haber en casa.` },
    { q: `¿Ensucia mucho «${night.title}»?`, a: lio[night.mess] },
    { q: `¿Qué mensaje puede dejar el elfo con esta trastada?`, a: night.message },
  ];
  const ld = graphLd(
    {
      '@type': 'Article', '@id': `${url}#article`, mainEntityOfPage: url, url, inLanguage: 'es-ES',
      headline: `Idea de elfo travieso: ${night.title}`, description: night.idea,
      image: art ? absUrl(art.src) : absUrl(`/ideas-elfo/${night.day}/opengraph-image`),
      dateModified: CONTENT_UPDATED,
      author: { '@type': 'Organization', name: SITE_NAME, url: absUrl('/') }, publisher: { '@id': `${absUrl('/')}#org` },
    },
    {
      '@type': 'HowTo', '@id': `${url}#howto`, name: `Cómo hacer la trastada del elfo: ${night.title}`, description: night.idea,
      totalTime: `PT${night.minutes}M`, supply: [{ '@type': 'HowToSupply', name: night.need }],
      step: night.steps.map((t, i) => ({ '@type': 'HowToStep', position: i + 1, text: t })),
    },
    faqLd(`/ideas-elfo/${night.day}`, faqs),
    breadcrumbLd(`/ideas-elfo/${night.day}`, [{ name: SITE_NAME, path: '/' }, { name: 'Ideas de elfo travieso', path: '/ideas-elfo' }, { name: night.title, path: `/ideas-elfo/${night.day}` }]),
  );
  // Otras ideas (enlazado interno): las 4 noches siguientes, dando la vuelta al calendario, sin repetir la actual.
  const more = elfNights().filter((x) => x.day !== night.day).sort((a, b) => ((a.day - night.day + 24) % 24) - ((b.day - night.day + 24) % 24)).slice(0, 4);

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <JsonLd data={ld} />
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <article className="relative mx-auto w-full max-w-xl px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8 lg:max-w-5xl lg:px-8">
        <nav aria-label="Navegación" className="mb-6 flex items-center justify-between text-[13px]">
          <Link href="/ideas-elfo" className="font-semibold text-[#f6d77a]">← Las 24 trastadas</Link>
          <Link href="/" className="font-serif text-[16px] text-[#f6d77a]">Línea Mágica</Link>
        </nav>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[.2em] text-[#7ee2a8]">🧝 Trastada {night.day} de 24 · {nightDate(night.day)}</p>
            <h1 className="mt-2 font-serif text-[32px] leading-[1.1] lg:text-[44px]">{night.title}</h1>
            {art && (
              <figure className="mt-4">
                <Image src={art.src} width={art.width} height={art.height} alt={`Idea de elfo travieso: ${night.title} (ilustración)`} sizes="(max-width: 1024px) calc(100vw - 2rem), 580px" priority className="w-full rounded-2xl border border-white/10 shadow-xl" />
              </figure>
            )}
            <p className="mt-3 text-[16.5px] leading-relaxed text-[#fff6dc]/85">{night.idea}</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-[12.5px] font-semibold" aria-label="Ficha">
              <li className="rounded-full border border-[#7ee2a8]/40 bg-[#7ee2a8]/10 px-3 py-1 text-[#7ee2a8]">⏱ {night.minutes} min</li>
              <li className="rounded-full border border-[#f6d77a]/40 bg-[#f6d77a]/10 px-3 py-1 text-[#f6d77a]">🧹 {MESS_LABEL[night.mess]}</li>
              <li className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[#fff6dc]/85">🧺 {night.need}</li>
            </ul>

            <section aria-labelledby="como" className="mt-6 rounded-2xl border border-white/10 bg-[#1d0b3a]/70 p-4">
              <h2 id="como" className="text-[12px] font-bold uppercase tracking-wide text-[#fff6dc]/55">Cómo montarla</h2>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-[#fff6dc]/85">
                {night.steps.map((st) => <li key={st}>{st}</li>)}
              </ol>
              <p className="mt-3 rounded-xl bg-[#f6d77a]/10 px-3 py-2 text-[14px] italic leading-snug text-[#f6d77a]">😂 {night.why}</p>
            </section>

            <section className="mt-5 rounded-2xl border border-white/10 bg-[#1d0b3a]/70 p-4">
              <p className="text-[12px] font-bold uppercase tracking-wide text-[#fff6dc]/55">El mensaje del elfo por la mañana</p>
              <blockquote className="mt-1.5 rounded-xl bg-[#fbf5e6] px-3.5 py-2.5 text-[16px] leading-snug text-[#3a2208]">{night.message}</blockquote>
              <p className="mt-2 text-[12.5px] text-[#fff6dc]/50">[nombre] es el nombre de tu peque. Cambia “Chispa” por el nombre de vuestro elfo.</p>
              <div className="mt-3"><CopyMessage text={night.message} /></div>
            </section>

            <section aria-labelledby="checklist" className="mt-5 rounded-2xl border border-white/10 bg-white/[.04] p-4">
              <h2 id="checklist" className="font-serif text-[20px] text-[#f6d77a]">Antes de acostarte: checklist de la noche {night.day}</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-[#fff6dc]/85">
                <li>Ten a mano el material: <strong>{night.need}</strong>. Montarla lleva unos {night.minutes} minutos.</li>
                <li>Revisa que la escena sea segura en tu casa: sin velas, cosas calientes ni alturas que tu peque pueda querer imitar.</li>
                <li>Haz una foto de la trastada terminada, para guardarla y para adjuntarla al mensaje si quieres.</li>
                <li>Deja escrito el mensaje de la mañana: en una nota junto a la escena o escrito por ti en el chat privado del elfo travieso, programado para cuando se despierte. Es gratis por ahora y sin tarjeta.</li>
                <li>Por la mañana, {lio[night.mess].charAt(0).toLowerCase() + lio[night.mess].slice(1)}</li>
              </ul>
            </section>
          </div>

          <aside className="mt-6 lg:mt-0">
            <section aria-labelledby="comparte" className="rounded-2xl border border-[#f6d77a]/40 bg-[#f6d77a]/[.06] p-4">
              <h2 id="comparte" className="font-serif text-xl text-[#f6d77a]">Compártela</h2>
              <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/70">Con la imagen lista para Pinterest, Instagram o TikTok.</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={`Ficha de la trastada ${night.day}: ${night.title}`} width={1000} height={1500} loading="lazy" decoding="async" className="mt-3 w-full rounded-xl border border-white/10" />
              <div className="mt-3"></div>
              <p className="mt-3 text-[12px] leading-snug text-[#fff6dc]/55">¿Has montado la tuya? Súbela con <strong>#TrastadasDelElfo</strong>. Mejor sin la cara de tu peque.</p>
            </section>
          </aside>
        </div>

        <p className="mt-6 text-center text-[14px] text-[#fff6dc]/70">¿Hoy no te da la vida? <Link href="/ideas-elfo/sin-tiempo" className="font-semibold text-[#f6d77a] underline underline-offset-2">⚡ 15 trastadas en menos de un minuto</Link></p>

        <section className="mt-7 rounded-3xl border-2 border-[#f6d77a]/60 bg-gradient-to-b from-[#f6d77a]/[.13] to-transparent p-5 text-center">
          <p className="font-serif text-xl">Que el elfo se lo escriba de verdad</p>
          <p className="mx-auto mt-1.5 max-w-sm text-[14.5px] text-[#fff6dc]/75">Tu peque recibe este mensaje en su chat, con la foto de la trastada, y tú contestas como el elfo sin que se entere.</p>
          <Link href={CTA_HREF} className="mt-3.5 inline-flex min-h-12 items-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-6 font-bold text-[#2a0f4a]">Probar gratis</Link>
        </section>

        <section aria-labelledby="faq-noche" className="mt-7">
          <h2 id="faq-noche" className="font-serif text-[22px] text-[#f6d77a]">Preguntas sobre esta trastada</h2>
          <dl className="mt-2 space-y-2.5">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[.05] p-4">
                <dt className="text-[15.5px] font-bold">{f.q}</dt>
                <dd className="mt-2 text-[14.5px] leading-relaxed text-[#fff6dc]/80">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="mas-ideas" className="mt-7 rounded-2xl border border-white/10 bg-white/[.05] p-4">
          <h2 id="mas-ideas" className="font-serif text-[20px] text-[#f6d77a]">Más ideas de elfo travieso</h2>
          <ul className="mt-2 space-y-1.5 text-[15px]">
            {more.map((x) => (
              <li key={x.day}><Link href={`/ideas-elfo/${x.day}`} className="underline underline-offset-2">{x.title}</Link> <span className="text-[13px] text-[#fff6dc]/55">· {x.minutes} min</span></li>
            ))}
            <li><Link href="/ideas-elfo" className="underline underline-offset-2">Las 24 trastadas del elfo travieso</Link></li>
            <li><Link href="/carta-elfo-travieso" className="underline underline-offset-2">Cartas del elfo travieso para copiar</Link></li>
            <li><Link href="/chat-elfo-navidad" className="underline underline-offset-2">Chat con el elfo: que le escriba cada mañana</Link></li>
          </ul>
        </section>

        <nav aria-label="Noches" className="mt-7 flex justify-between gap-3 text-[14px]">
          {prev ? <Link href={`/ideas-elfo/${prev}`} className="rounded-xl border border-white/20 px-4 py-2.5 font-semibold">← Noche {prev}</Link> : <span />}
          {next ? <Link href={`/ideas-elfo/${next}`} className="rounded-xl border border-white/20 px-4 py-2.5 font-semibold">Noche {next} →</Link> : <span />}
        </nav>
      </article>
    </div>
  );
}
