import Link from 'next/link';
import { BRAND, heroFor } from '@/lib/brand';
import { CHARACTERS, resolveCharacter } from '@/lib/characters';
import { regionalize, type Locale } from '@/lib/i18n';
import { DemoChat } from './DemoChat';
import { LocaleSwitch } from './LocaleSwitch';
import type { BillingInfo } from './PassOffer';
import { demoFor } from './demoData';

export function RoyalLanding({ locale, now }: { billing?: BillingInfo; locale: Locale; now: Date }) {
  // Decisión del dueño: sin pregunta de edad ni fricciones. «Mi cuenta» (arriba) y «Condiciones de uso» (abajo)
  // se ven siempre; la zona de cuenta sigue detrás de la puerta de /mayores.
  const r = (t: string) => regionalize(t, locale);
  const hero = heroFor(now);
  const demoCharacter = hero.phase === 'elf' || hero.phase === 'elf-pre' ? 'duende_chispa' : hero.phase === 'reyes' ? 'melchor' : hero.phase === 'raton' ? 'raton_perez' : 'papa_noel';
  const demoGroup = demoCharacter === 'duende_chispa' ? 'duende' : demoCharacter === 'melchor' ? 'reyes' : demoCharacter === 'raton_perez' ? 'raton' : 'noel';
  const demo = resolveCharacter(CHARACTERS[demoCharacter], { alias: 'Chispa', gender: 'm', locale });
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#120822]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 lg:max-w-6xl lg:px-10 lg:pt-6">
        <div className="mb-3 flex justify-end lg:mb-0">
          <Link href="/mayores" className="inline-flex min-h-10 items-center px-1 text-[13.5px] text-[#fff6dc]/65 underline-offset-2 hover:underline">Mi cuenta</Link>
        </div>
        <div className="lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-8">
        <header className="mb-6 text-center lg:mb-0 lg:text-left">
          <p className="font-serif text-[20px] leading-none text-[#f6d77a]">{BRAND}</p>
          <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[.22em] text-[#f6d77a]/75">{hero.tagline}</p>
          <h1 className="mt-4 font-serif text-[30px] leading-[1.12] text-[#fff6dc] lg:mt-8 lg:text-[56px] lg:leading-[1.06]">{hero.title}</h1>
          {hero.countdown && (
            <p className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full lg:mx-0 lg:mt-5 border border-[#7ee2a8]/50 bg-[#7ee2a8]/10 px-3 py-1 text-[12.5px] font-bold text-[#7ee2a8]">
              {hero.countdown}
            </p>
          )}
          <p className="mx-auto mt-3 max-w-[22rem] text-[15px] leading-relaxed text-[#fff6dc]/75 lg:mx-0 lg:mt-5 lg:max-w-lg lg:text-[19px]">
            {r(hero.subtitle)}
          </p>
          <Link href="/crear" className="mt-5 flex min-h-14 items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-6 text-[17px] font-extrabold text-[#2a0f4a] shadow-lg transition hover:brightness-105 active:scale-[0.99] lg:mt-8 lg:inline-flex lg:min-h-14 lg:px-10">
            Abre el portal de tu peque · 3 días gratis
          </Link>
          <p className="mt-2 text-[12.5px] text-[#fff6dc]/65">Sin tarjeta · solo el nombre de pila · se borra solo</p>
          <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[14px] lg:justify-start">
            <Link href="/prueba" className="font-semibold text-[#f6d77a] underline underline-offset-2">Cómo funciona y por qué es privado</Link>
            <Link href="/diario-de-chispa" className="text-[#fff6dc]/75 underline underline-offset-2">Lee el diario de Chispa</Link>
          </div>
          <ul aria-label="Rincones del Polo Norte" className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
            {([['chistes', 'Chistes del elfo'], ['adivinanzas', 'Adivinanzas'], ['renos', 'Los renos'], ['mapa', 'El mapa']] as const).map(([id, label]) => (
              <li key={id}>
                <Link href={`/polo-norte#${id}`} className="inline-flex min-h-9 items-center rounded-full border border-[#f6d77a]/35 px-3.5 text-[13px] font-semibold text-[#f6d77a]/90">{label}</Link>
              </li>
            ))}
          </ul>
        </header>

        <section aria-labelledby="demo-title" className="mb-8 lg:mx-auto lg:mb-0 lg:w-full lg:max-w-[26rem]">
          <h2 id="demo-title" className="mb-2.5 text-center text-[12px] font-semibold uppercase tracking-widest text-[#fff6dc]/55">
            Un mensaje {demo.deName}
          </h2>
          <DemoChat embedded character={demo} childName="Lucía" initial={demoFor(demoGroup)} />
          <Link href="/crear" className="mt-5 flex min-h-14 items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-6 text-[17px] font-extrabold text-[#2a0f4a] shadow-lg active:scale-[0.99]">
            Quiero que {demo.shortName} le escriba a mi peque
          </Link>
          <p className="mt-2 text-center text-[12.5px] text-[#fff6dc]/65">3 días gratis · sin tarjeta · <Link href="/prueba" className="underline underline-offset-2">cómo funciona</Link></p>
        </section>
        </div>

        <footer className="mt-6 space-y-3 border-t border-white/10 pt-5 text-center text-[12.5px] text-[#fff6dc]/45">
          <LocaleSwitch />
          <nav aria-label="Más" className="flex justify-center">
            <Link href="/terminos" className="inline-flex min-h-10 items-center text-[13px] text-[#fff6dc]/60 underline-offset-2 hover:underline">Condiciones de uso</Link>
          </nav>
          <p>Con cariño, desde el Polo Norte.</p>
        </footer>
      </div>
    </div>
  );
}
