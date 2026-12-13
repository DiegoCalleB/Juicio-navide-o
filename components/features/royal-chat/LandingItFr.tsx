import Link from 'next/link';
import { HomeFaq } from '@/components/seo/HomeFaq';
import { LocaleSwitch } from '@/components/features/royal-chat/LocaleSwitch';
import { Retrato } from './RetratoTarjeta';

/** Página de cada personaje según idioma y personaje (las tarjetas de la portada llevan a ella). */
const PAGINA: Record<string, string> = {
  'it:papa_noel': '/it/babbo-natale',
  'it:duende_chispa': '/it/elfo',
  'it:befana': '/it/befana',
  'fr:papa_noel': '/fr/pere-noel',
  'fr:duende_chispa': '/fr/lutin',
  'fr:san_nicolas': '/fr/saint-nicolas',
};
import { Countdown } from '@/components/seo/Countdown';
import { MasPersonajes } from '@/components/seo/MasPersonajes';
import { familiasAbiertas, portalesAbiertos, track } from '@/lib/metrics';
import { billingInfo } from '@/lib/billing';
import { DonateCard } from './DonateCard';

type Lang = 'it' | 'fr';

const COPY = {
  it: {
    support: 'Sostieni',
    brand: 'Línea Mágica',
    h1: 'La Befana, Babbo Natale e un elfo birichino sono pronti a scrivere al tuo piccolo',
    sub: 'Una chat privata, solo per lui o per lei, con la vera magia del Natale. Gratis per ora.',
    cta: 'Apri il portale magico di mio figlio',
    fam: (n: number) => `Più di ${n} famiglie hanno già aperto il loro portale magico`,
    por: (n: number) => `In tutto, più di ${n} portali aperti, uno per ogni piccolo`,
    free: 'Gratis · privato · senza registrazione',
    who: 'Chi scrive',
    cards: [
      ['befana', 'La Befana', 'Messaggi dalla notte dell’Epifania, con calze, carbone dolce e tanta strada fatta sulla scopa.'],
      ['papa_noel', 'Babbo Natale', 'Notizie dal Polo Nord: l’officina, le renne e la lista dei desideri.'],
      ['duende_chispa', 'L’elfo birichino', 'Un nuovo nascondiglio e una nuova marachella ogni mattina.'],
    ] as [string, string, string][],
    stepsTitle: 'Facile così',
    steps: [
      ['1', 'Apra il portale', 'Basta il nome di suo figlio e chi vuole che gli scriva. Un minuto.'],
      ['2', 'Gli dia il suo link', 'Un link privato, solo suo. Il personaggio lo saluta per nome.'],
      ['3', 'Scelga cosa dire', 'Con il nome, i gusti e le piccole storie del bambino. Decide Lei quando arriva ogni messaggio.'],
    ] as [string, string, string][],
    privacy: 'Privacy',
    terms: 'Condizioni d’uso',
    start: '/it/start',
    landing: ['/it/befana', 'Chat con la Befana'] as [string, string],
    privacyHref: '/it/privacy',
    termsHref: '/it/termini',
  },
  fr: {
    support: 'Soutenir',
    brand: 'Línea Mágica',
    h1: 'Saint Nicolas, le Père Noël et un lutin espiègle sont prêts à écrire à votre petit',
    sub: 'Une discussion privée, rien que pour lui ou pour elle, avec la vraie magie de Noël. Gratuit pour le moment.',
    cta: 'Ouvrir le portail magique de mon enfant',
    fam: (n: number) => `Plus de ${n} familles ont déjà ouvert leur portail magique`,
    por: (n: number) => `Au total, plus de ${n} portails ouverts, un par enfant`,
    free: 'Gratuit · privé · sans inscription',
    who: 'Qui écrit',
    cards: [
      ['san_nicolas', 'Saint Nicolas', 'Des messages de la nuit du 5 au 6 décembre, avec chocolats, mandarines et pain d’épices.'],
      ['papa_noel', 'Le Père Noël', 'Des nouvelles du pôle Nord : l’atelier, les rennes et la liste de cadeaux.'],
      ['duende_chispa', 'Le lutin espiègle', 'Une nouvelle cachette et une nouvelle bêtise chaque matin.'],
    ] as [string, string, string][],
    stepsTitle: 'Simple comme bonjour',
    steps: [
      ['1', 'Ouvrez le portail', 'Il suffit du prénom de votre enfant et du personnage qui lui écrira. Une minute.'],
      ['2', 'Donnez-lui son lien', 'Un lien privé, rien que pour lui. Le personnage le salue par son prénom.'],
      ['3', 'Choisissez ce qu’il dit', 'Avec le prénom, les goûts et les petites histoires de l’enfant. Vous décidez quand chaque message arrive.'],
    ] as [string, string, string][],
    privacy: 'Confidentialité',
    terms: 'Conditions d’utilisation',
    start: '/fr/start',
    landing: ['/fr/saint-nicolas', 'Discuter avec Saint Nicolas'] as [string, string],
    privacyHref: '/fr/confidentialite',
    termsHref: '/fr/conditions',
  },
} as const;

