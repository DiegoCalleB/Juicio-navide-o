import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { VistaTracker } from '@/components/seo/VistaTracker';
import { Countdown } from '@/components/seo/Countdown';
import { CopyButton } from '@/components/seo/CopyButton';
import { annualPassActive, paymentsEnabled } from '@/lib/billing';
import { LANDINGS, LANDING_ORDER, UI, freeAnswerLang, type Landing } from '@/lib/seoLandings';
import { breadcrumbLd, faqLd, graphLd, SITE_NAME } from '@/lib/seo';
import { VoiceDemo } from '@/components/features/royal-chat/VoiceDemo';
import { AyudaChat } from '@/components/features/AyudaChat';
import { PieProyecto } from '@/components/features/PieProyecto';
import { isVoiceDemoCharacter, type VoiceDemoCharacterId } from '@/lib/voice-demo';

const BTN = 'mx-auto mt-5 flex min-h-14 w-full max-w-sm items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-4 text-center text-[17px] font-extrabold text-[#2a0f4a] shadow-lg active:scale-[0.99]';
const CARD = 'rounded-2xl border border-white/10 bg-white/[.05] p-4';

/**
 * Personaje con el que abre la prueba de voz en esta landing, o null si no lleva demo:
 * solo las landings de chat en castellano (la demo y sus voces son solo en castellano) de un
 * personaje con voz en la demo. El Tió de Nadal entró el 24-dic, cuando estrenó voz propia
 * (ELEVENLABS_VOICE_TIO_NADAL); antes sonaba con la del elfo y se quedaba fuera. La de los
 * Reyes Magos abre con Melchor, porque la demo no tiene a los tres juntos. Las páginas de
 * cartas, la cuenta atrás y «cuánto deja» comparten plantilla pero no son landings de chat:
 * no llevan la demo.
 */
function demoCharacterFor(landing: Landing): VoiceDemoCharacterId | null {
  if ((landing.lang ?? 'es') !== 'es') return null;
  if (!landing.path.startsWith('/chat-')) return null;
  if (landing.characterId === 'reyes_magos') return 'melchor';
  const id = landing.characterId;
  return isVoiceDemoCharacter(id) ? id : null;
}

/**
 * Landing de un personaje (componente de servidor: todo el contenido SEO sale en el HTML inicial).
 * Orden: botón arriba (above the fold) → pasos → ejemplo de chat → ideas → texto útil → FAQ → enlaces a los demás personajes.
 */
