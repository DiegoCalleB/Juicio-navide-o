import type { Metadata, Viewport } from 'next';
import { HomeFaq } from '@/components/seo/HomeFaq';
import Link from 'next/link';
import { familiasAbiertas, portalesAbiertos, track } from '@/lib/metrics';
import { Retrato } from '@/components/features/royal-chat/RetratoTarjeta';
import { LocaleSwitch } from '@/components/features/royal-chat/LocaleSwitch';
import { DonateCard } from '@/components/features/royal-chat/DonateCard';
import { billingInfo } from '@/lib/billing';
import { Countdown } from '@/components/seo/Countdown';
import { MasPersonajes } from '@/components/seo/MasPersonajes';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = {
  title: { absolute: 'Línea Mágica · Magical Christmas messages' },
  description: 'Santa Claus and a mischievous elf write to your little one this Christmas, right in their own private chat.',
  openGraph: { type: 'website', url: '/en', siteName: 'Línea Mágica', locale: 'en_GB', title: 'Línea Mágica · Magical Christmas messages', description: 'Santa Claus and a mischievous elf write to your little one this Christmas.' },
  alternates: { canonical: '/en', languages: { en: '/en', it: '/it', fr: '/fr', es: '/', 'x-default': '/' } },
};

const STEPS: [string, string, string][] = [
  ['1', 'Open their portal', "Just your child's first name and who you'd like to write to them: Santa or the elf. One minute."],
  ['2', 'Give them their link', 'A private link that is only theirs. Santa or the elf greet them by name.'],
  ['3', 'You choose what they say', "With your child's name, likes and little stories. You decide when each message arrives."],
];