const BTN = 'mx-auto mt-5 flex min-h-14 max-w-sm items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-4 text-center text-[17px] font-extrabold text-[#2a0f4a] shadow-lg active:scale-[0.99]';

/** Portada en italiano o francés: la magia primero y, debajo, los tres pasos para los adultos. Solo texto, sin voces. */
export async function LandingItFr({ lang }: { lang: Lang }) {
  const T = COPY[lang];
  await track('landing', { src: lang });
  const [portales, familias] = await Promise.all([portalesAbiertos(), familiasAbiertas()]);
  const donations = billingInfo().donations;
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8 lg:max-w-3xl lg:pt-14">
        <div className="mb-4 flex items-center justify-between gap-2">
          <LocaleSwitch />
          {donations && <a href="#donar" className="inline-flex min-h-10 items-center px-1.5 text-[12.5px] font-semibold text-[#f6d77a] underline-offset-2 hover:underline">{T.support}</a>}
        </div>
        <header className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[.25em] text-[#f6d77a]">{T.brand}</p>
          <h1 className="mt-3 font-serif text-[32px] leading-tight lg:text-[42px]">{T.h1}</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#fff6dc]/80">{T.sub}</p>
          <Link href={T.start} className={BTN}>{T.cta}</Link>
          {familias >= 100 && <p className="mt-3 text-[14px] font-bold text-[#f6d77a]">{T.fam(Math.floor(familias / 10) * 10)}</p>}
          {portales >= 100 && <p className={familias >= 100 ? 'mt-1 text-[13px] font-semibold text-[#f6d77a]/80' : 'mt-3 text-[13.5px] font-semibold text-[#f6d77a]'}>{T.por(Math.floor(portales / 10) * 10)}</p>}
          <p className="mt-2 text-[13px] text-[#fff6dc]/60">{T.free}</p>
          {lang === 'it' ? <Countdown title="La Vigilia di Natale è tra…" dateText="Vigilia di Natale · 24 dicembre" month={12} day={24} units={['giorni', 'ore', 'min', 'sec']} todayText="È oggi!" /> : <Countdown title="Le réveillon de Noël, c’est dans…" dateText="Réveillon de Noël · 24 décembre" month={12} day={24} units={['jours', 'heures', 'min', 'sec']} todayText="C’est aujourd’hui !" />}
        </header>

        <section aria-labelledby="who" className="mt-9 grid gap-3 sm:grid-cols-3">
          <h2 id="who" className="sr-only">{T.who}</h2>
          {T.cards.map(([id, name, text]) => {
            const href = PAGINA[`${lang}:${id}`];
            const cuerpo = (
              <>
                <Retrato id={id as 'papa_noel' | 'duende_chispa' | 'befana' | 'san_nicolas'} />
                <p className="mt-1 font-serif text-xl text-[#f6d77a]">{name}</p>
                <p className="mt-1 text-[14px] leading-snug text-[#fff6dc]/75">{text}</p>
              </>
            );
            return href ? (
              <Link key={name} href={href} className="block rounded-2xl border border-white/10 bg-white/[.05] p-4 text-center active:scale-[0.99]">{cuerpo}</Link>
            ) : (
              <div key={name} className="rounded-2xl border border-white/10 bg-white/[.05] p-4 text-center">{cuerpo}</div>
            );
          })}
        </section>

        <section aria-labelledby="steps" className="mt-9">
          <h2 id="steps" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">{T.stepsTitle}</h2>
          <ol className="grid gap-2.5 lg:grid-cols-3">
            {T.steps.map(([num, t, d]) => (
              <li key={num} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f6d77a] text-[17px] font-extrabold text-[#2a0f4a]">{num}</span>
                <span>
                  <span className="block text-[16px] font-bold">{t}</span>
                  <span className="mt-0.5 block text-[13.5px] leading-snug text-[#fff6dc]/75">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <Link href={T.start} className={BTN}>{T.cta}</Link>
        </section>

        {donations && (
          <section id="donar" aria-label={T.support} className="mt-10 scroll-mt-4">
            <DonateCard publico />
          </section>
        )}

        <MasPersonajes lang={lang === 'it' ? 'it' : 'fr'} />

        <HomeFaq lang={lang} path={`/${lang}`} />

        <footer className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[13px] text-[#fff6dc]/55">
          <Link href={T.landing[0]} className="underline underline-offset-2">{T.landing[1]}</Link>
          <Link href={T.privacyHref} className="underline underline-offset-2">{T.privacy}</Link>
          <Link href={T.termsHref} className="underline underline-offset-2">{T.terms}</Link>
        </footer>
      </div>
    </div>
  );
}
