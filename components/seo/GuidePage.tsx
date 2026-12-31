import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { VistaTracker } from '@/components/seo/VistaTracker';
import { MediosStrip } from '@/components/seo/MediosStrip';
import { BloquePortfolio, PieProyecto } from '@/components/features/PieProyecto';
import { AyudaChat } from '@/components/features/AyudaChat';
import { VoiceDemo } from '@/components/features/royal-chat/VoiceDemo';
import { annualPassActive, paymentsEnabled } from '@/lib/billing';
import { absUrl, breadcrumbLd, CONTENT_UPDATED, CONTENT_UPDATED_LABEL, faqLd, graphLd, organizationLd, SITE_NAME, webSiteLd } from '@/lib/seo';
import { UI, freeAnswerLang } from '@/lib/seoLandings';
import type { Guide } from '@/lib/seoGuides';

const BTN = 'mx-auto mt-5 flex min-h-14 w-full max-w-sm items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-4 text-center text-[17px] font-extrabold text-[#2a0f4a] shadow-lg active:scale-[0.99]';

/** Guías que ya apuntan su visita en el servidor con evento propio: no se duplican en `guia_vista`. */
const GUIAS_CON_EVENTO_PROPIO = new Set(['prensa']);
const CARD = 'rounded-2xl border border-white/10 bg-white/[.05] p-4';

/**
 * Guía informativa pública (componente de servidor: todo el contenido sale en el HTML inicial).
 * Orden: titular y respuesta directa → botón → secciones → preguntas frecuentes → enlaces a páginas relacionadas.
 */
export function GuidePage({ guide }: { guide: Guide }) {
  const lang = guide.lang ?? 'es';
  const ui = UI[lang];
  const pay = paymentsEnabled();
  const faqs = guide.faq.map((f) => ({ ...f, a: f.a.replace('__FREE__', freeAnswerLang(lang, pay, annualPassActive())) }));
  const homePath = lang === 'en' ? '/en' : '/';
  const updatedLabel = lang === 'en' ? 'Updated on' : 'Actualizado el';
  const moreLabel = lang === 'en' ? 'You may also like' : 'Te puede interesar';
  const url = absUrl(guide.path);
  const cta = lang === 'en' ? `/en/start?personaje=${guide.characterId}&src=${guide.id}` : `/crear?personaje=${guide.characterId}&src=${guide.id}`;
  return (
    <div data-scroll-root lang={lang} className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <JsonLd
        data={graphLd(
          {
            '@type': 'Article', '@id': `${url}#article`, mainEntityOfPage: url, url, inLanguage: lang === 'en' ? 'en' : 'es-ES',
            headline: guide.h1, description: guide.description, image: absUrl(`${guide.path}/opengraph-image`), datePublished: guide.published ?? CONTENT_UPDATED, dateModified: guide.modified ?? guide.published ?? CONTENT_UPDATED,
            author: { '@id': `${absUrl('/')}#org` }, publisher: { '@id': `${absUrl('/')}#org` },
          },
          organizationLd(),
          webSiteLd(),
          faqLd(guide.path, faqs, lang),
          breadcrumbLd(guide.path, [{ name: SITE_NAME, path: homePath }, { name: guide.short, path: guide.path }]),
        )}
      />
      {!GUIAS_CON_EVENTO_PROPIO.has(guide.id) && <VistaTracker tipo="guia" pagina={guide.id} />}
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-6 lg:max-w-3xl lg:pt-12">
        <nav aria-label={ui.crumbsAria} className="mb-4 text-[13px] text-[#fff6dc]/60">
          <Link href={homePath} className="underline underline-offset-2">{SITE_NAME}</Link> <span aria-hidden>›</span> <span>{guide.short}</span>
        </nav>

        <header className="text-center">
          <h1 className="font-serif text-[31px] leading-tight lg:text-[42px]">{guide.h1}</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#fff6dc]/80">{guide.lead}</p>
          <p className="mt-2 text-[12.5px] text-[#fff6dc]/50">{updatedLabel} <time dateTime={guide.modified ?? guide.published ?? CONTENT_UPDATED}>{guide.modifiedLabel ?? guide.publishedLabel ?? CONTENT_UPDATED_LABEL}</time></p>
          <Link href={cta} className={BTN}>{guide.ctaLabel}</Link>
          <p className="mt-2 text-[13px] text-[#fff6dc]/60">{ui.freeLine(pay)}</p>
        </header>

        {guide.demoReyes && (
          <div className="mt-9">
            <VoiceDemo sampleCharacter="melchor" initialCharacter="melchor" reyesPrimero soloReyes />
          </div>
        )}

        {guide.mediosStrip && <MediosStrip />}

        {guide.sections.map((s, i) => (
          <section key={s.h2} aria-labelledby={`s${i}`} className="mt-9">
            <h2 id={`s${i}`} className="mb-2 font-serif text-[24px] text-[#f6d77a]">{s.h2}</h2>
            {s.paras?.map((p) => <p key={p} className="mb-3 text-[15px] leading-relaxed text-[#fff6dc]/80">{p}</p>)}
            {s.chips && (
              <ul className="mt-1 flex flex-wrap gap-2">
                {s.chips.map((c) => <li key={c} className="rounded-full border border-[#f6d77a]/40 bg-[#f6d77a]/[.08] px-3 py-1.5 text-[15px] font-semibold">{c}</li>)}
              </ul>
            )}
            {s.list && (
              <ul className="mt-1 grid gap-2.5 lg:grid-cols-2">
                {s.list.map((x) => (
                  <li key={x.label} className={CARD}>
                    <div className={x.img ? 'flex items-start gap-3' : undefined}>
                      {x.img && <img src={x.img} alt="" width={56} height={56} loading="lazy" className="size-14 shrink-0 rounded-full border-2 border-[#f2c94c]/70 object-cover" />}
                      <div>
                        <span className="block text-[16px] font-bold text-[#fff6dc]">{x.label}</span>
                        {x.text && <span className="mt-0.5 block text-[14px] leading-snug text-[#fff6dc]/75">{x.text}</span>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {guide.portfolioBlock && <BloquePortfolio detail={guide.id === 'prensa' ? 'prensa' : 'sobre'} conTitulo={guide.id === 'prensa'} />}

        <section aria-labelledby="faq" className="mt-10">
          <h2 id="faq" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">{ui.faqTitle}</h2>
          <div className="space-y-2.5">
            {faqs.map((f) => (
              <details key={f.q} className={CARD}>
                <summary className="cursor-pointer text-[16px] font-bold">{f.q}</summary>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#fff6dc]/80">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="mas" className="mt-10">
          <h2 id="mas" className="mb-2 font-serif text-[22px] text-[#f6d77a]">{moreLabel}</h2>
          <ul className="space-y-1.5 text-[15px]">
            {guide.links.map((l) => (
              <li key={l.href}>
                {l.href.startsWith('http') ? <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{l.label}</a> : <Link href={l.href} className="underline underline-offset-2">{l.label}</Link>}
              </li>
            ))}
          </ul>
          <Link href={cta} className={BTN}>{guide.ctaLabel}</Link>
        </section>

        <footer className="mt-10 border-t border-white/10 pt-5 text-center text-[12.5px] text-[#fff6dc]/45">
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            {ui.footer.map(([href, label]) => (
              <Link key={href} href={href} className="underline-offset-2 hover:underline">{label}</Link>
            ))}
          </nav>
          {lang === 'es' && <PieProyecto className="mt-3" />}
        </footer>
      </div>
      {lang === 'es' && <AyudaChat superficie="landing" />}
    </div>
  );
}