export function CharacterLanding({ landing }: { landing: Landing }) {
  const lang = landing.lang ?? 'es';
  const ui = UI[lang];
  const pay = paymentsEnabled();
  const faqs = landing.faq.map((f) => ({ ...f, a: f.a.replace('__FREE__', freeAnswerLang(lang, pay, annualPassActive())) }));
  const cta = landing.ctaHref ?? `/crear?personaje=${landing.characterId}&src=${landing.id}`;
  const demoCharacter = demoCharacterFor(landing);
  // El Ratoncito es la mascota de la marca y su landing es la del estreno de enero:
  // abre con su retrato y su CTA en el primer pantallazo, y su ejemplo de chat va
  // justo tras la demo de voz. El resto de landings conserva su orden de siempre.
  const esRaton = landing.characterId === 'raton_perez';
  // Solo existen portadas propias en /en, /it y /fr: el catalán y el euskera cuelgan de la portada principal (antes enlazaban a /ca y /eu, que dan 404).
  const ejemplo = (
    <section aria-labelledby="ejemplo" className="mt-9">
      <h2 id="ejemplo" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">{ui.chatTitle}</h2>
      <div className={`space-y-2 ${CARD}`}>
        {landing.chat.map((m, i) => (
          <p key={i} className={`max-w-[88%] rounded-2xl px-3 py-2 text-[14.5px] leading-snug ${m.from === 'personaje' ? 'bg-white/10' : 'ml-auto bg-[#1d3a5c]'}`}>{m.text}</p>
        ))}
      </div>
    </section>
  );
  const homePath = lang === 'en' || lang === 'it' || lang === 'fr' ? `/${lang}` : '/';
  const others = (landing.related ?? LANDING_ORDER.filter((id) => id !== landing.id)).map((id) => LANDINGS[id]);
  return (
    <div data-scroll-root lang={lang} className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <JsonLd data={graphLd(faqLd(landing.path, faqs, lang), breadcrumbLd(landing.path, [{ name: SITE_NAME, path: homePath }, { name: landing.short, path: landing.path }]))} />
      <VistaTracker tipo="landing" pagina={landing.id} />
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-6 lg:max-w-3xl lg:pt-12">
        <nav aria-label={ui.crumbsAria} className="mb-4 text-[13px] text-[#fff6dc]/60">
          <Link href={homePath} className="underline underline-offset-2">{SITE_NAME}</Link> <span aria-hidden>›</span> <span>{landing.short}</span>
        </nav>

        <header className="text-center">
          {esRaton && (
            <Image src="/icons/characters/raton_perez-192.png" alt="El Ratoncito Pérez" width={112} height={112} sizes="112px" priority className="mx-auto mb-4 size-28 rounded-full border-[3px] border-[#f2c94c] bg-[#1a0830] object-cover shadow-[0_10px_36px_rgba(242,201,76,.35)]" />
          )}
          <h1 className="font-serif text-[31px] leading-tight lg:text-[42px]">{landing.h1}</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#fff6dc]/80">{landing.lead}</p>
          {landing.story && !esRaton && (
            <section aria-labelledby="historia" className="mt-9">
              <h2 id="historia" className="mb-2 font-serif text-[24px] text-[#f6d77a]">{landing.story.title}</h2>
              {landing.story.paragraphs.map((x) => (
                <p key={x} className="mb-3 text-[15px] leading-relaxed text-[#fff6dc]/80">{x}</p>
              ))}
            </section>
          )}

          <Link href={cta} className={BTN}>{ui.ctaTop}</Link>
          <p className="mt-2 text-[13px] text-[#fff6dc]/60">{ui.freeLine(pay)}</p>
          {landing.countdown && <Countdown {...landing.countdown} units={ui.cdUnits} todayText={ui.cdToday} />}
        </header>

        {demoCharacter && (
          <div className="mt-9">
            <VoiceDemo initialCharacter={demoCharacter} />
          </div>
        )}

        {esRaton && ejemplo}

        <section aria-labelledby="pasos" className="mt-9">
          <h2 id="pasos" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">{ui.stepsTitle}</h2>
          <ol className="grid gap-2.5 lg:grid-cols-3">
            {landing.steps.map(([t, d], i) => (
              <li key={t} className={`flex gap-3 ${CARD}`}>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f6d77a] text-[17px] font-extrabold text-[#2a0f4a]">{i + 1}</span>
                <span>
                  <span className="block text-[16px] font-bold">{t}</span>
                  <span className="mt-0.5 block text-[13.5px] leading-snug text-[#fff6dc]/75">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {!esRaton && ejemplo}

        {esRaton && landing.story && (
          <section aria-labelledby="historia" className="mt-9 text-center">
            <h2 id="historia" className="mb-2 font-serif text-[24px] text-[#f6d77a]">{landing.story.title}</h2>
            {landing.story.paragraphs.map((x) => (
              <p key={x} className="mb-3 text-[15px] leading-relaxed text-[#fff6dc]/80">{x}</p>
            ))}
          </section>
        )}

        <section aria-labelledby="ideas" className="mt-9">
          <h2 id="ideas" className="mb-1 text-center font-serif text-[24px] text-[#f6d77a]">{landing.ideasTitle ?? ui.ideasTitle}</h2>
          <p className="mb-3 text-center text-[13.5px] text-[#fff6dc]/65">{landing.ideasHint ?? ui.ideasHint}</p>
          <ul className="grid gap-2.5 lg:grid-cols-2">
            {landing.ideas.map((idea) => (
              <li key={idea.situation} className={CARD}>
                <p className="text-[13px] font-bold uppercase tracking-wide text-[#f6d77a]">{idea.situation}</p>
                <p className="mt-1 text-[14.5px] leading-snug text-[#fff6dc]/90">{idea.text}</p>
                <CopyButton text={idea.text} label={ui.copy} doneLabel={ui.copied} />
              </li>
            ))}
          </ul>
        </section>

        {landing.sections?.map((sec) => (
          <section key={sec.id} aria-labelledby={sec.id} className="mt-9">
            <h2 id={sec.id} className="mb-2 font-serif text-[24px] text-[#f6d77a]">{sec.title}</h2>
            <p className="text-[15px] leading-relaxed text-[#fff6dc]/90">{sec.answer}</p>
            {sec.paragraphs?.map((x) => (
              <p key={x} className="mt-3 text-[15px] leading-relaxed text-[#fff6dc]/80">{x}</p>
            ))}
            {sec.items && (
              <ul className="mt-3 grid gap-2.5">
                {sec.items.map((x) => (
                  <li key={x} className={`text-[14.5px] leading-snug text-[#fff6dc]/85 ${CARD}`}>{x}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section aria-labelledby="extra" className="mt-9">
          <h2 id="extra" className="mb-2 font-serif text-[24px] text-[#f6d77a]">{landing.extra.title}</h2>
          <p className="text-[15px] leading-relaxed text-[#fff6dc]/80">{landing.extra.text}</p>
          {landing.links && (
            <ul className="mt-3 space-y-1">
              {landing.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-[14.5px] text-[#f6d77a] underline underline-offset-2">{l.label}</Link></li>
              ))}
            </ul>
          )}
          <Link href={cta} className={BTN}>{ui.ctaBottom}</Link>
        </section>

        <section aria-labelledby="faq" className="mt-9">
          <h2 id="faq" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">{ui.faqTitle}</h2>
          <div className="space-y-2">
            {faqs.map((f) => (
              <details key={f.q} className={CARD}>
                <summary className="cursor-pointer text-[15.5px] font-bold">{f.q}</summary>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#fff6dc]/80">{f.a}</p>
              </details>
            ))}
          </div>
          {ui.moreLinks && <p className="mt-3 text-center text-[13px] text-[#fff6dc]/60">Más detalles en <Link href={ui.moreLinks[0]} className="underline underline-offset-2">privacidad</Link> y <Link href={ui.moreLinks[1]} className="underline underline-offset-2">cómo funciona</Link>.</p>}
        </section>

        {others.length > 0 && (
        <nav aria-label={ui.moreTitle} className="mt-9">
          <h2 className="mb-3 text-center font-serif text-[22px] text-[#f6d77a]">{ui.moreTitle}</h2>
          <ul className="grid gap-2 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.id}>
                <Link href={o.path} className="flex min-h-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[.05] px-3 text-center text-[14px] font-semibold active:scale-[0.98]">{o.title.replace(' · Chat', '')}</Link>
              </li>
            ))}
          </ul>
        </nav>
        )}

        <footer className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[13px] text-[#fff6dc]/55">
          {ui.footer.map(([href, label]) => (
            <Link key={href} href={href} className="underline underline-offset-2">{label}</Link>
          ))}
          {lang === 'es' && <PieProyecto className="w-full text-center" />}
        </footer>
      </div>
      {lang === 'es' && <AyudaChat superficie="landing" />}
    </div>
  );
}
