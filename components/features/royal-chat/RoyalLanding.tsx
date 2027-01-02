import { Fragment } from 'react';
import Link from 'next/link';
import { HomeFaq } from '@/components/seo/HomeFaq';
import { BRAND, heroFor } from '@/lib/brand';
import { PLANAZO_LOGO_SRC, PEQUEPLAN_ICON_SRC, LADIVERSIVA_LOGO_SRC, PEQUEPLANES_LOGO_SRC, SORTIRAMBNENS_LOGO_SRC, AGENDA_NAVARRA_LOGO_SRC, BILBAO_PLANES_LOGO_SRC, PEQUESBADAJOZ_LOGO_SRC, PITURDA_LOGO_SRC, MIMUNDOPLANPEQUES_LOGO_SRC } from '@/lib/mediosLogos';
import { regionalize, type Locale } from '@/lib/i18n';
import { CompartirPortada } from './CompartirPortada';
import { DiarioEnPortada } from './DiarioEnPortada';
import { DemoDoble } from './DemoDoble';
import { LocaleSwitch } from './LocaleSwitch';
import { PresenciaEnVivo } from './PresenciaEnVivo';
import { RedesPie } from './RedesPie';
import { VoiceDemo } from './VoiceDemo';
import { ShareBar } from '@/components/features/ShareBar';
import { AyudaChat } from '../AyudaChat';
import { SrcKeeper } from '../SrcKeeper';
import { TrackedLink } from '../TrackedLink';
import { PieProyecto } from '../PieProyecto';
import { BTN_PRIMARY, CARD, SECTION_TITLE } from '../ui';
import type { BillingInfo } from './PassOffer';

/** CTA compacto del héroe (limpieza «Marie Kondo», dic-2026): el primer pantallazo lleva ya un botón de crear. */
const BTN_COMPACT =
  'flex min-h-11 w-full items-center justify-center rounded-full bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-5 text-center text-[15px] font-extrabold leading-tight text-[#2a0f4a] shadow-[0_6px_22px_rgba(217,162,58,.28)] transition hover:brightness-105 active:scale-[0.99]';

/** Enlace de texto del pie, como los que ya vivían ahí. */
const PIE_LINK = 'inline-flex min-h-10 items-center px-3 text-[13px] text-[#fff6dc]/60 underline-offset-2 hover:underline';

/** Personajes de otros países: salen del cuerpo de la portada y viven en el pie (sin duplicar destinos). */
const OTROS_PAISES: readonly { lang: string; title: string; links: readonly (readonly [string, string])[] }[] = [
  { lang: 'en', title: 'English', links: [['/en/santa-claus', 'Santa Claus'], ['/en/elf', 'The mischievous elf'], ['/en/tooth-fairy', 'The Tooth Fairy']] },
  { lang: 'it', title: 'Italiano', links: [['/it/babbo-natale', 'Babbo Natale'], ['/it/elfo', 'L’elfo birichino'], ['/it/befana', 'La Befana']] },
  { lang: 'fr', title: 'Français', links: [['/fr/pere-noel', 'Père Noël'], ['/fr/lutin', 'Le lutin espiègle'], ['/fr/saint-nicolas', 'Saint-Nicolas']] },
];

/** Destinos que el pie ya enlaza: la nube de destacados que baja de «¿Qué es…?» no los repite. */
const PIE_HREFS = new Set(['/cuanto-deja-el-ratoncito-perez', '/cuenta-atras-reyes-magos', '/seres-magicos', '/chat-rey-melchor', '/chat-rey-gaspar', '/chat-rey-baltasar', '/recursos', '/guia', '/diario-de-chispa', '/ideas-elfo', '/carta-elfo-travieso', '/carta-papa-noel', '/carta-reyes-magos', '/carta-ratoncito-perez', '/polo-norte', '/terminos', '/contacto']);