/** Portada en inglés: magia primero y, debajo, los tres pasos para los adultos (igual que la portada en español). */
export default async function EnglishHome() {
  await track('landing', { src: 'en' });
  const portales = await portalesAbiertos();
  const familias = await familiasAbiertas();
  const donations = billingInfo().donations;
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8 lg:max-w-3xl lg:pt-14">
        <div className="mb-4 flex items-center justify-between gap-2">
          <LocaleSwitch />
          {donations && <a href="#donar" className="inline-flex min-h-10 items-center px-1.5 text-[12.5px] font-semibold text-[#f6d77a] underline-offset-2 hover:underline">Support</a>}
        </div>
        <header className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[.25em] text-[#f6d77a]">Línea Mágica</p>
          <h1 className="mt-3 font-serif text-[34px] leading-tight lg:text-[44px]">Santa and a mischievous elf are ready to write to your little one</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#fff6dc]/80">A private chat, just for them, with real Christmas magic. Totally free for now.</p>
          <Link href="/en/start" className="mx-auto mt-5 flex min-h-14 max-w-sm items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[17px] font-extrabold text-[#2a0f4a] shadow-lg active:scale-[0.99]">
            Create my child's magic portal
          </Link>
          {familias >= 100 && (
            <p className="mt-3 text-[14px] font-bold text-[#f6d77a]">More than {Math.floor(familias / 10) * 10} families have already opened their magic portal</p>
          )}
          {portales >= 100 && (
            <p className={familias >= 100 ? 'mt-1 text-[13px] font-semibold text-[#f6d77a]/80' : 'mt-3 text-[13.5px] font-semibold text-[#f6d77a]'}>In all, more than {Math.floor(portales / 10) * 10} portals opened, one for each little one</p>
          )}
          <p className="mt-2 text-[13px] text-[#fff6dc]/60">Free · private · no account needed</p>
          <Countdown title="Christmas Eve is in…" dateText="Christmas Eve · 24 December" month={12} day={24} units={['days', 'hours', 'min', 'sec']} todayText="It’s today!" />
        </header>

        <section aria-labelledby="who" className="mt-9 grid gap-3 sm:grid-cols-3">
          <h2 id="who" className="sr-only">Who writes</h2>
          <Link href="/en/santa-claus" className="block rounded-2xl border border-white/10 bg-white/[.05] p-4 text-center active:scale-[0.99]">
            <Retrato id="papa_noel" />
            <p className="mt-1 font-serif text-xl text-[#f6d77a]">Santa Claus</p>
            <p className="mt-1 text-[14px] leading-snug text-[#fff6dc]/75">Messages from the North Pole, with news from the workshop and his reindeer.</p>
          </Link>
          <Link href="/en/elf" className="block rounded-2xl border border-white/10 bg-white/[.05] p-4 text-center active:scale-[0.99]">
            <Retrato id="duende_chispa" />
            <p className="mt-1 font-serif text-xl text-[#f6d77a]">The mischievous elf</p>
            <p className="mt-1 text-[14px] leading-snug text-[#fff6dc]/75">A new hiding place and a new bit of mischief every morning.</p>
          </Link>
          <Link href="/en/tooth-fairy" className="block rounded-2xl border border-white/10 bg-white/[.05] p-4 text-center active:scale-[0.99]">
            <Retrato id="tooth_fairy" />
            <p className="mt-1 font-serif text-xl text-[#f6d77a]">The Tooth Fairy</p>
            <p className="mt-1 text-[14px] leading-snug text-[#fff6dc]/75">For the night a tooth falls out: a message from Fairyland and a surprise under the pillow.</p>
          </Link>
        </section>

        <nav aria-label="Guides" className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[14px]">
          <Link href="/en/personalized-santa-message" className="underline underline-offset-2">Personalized Santa message</Link>
          <Link href="/en/personalized-santa-audio" className="underline underline-offset-2">Personalized Santa audio</Link>
          <Link href="/en/elf-messages" className="underline underline-offset-2">Elf messages</Link>
          <Link href="/en/tooth-fairy-message" className="underline underline-offset-2">Tooth Fairy message</Link>
          <Link href="/en/santa-video-call-alternative" className="underline underline-offset-2">Santa video call alternative</Link>
        </nav>

        <section aria-labelledby="steps" className="mt-9">
          <h2 id="steps" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">It's that easy</h2>
          <ol className="grid gap-2.5 lg:grid-cols-3">
            {STEPS.map(([n, t, d]) => (
              <li key={n} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f6d77a] text-[17px] font-extrabold text-[#2a0f4a]">{n}</span>
                <span>
                  <span className="block text-[16px] font-bold">{t}</span>
                  <span className="mt-0.5 block text-[13.5px] leading-snug text-[#fff6dc]/75">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <Link href="/en/start" className="mx-auto mt-4 flex min-h-14 max-w-sm items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[17px] font-extrabold text-[#2a0f4a] shadow-lg active:scale-[0.99]">
            Create my child's magic portal
          </Link>
        </section>

        {donations && (
          <section id="donar" aria-label="Support" className="mt-10 scroll-mt-4">
            <DonateCard publico />
          </section>
        )}

        <MasPersonajes lang="en" />

        <section aria-labelledby="santa-letter" className="mt-10">
          <h2 id="santa-letter" className="mb-2 text-center font-serif text-[24px] text-[#f6d77a]">A letter from Santa for your child</h2>
          <p className="mx-auto max-w-2xl text-center text-[15px] leading-relaxed text-[#fff6dc]/85">
            Santa can write to your child by name, in a private chat that only your family opens. Start with a short letter, then let him keep the conversation going.
          </p>
          <blockquote className="mx-auto mt-4 max-w-2xl rounded-2xl border border-white/10 bg-white/[.05] p-4 text-[14.5px] leading-relaxed text-[#fff6dc]/90">
            Dear [Name], this year I have been watching you very carefully from the North Pole. Keep being kind, and keep your sleigh bells ready. Love, Santa Claus.
          </blockquote>
        </section>

        <HomeFaq lang="en" path="/en" />

        <footer className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[13px] text-[#fff6dc]/55">
          <Link href="/en/privacy" className="underline underline-offset-2">Privacy</Link>
          <Link href="/en/terms" className="underline underline-offset-2">Terms of use</Link>
          <Link href="/" className="underline underline-offset-2">Español</Link>
        </footer>
      </div>
    </div>
  );
}