export function RoyalLanding({ billing, locale, now, portales = 0, familias = 0, peques = 0, origen }: { billing?: BillingInfo; locale: Locale; now: Date; portales?: number; familias?: number; peques?: number; origen?: string }) {
  // Decisión del dueño: sin pregunta de edad ni fricciones. «Mi cuenta» (arriba) y «Condiciones de uso» (abajo)
  // se ven siempre.
  const r = (t: string) => regionalize(t, locale);
  const hero = heroFor(now);
  // Los botones de «abrir portal» llevan el origen de la visita para saber qué red trae portales.
  const crearHref = origen && origen !== 'web' && origen !== 'directo' ? `/crear?src=${origen}` : '/crear';
  // Escaparate de temporada: el protagonista manda en los enlaces destacados y los demás quedan
  // visibles como secundarios (nunca se esconde ni se mueve ninguna página).
  const DESTACADOS: Record<string, readonly (readonly [string, string])[]> = {
    noel: [['/chat-papa-noel', 'Chat con Papá Noel'], ['/audio-papa-noel-personalizado', 'Audio de Papá Noel'], ['/ideas-elfo', 'Trastadas del elfo'], ['/mensajes-elfo-travieso', 'Mensajes del elfo'], ['/chat-reyes-magos', 'Chat con los Reyes Magos'], ['/cuenta-atras-reyes-magos', 'Cuenta atrás de Reyes'], ['/chat-ratoncito-perez', 'Chat con el Ratoncito Pérez'], ['/sobre-linea-magica', 'Qué es Línea Mágica']],
    reyes: [['/hablar-con-los-reyes-magos', 'Hablar con los Reyes Magos'], ['/chat-reyes-magos', 'Chat con los Reyes Magos'], ['/mensaje-reyes-magos-personalizado', 'Mensaje de los Reyes'], ['/cuenta-atras-reyes-magos', 'Cuenta atrás de Reyes'], ['/chat-papa-noel', 'Chat con Papá Noel'], ['/chat-elfo-navidad', 'Chat con el elfo'], ['/ideas-elfo', 'Trastadas del elfo'], ['/chat-ratoncito-perez', 'Chat con el Ratoncito Pérez'], ['/sobre-linea-magica', 'Qué es Línea Mágica']],
    raton: [['/chat-ratoncito-perez', 'Chat con el Ratoncito Pérez'], ['/cuanto-deja-el-ratoncito-perez', 'Cuánto deja el Ratoncito'], ['/chat-papa-noel', 'Chat con Papá Noel'], ['/chat-reyes-magos', 'Chat con los Reyes Magos'], ['/chat-elfo-navidad', 'Chat con el elfo'], ['/ideas-elfo', 'Trastadas del elfo'], ['/seres-magicos', 'Todos los seres mágicos'], ['/sobre-linea-magica', 'Qué es Línea Mágica']],
  };
  const destacados = DESTACADOS[hero.phase] ?? [['/chat-elfo-navidad', 'Chat con el elfo'], ['/ideas-elfo', 'Trastadas del elfo'], ['/mensajes-elfo-travieso', 'Mensajes del elfo'], ['/chat-papa-noel', 'Chat con Papá Noel'], ['/audio-papa-noel-personalizado', 'Audio de Papá Noel'], ['/chat-reyes-magos', 'Chat con los Reyes Magos'], ['/chat-ratoncito-perez', 'Chat con el Ratoncito Pérez'], ['/sobre-linea-magica', 'Qué es Línea Mágica']] as const;
  // En el pie solo bajan los destacados que el pie aún no enlaza (la nube sale del cuerpo, sin duplicados).
  const destacadosPie = destacados.filter(([href]) => !PIE_HREFS.has(href));
  const SECUNDARIO: Record<string, readonly [string, string, string]> = {
    noel: ['El elfo travieso sigue con sus trastadas hasta el 24', '/ideas-elfo', 'Ver las trastadas'],
    reyes: ['Papá Noel ya descansa en el Polo Norte; ahora escriben los Reyes', '/cuenta-atras-reyes-magos', 'Cuenta atrás de Reyes'],
    raton: ['Y en Navidad vuelven Papá Noel, el elfo y los Reyes', '/seres-magicos', 'Todos los seres mágicos'],
  };
  const secundario = SECUNDARIO[hero.phase];
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#120822]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <SrcKeeper src={origen} />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 lg:max-w-6xl lg:px-10 lg:pt-6">
        <div className="mb-5 flex items-center justify-between gap-2 lg:mb-0">
          <LocaleSwitch />
          <nav aria-label="Cuenta" className="flex shrink-0 items-center whitespace-nowrap text-[12.5px]">
            {billing?.donations && <Link href="/mayores" className="inline-flex min-h-10 items-center px-1.5 font-semibold text-[#f6d77a] underline-offset-2 hover:underline">{locale === 'en' ? 'Support' : 'Apoyar'}</Link>}
            <Link href="/mayores" className="inline-flex min-h-10 items-center px-1.5 text-[#fff6dc]/65 underline-offset-2 hover:underline">Mi cuenta</Link>
          </nav>
        </div>
        <div className="lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-8">
        <header className="text-center lg:text-left">
          <div className="flex items-center justify-center gap-2.5 lg:justify-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-128.png" width={44} height={44} alt="" className="size-11 shrink-0 rounded-full shadow-[0_2px_14px_rgba(246,215,122,.25)]" />
            <p className="font-serif text-[22px] leading-none text-[#f6d77a]">{BRAND}</p>
          </div>
          <h1 className="mt-5 text-balance font-serif text-[30px] leading-[1.12] text-[#fff6dc] lg:mt-8 lg:text-[56px] lg:leading-[1.06]">{hero.title}</h1>
          {hero.countdown && (
            <p className="mx-auto mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#7ee2a8]/50 bg-[#7ee2a8]/10 px-3 py-1 text-[12.5px] font-bold text-[#7ee2a8] lg:mx-0">
              {hero.countdown}
            </p>
          )}
          <p className="mx-auto mt-4 max-w-[21rem] text-balance text-[15.5px] leading-snug text-[#fff6dc]/75 lg:mx-0 lg:mt-5 lg:max-w-lg lg:text-[19px]">
            {r('Tú escribes el texto y a tu peque le llega con la voz del personaje, en directo.')}
          </p>
          {hero.cabalgata && (
            <p className="mx-auto mt-3 max-w-[21rem] text-balance text-[15.5px] font-semibold leading-snug text-[#f6d77a] lg:mx-0 lg:max-w-lg lg:text-[19px]">
              {hero.subtitle}
            </p>
          )}
          <PresenciaEnVivo />
          {portales >= 100 && (
            <p className="mt-3 text-[13.5px] font-bold text-[#f6d77a]">Ya hay más de {Math.floor(portales / 10) * 10} portales mágicos abiertos</p>
          )}
          {peques >= 100 && (
            <p className={portales >= 100 ? 'mt-1 text-[13px] font-semibold text-[#f6d77a]/80' : 'mt-3 text-[13px] font-semibold text-[#f6d77a]'}>Más de {Math.floor((peques - 1) / 10) * 10} peques ya están hablando con sus seres mágicos</p>
          )}
          {/* Marie Kondo: el primer pantallazo lleva ya su botón de crear, bajo la prueba social. */}
          <div className="mx-auto mt-5 max-w-sm lg:mx-0 lg:mt-7">
            <TrackedLink href={crearHref} ev="cta_crear" detail="heroe" className={BTN_COMPACT}>Abre el portal de tu peque</TrackedLink>
          </div>
          {/* Compartir la portada, secundario bajo el CTA: el enlace lleva ?src=web_compartir para medir el boca a boca. */}
          <div className="mx-auto mt-3 max-w-sm lg:mx-0">
            <ShareBar variant="single" portada path="/?src=web_compartir" title="Línea Mágica" text="Te paso esto, que es precioso: los Reyes Magos le escriben y le hablan a tu peque por su nombre, en un chat privado que controlas tú 👑" label="Comparte la magia con tus seres queridos" />
          </div>
        </header>

        {(locale === 'es' || locale === 'es-419') && (
          <div className="mt-6 lg:mt-0">
            <VoiceDemo sampleCharacter={hero.defaultCharacter} initialCharacter={hero.phase === 'reyes' ? hero.defaultCharacter : undefined} reyesPrimero={hero.phase === 'reyes'} soloReyes={hero.phase === 'reyes'} />
          </div>
        )}
        </div>

        <div className="mx-auto mb-10 mt-6 max-w-sm lg:mx-0 lg:mt-0">
          <TrackedLink href={crearHref} ev="cta_crear" detail="arriba" className={BTN_PRIMARY}>{hero.cabalgata === 'noche' ? 'Abre el portal de tu peque antes de que lleguen' : 'Abre el portal de tu peque'}</TrackedLink>
          <ul aria-label="Ventajas" className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[12px] text-[#fff6dc]/70 lg:justify-start">
            <li>✓ {billing?.enabled === false ? (billing?.extraPortals ? 'Sus dos seres mágicos, gratis' : 'Gratis por ahora') : '3 días gratis'}</li>
            <li>✓ Sin tarjeta</li>
            <li>✓ Bórralo cuando quieras</li>
          </ul>
          {secundario && (locale === 'es' || locale === 'es-419') && (
            <p className="mt-3 text-[13px] text-[#fff6dc]/70">{secundario[0]} · <Link href={secundario[1]} className="font-semibold text-[#f6d77a] underline underline-offset-2">{secundario[2]}</Link></p>
          )}
        </div>

        {/* Kondo 2 (ene-2027): tras el CTA la portada va prueba → confianza → explicación:
            la demo en vivo y los reportajes suben; los pasos y la definición bajan detrás. */}
        {/* La demo doble en vivo (la misma sala que se incrusta en el portfolio):
            nace como fachada ligera y los iframes solo se montan al tocar su botón,
            así que en reposo no añade ni una petición a la portada. */}
        {(locale === 'es' || locale === 'es-419') && <DemoDoble crearHref={crearHref} />}

        {/* SEO Reyes (ene-2027): bajo la demo, el enlace interno a la guía de la carta,
            la función de la semana. Solo en fase de Reyes: se apaga solo con el giro. */}
        {hero.phase === 'reyes' && (locale === 'es' || locale === 'es-419') && (
          <p className="mx-auto -mt-6 mb-10 max-w-md text-center text-[13.5px] leading-snug text-[#fff6dc]/70 lg:max-w-3xl">
            Y cuando tu peque quiera escribirles él, dentro de su portal le espera su carta:{' '}
            <Link href="/como-escribir-carta-reyes-magos" className="font-semibold text-[#f6d77a] underline underline-offset-2">cómo escribir la carta a los Reyes Magos</Link>
          </p>
        )}

        {locale === 'es' && (
          <section aria-labelledby="reportajes" className="mx-auto mb-10 max-w-md rounded-3xl border border-white/15 bg-white/[.04] p-5 text-center lg:max-w-3xl">
            <h2 id="reportajes" className={SECTION_TITLE}>Reportajes y menciones</h2>
            <p className="mx-auto max-w-2xl text-[15px] leading-relaxed text-[#fff6dc]/85">
              Ya han hablado de Línea Mágica en sus páginas. Esto es lo que dicen:
            </p>
            <nav aria-label="Reportajes sobre Línea Mágica" className="mt-4 flex flex-wrap justify-center gap-2">
              <TrackedLink href="https://www.pequeplanmadrid.es/noticias/especial-navidad-chat-gratis-con-papa-noel-y-los-reyes-magos-descubre-la-magia-de-hablar-con-ellos-esta-navidad-9265.aspx" external ev="prensa_clic" detail="pequeplan" ariaLabel="Reportaje en Peque Plan Madrid" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center gap-1.5 rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={PEQUEPLAN_ICON_SRC} alt="" width={128} height={128} className="h-8 w-8" />
                <span className="text-[13px] font-extrabold text-[#27306e]">Peque Plan Madrid</span>
              </TrackedLink>
              <TrackedLink href="https://planazomurcia.com/linea-magica-reyes/" external ev="prensa_clic" detail="planazo_murcia" ariaLabel="Reportaje en Planazo Murcia" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={PLANAZO_LOGO_SRC} alt="Planazo Murcia" width={630} height={191} className="h-8 w-auto" />
              </TrackedLink>
              <TrackedLink href="https://planazocostablanca.com/linea-magica-reyes/" external ev="prensa_clic" detail="planazo_costablanca" ariaLabel="Reportaje en Planazo Costa Blanca" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center gap-1.5 rounded-full bg-white px-3 py-1.5 active:scale-95">
                <svg viewBox="0 0 62 62" className="h-8 w-8" aria-hidden="true"><circle cx="31" cy="31" r="29" fill="#e6fbff" /><circle cx="31" cy="27" r="11" fill="#ffc23a" /><path d="M6 38q6-5 12.5 0t12.5 0 12.5 0 12.5 0" stroke="#05bfdb" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M10 47q5.5-4 10.5 0t10.5 0 10.5 0 10.5 0" stroke="#0a4d68" strokeWidth="5" fill="none" strokeLinecap="round" /></svg>
                <span className="flex flex-col items-start leading-[.9]">
                  <b className="text-[15px] font-extrabold lowercase tracking-tight text-[#0a4d68]">planazo</b>
                  <small className="mt-[2px] text-[10px] font-bold lowercase text-[#a8510a]">costa blanca</small>
                </span>
              </TrackedLink>
              <TrackedLink href="https://ladiversiva.com/los-reyes-magos-pueden-escribirle-a-tu-peque-y-tener-una-conversacion/" external ev="prensa_clic" detail="ladiversiva" ariaLabel="Noticia en La Diversiva" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={LADIVERSIVA_LOGO_SRC} alt="La Diversiva" width={482} height={129} className="h-8 w-auto" />
              </TrackedLink>
              <TrackedLink href="https://www.instagram.com/pequesplanesbadajoz/" external ev="prensa_clic" detail="pequesbadajoz" ariaLabel="Peques Planes Badajoz" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center gap-1.5 rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={PEQUESBADAJOZ_LOGO_SRC} alt="" width={192} height={192} className="h-8 w-8 rounded-full" />
                <span className="text-[13px] font-extrabold text-[#27306e]">Peques Planes Badajoz</span>
              </TrackedLink>
            </nav>
            <p className="mt-5 text-[12px] font-bold uppercase tracking-[.14em] text-[#fff6dc]/60">Colaboraciones</p>
            <nav aria-label="Colaboraciones con Línea Mágica" className="mt-2 flex flex-wrap justify-center gap-2">
              <TrackedLink href="https://pequeplanes.com/" external ev="prensa_clic" detail="pequeplanes" ariaLabel="Pequeplanes" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={PEQUEPLANES_LOGO_SRC} alt="Pequeplanes" width={482} height={113} className="h-8 w-auto" />
              </TrackedLink>
              <TrackedLink href="https://sortirambnens.cat/" external ev="prensa_clic" detail="sortirambnens" ariaLabel="Sortir amb Nens" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={SORTIRAMBNENS_LOGO_SRC} alt="Sortir amb Nens" width={250} height={159} className="h-8 w-auto" />
              </TrackedLink>
              <TrackedLink href="https://agendanavarra.com/eventos/olentzero-ya-puede-escribir-a-los-peques-por-chat-3095" external ev="prensa_clic" detail="agendanavarra" ariaLabel="Agenda Navarra" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center gap-1.5 rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={AGENDA_NAVARRA_LOGO_SRC} alt="" width={192} height={192} className="h-8 w-8 rounded-md" />
                <span className="text-[13px] font-extrabold text-[#1c1917]">Agenda Navarra</span>
              </TrackedLink>
              <TrackedLink href="https://bilbao.planesyocio.com/event/53ad1561-9852-492f-af14-146760285333" external ev="prensa_clic" detail="bilbaoplanes" ariaLabel="Bilbao Planes y Ocio" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center gap-1.5 rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={BILBAO_PLANES_LOGO_SRC} alt="" width={64} height={64} className="h-8 w-8 rounded-md" />
                <span className="text-[13px] font-extrabold text-[#1c1917]">Bilbao Planes y Ocio</span>
              </TrackedLink>
              <TrackedLink href="https://piturda.com/evento/los-reyes-magos-escriben-a-tu-peque-por-chat-en-casa/" external ev="prensa_clic" detail="piturda" ariaLabel="Piturda" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={PITURDA_LOGO_SRC} alt="Piturda" width={300} height={120} className="h-8 w-auto" />
              </TrackedLink>
              <TrackedLink href="https://www.instagram.com/mimundoplanpeques" external ev="prensa_clic" detail="mimundoplanpeques" ariaLabel="Mi Mundo Plan Peques" className="flex min-h-11 w-[calc((100%_-_0.5rem)/2)] items-center lg:w-[calc((100%_-_1rem)/3)] justify-center gap-1.5 rounded-full bg-white px-3 py-1.5 active:scale-95">
                <img src={MIMUNDOPLANPEQUES_LOGO_SRC} alt="" width={150} height={150} className="h-8 w-8 rounded-full" />
                <span className="text-[13px] font-extrabold text-[#27306e]">Mi Mundo Plan Peques</span>
              </TrackedLink>
            </nav>
            <p className="mt-3 text-[13px] text-[#fff6dc]/70">Todos juntos, en la <Link href="/prensa" className="font-semibold text-[#f6d77a] underline underline-offset-2">página de prensa</Link>.</p>
          </section>
        )}

        {(
          <section aria-labelledby="pasos-title" className="mb-10">
            <h2 id="pasos-title" className={SECTION_TITLE}>Así de fácil</h2>
            <ol className="mx-auto grid max-w-md gap-3 lg:max-w-4xl lg:grid-cols-3">
              {([
                ['1', 'Abres su portal', 'Solo el nombre de pila de tu peque y quién quieres que le escriba. Un minuto.'],
                ['2', 'Le das su enlace', 'Un enlace privado, solo suyo. El elfo o Papá Noel le saludan por su nombre.'],
                ['3', 'Tú pones lo que le cuentan', 'Con su nombre, sus gustos y sus anécdotas. Tú eliges cuándo llega y si lleva voz.'],
              ] as const).map(([n, t, d]) => (
                <li key={n} className={`flex gap-3 p-4 ${CARD}`}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f6d77a] text-[17px] font-extrabold text-[#2a0f4a]">{n}</span>
                  <span>
                    <span className="block text-[16px] font-bold text-[#fff6dc]">{t}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-[#fff6dc]/75">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mx-auto mt-5 max-w-md"><TrackedLink href={crearHref} ev="cta_crear" detail="abajo" className={BTN_PRIMARY}>Crear el portal de mi peque</TrackedLink></div>
            <p className="mt-2 text-center text-[13px] text-[#fff6dc]/60">Privado y sin cuentas. <Link href="/prueba" className="underline underline-offset-2">Cómo funciona y por qué es privado</Link></p>
          </section>
        )}

        {(locale === 'es' || locale === 'es-419') && (
          <section aria-labelledby="que-es-title" className="mx-auto mb-10 max-w-md text-center lg:max-w-3xl">
            <h2 id="que-es-title" className={SECTION_TITLE}>¿Qué es Línea Mágica?</h2>
            <p className="mx-auto max-w-2xl text-[15px] leading-relaxed text-[#fff6dc]/80">
              Línea Mágica es un chat privado donde Papá Noel, los Reyes Magos, el elfo travieso Chispa o el Ratoncito Pérez —y también el Olentzero, el Tió de Nadal o el Apalpador—
              escriben a tu peque por su nombre. Los mensajes los escribes tú desde tu panel y pueden llevar la voz del personaje:
              ningún desconocido ni ninguna IA habla con tu hijo. Funciona en el navegador, sin app ni cuentas, con un enlace privado.
            </p>
          </section>
        )}

        {/* En fase de Reyes, los dos que no salen en la foto quedan en una tarjeta mínima
            (sin segunda demo completa): el Ratoncito (trabaja todo el año) y el Apalpador
            (también baja en Nochevieja), cada uno con enlace a su página. El 7-ene la demo
            del Ratoncito pasa a ser la principal y esta tarjeta deja de salir sola. */}
        {hero.phase === 'reyes' && (locale === 'es' || locale === 'es-419') && (
          <section aria-labelledby="otros-seres-title" className={`mx-auto mb-10 max-w-md p-5 lg:max-w-3xl ${CARD}`}>
            <h2 id="otros-seres-title" className="text-center font-serif text-[20px] leading-tight text-[#f6d77a]">Dos que no salen en la foto… pero también trabajan</h2>
            <div className="mt-3 space-y-2.5 text-[14.5px] leading-relaxed text-[#fff6dc]/85">
              <p><Link href="/chat-ratoncito-perez" className="font-bold text-[#f6d77a] underline-offset-2 hover:underline">Ratoncito Pérez</Link>: él no tiene temporada: si se cae un diente, aparece. Todo el año.</p>
              <p><Link href="/chat-apalpador" className="font-bold text-[#f6d77a] underline-offset-2 hover:underline">El Apalpador</Link>: en Galicia baja también en Nochevieja, a ver si los peques han comido bien.</p>
            </div>
          </section>
        )}

        {/* Kondo 2 (ene-2027): el precio se explica completo una sola vez, en la pregunta
            «¿Cuánto cuesta?» de las FAQ (que además sostiene el schema FAQPage). Esta nota se
            queda solo con lo que la FAQ no dice: quién sostiene Línea Mágica y que lo ya
            creado sigue siendo de la familia, gratis y sin cambios. */}
        {billing?.extraPortals && (locale === 'es' || locale === 'es-419') && (
          <section aria-labelledby="nota-familias" className="mx-auto mb-10 max-w-md rounded-3xl border-2 border-[#f6d77a]/50 bg-[#f6d77a]/[.06] p-5 text-center lg:max-w-3xl">
            <h2 id="nota-familias" className={SECTION_TITLE}>Una nota para las familias 💛</h2>
            <p className="mx-auto max-w-2xl text-[15px] leading-relaxed text-[#fff6dc]/85">
              Línea Mágica la sostiene una familia como la vuestra, y quiero que la magia siga llegando a más casas.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] font-semibold leading-relaxed text-[#fff6dc]">
              Y tranquilos: lo que ya tengáis creado sigue siendo vuestro y gratis, sin cambios.
            </p>
          </section>
        )}

        {(['es', 'en', 'it', 'fr'] as const).includes(locale as 'es') && (
          <HomeFaq lang={locale as 'es' | 'en' | 'it' | 'fr'} path={locale === 'es' ? '/' : `/${locale}`} />
        )}

        <CompartirPortada />

        {hero.phase !== 'reyes' && <DiarioEnPortada now={now} />}


        <footer className="mt-6 space-y-3 border-t border-white/10 pt-5 text-center text-[12.5px] text-[#fff6dc]/45">
          <nav aria-label="Chat con personajes mágicos" className="flex flex-wrap justify-center gap-x-1">
            <Link href="/cuanto-deja-el-ratoncito-perez" className={PIE_LINK}>Cuánto deja el Ratoncito</Link>
            <Link href="/cuenta-atras-reyes-magos" className={PIE_LINK}>Cuenta atrás de Reyes</Link>
            <Link href="/seres-magicos" className={PIE_LINK}>Todos los seres mágicos</Link>
            <Link href="/chat-rey-melchor" className={PIE_LINK}>Rey Melchor</Link>
            <Link href="/chat-rey-gaspar" className={PIE_LINK}>Rey Gaspar</Link>
            <Link href="/chat-rey-baltasar" className={PIE_LINK}>Rey Baltasar</Link>
          </nav>
          <nav aria-label="Más" className="flex flex-wrap justify-center gap-x-1">
            <Link href="/recursos" className={PIE_LINK}>Cartas, ideas y guías</Link>
            <Link href="/guia" className={PIE_LINK}>Cómo funciona</Link>
            <Link href="/diario-de-chispa" className={PIE_LINK}>Lee el diario del elfo</Link>
            <Link href="/ideas-elfo" className={PIE_LINK}>Ideas de elfo travieso</Link>
            <Link href="/carta-elfo-travieso" className={PIE_LINK}>Cartas del elfo</Link>
            <Link href="/carta-papa-noel" className={PIE_LINK}>Cartas de Papá Noel</Link>
            <Link href="/carta-reyes-magos" className={PIE_LINK}>Cartas de los Reyes</Link>
            <Link href="/carta-ratoncito-perez" className={PIE_LINK}>Cartas del Ratoncito Pérez</Link>
            <Link href="/polo-norte" className={PIE_LINK}>Rincones del Polo Norte</Link>
            <Link href="/terminos" className={PIE_LINK}>Condiciones de uso</Link>
            <TrackedLink href="/contacto" ev="contacto_clic" detail="pie" className={PIE_LINK}>Contacto</TrackedLink>
          </nav>
          {(locale === 'es' || locale === 'es-419') && destacadosPie.length > 0 && (
            <nav aria-label="Páginas destacadas" className="flex flex-wrap justify-center gap-x-1">
              {destacadosPie.map(([href, label]) => (
                <Link key={href} href={href} className={PIE_LINK}>{label}</Link>
              ))}
            </nav>
          )}
          <nav aria-label="Personajes de otros países" className="flex flex-wrap items-center justify-center gap-x-1">
            {OTROS_PAISES.map((g) => (
              <Fragment key={g.lang}>
                <span className="inline-flex min-h-10 items-center px-2 text-[11px] font-semibold uppercase tracking-widest text-[#fff6dc]/40">{g.title}</span>
                {g.links.map(([href, label]) => (
                  <Link key={href} href={href} lang={g.lang} className={PIE_LINK}>{label}</Link>
                ))}
              </Fragment>
            ))}
          </nav>
          <RedesPie />
          {locale === 'es' && (
            <p>
              Planes con niños en Murcia y la Costa Blanca:{' '}
              <a href="https://planazomurcia.com" rel="noopener" className="text-[#fff6dc]/60 underline-offset-2 hover:underline">Planazo</a>
            </p>
          )}
          {(locale === 'es' || locale === 'es-419') && <PieProyecto />}
          <p>Con cariño, desde el Polo Norte.</p>
        </footer>
      </div>
      {(locale === 'es' || locale === 'es-419') && <AyudaChat superficie="portada" />}
    </div>
  );
}
