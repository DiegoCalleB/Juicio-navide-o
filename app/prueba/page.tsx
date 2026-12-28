import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { BRAND, heroFor } from '@/lib/brand';
import { billingInfo } from '@/lib/billing';
import { siteNow } from '@/lib/clock';
import { trackEntry } from '@/lib/metrics';
import { AyudaChat } from '@/components/features/AyudaChat';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
// Zona de mayores (detrás de la puerta): explica qué recibe el peque y por qué es privado. Nunca en el mundo público.
export function generateMetadata(): Metadata {
  // El protagonista sigue a la temporada: en fase de Reyes mandan los Reyes Magos.
  const esReyes = heroFor(siteNow()).phase === 'reyes';
  return {
    title: esReyes ? 'Pruébalo gratis · Los Reyes Magos para tu peque' : 'Pruébalo gratis · Papá Noel para tu peque',
    description: 'Esto es lo que recibe tu peque: un chat privado donde el personaje le saluda por su nombre y le escribe con el texto que preparas tú. Sin cuentas, sin cámara y sin desconocidos: entra solo quien tú elijas, y se borra cuando quieras.',
    robots: { index: false, follow: false },
  };
}

const PASOS = [
  { n: '1', t: 'Abres su portal', d: 'En un minuto: solo el nombre de pila de tu peque y quién quieres que le escriba.' },
  { n: '2', t: 'Le das su enlace', d: 'Un enlace privado, solo suyo. El elfo travieso le saluda por su nombre.' },
  { n: '3', t: 'Escribes lo que le cuenta Papá Noel', d: 'Con su nombre, sus gustos y sus anécdotas. Tú eliges cuándo llega y, si quieres, con la voz del personaje.' },
];

const CONFIANZA = [
  ['Entra solo quien tú elijas', 'Es un enlace privado, largo y aleatorio. No hay buscador, ni perfiles, ni cuentas: nadie puede encontrar a tu peque.'],
  ['Sin cuentas, teléfonos ni ubicación', 'Solo el nombre de pila de tu peque (nunca apellidos). Ni direcciones, ni teléfono, ni dónde está.'],
  ['Sin cámara', 'No usa la cámara de tu peque ni graba vídeo suyo.'],
  ['Se borra solo, o cuando tú quieras', 'Las conversaciones, con sus fotos y audios, se eliminan a los 45 días o pasadas las fiestas. Y puedes borrar el portal tú mismo, cuando quieras, desde el panel de los padres.'],
  ['Tú mandas', 'Puedes cambiar su enlace cuando quieras y pedir que se borre una conversación en cualquier momento.'],
];

export default async function PruebaPage({ searchParams }: { searchParams: Promise<{ src?: string; utm_source?: string }> }) {
  const { src, utm_source } = await searchParams;
  await trackEntry('prueba_vista', src, utm_source);
  const billing = billingInfo();
  // En fase de Reyes, el protagonista de la página pasa a ser los Reyes Magos (Melchor y los suyos).
  const esReyes = heroFor(siteNow()).phase === 'reyes';
  const pasos = esReyes ? PASOS.map((p) => (p.n === '3' ? { ...p, t: 'Escribes lo que le cuentan los Reyes' } : p)) : PASOS;
  const cta = (
    <Link href="/crear" className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-6 text-[17px] font-extrabold text-[#2a0f4a] shadow-lg active:scale-[0.99]">
      {billing.enabled ? 'Pruébalo gratis 3 días' : 'Empieza gratis'}
    </Link>
  );
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-5 lg:max-w-3xl lg:pt-10">
        <nav className="mb-6 flex items-center justify-between">
          <Link href="/" className="min-h-10 rounded-full border border-white/15 px-3 py-2 text-[13px] font-semibold text-[#fff6dc]/80 active:scale-95">← Inicio</Link>
          <p className="flex items-center gap-2 font-serif text-[17px] text-[#f6d77a]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-128.png" width={32} height={32} alt="" className="size-8 rounded-full" />
            {BRAND}
          </p>
          <span className="w-16" />
        </nav>

        <header className="text-center">
          <h1 className="font-serif text-[30px] leading-tight text-[#fff6dc] lg:text-[44px]">{esReyes ? 'Los Reyes Magos le escriben a tu peque' : 'Papá Noel le escribe a tu peque esta Navidad'}</h1>
          <p className="mx-auto mt-3 max-w-sm text-[15.5px] leading-snug text-[#fff6dc]/80">Un chat mágico, privado y 100 % personalizado: tú escribes lo que dice. {billing.enabled ? 'Pruébalo 3 días gratis.' : 'Empezar es gratis.'}</p>
          <div className="mx-auto mt-5 max-w-sm">{cta}</div>
        </header>

        <section aria-labelledby="mira" className="mt-9 grid gap-5 lg:grid-cols-2 lg:items-center">
          <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-3xl border-2 border-[#f6d77a]/60 shadow-xl">
            <video src="/prueba/carta-lucia.mp4" poster="/prueba/carta-lucia.jpg" controls playsInline preload="metadata" className="block w-full" aria-label="Lo que recibe tu peque: la respuesta de Papá Noel en su móvil" />
          </div>
          <div>
            <h2 id="mira" className="font-serif text-[22px] text-[#f6d77a]">Esto es lo que recibe tu peque</h2>
            <p className="mt-2 text-[14.5px] leading-snug text-[#fff6dc]/80">{esReyes ? 'Un chat con los Reyes Magos en su móvil o tablet: le saludan por su nombre, le escriben y le hablan con su voz. Sin llamadas, sin vídeos, sin desconocidos.' : 'Un chat con Papá Noel en su móvil o tablet: le saluda por su nombre, le escribe y le habla con su voz. Sin llamadas, sin vídeos, sin desconocidos.'}</p>
          </div>
        </section>

        <section aria-labelledby="personal" className="mt-10 rounded-3xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.07] p-5">
          <h2 id="personal" className="text-center font-serif text-[24px] text-[#f6d77a]">100 % personalizado</h2>
          <p className="mt-2 text-center text-[15px] leading-snug text-[#fff6dc]/90">
            Nadie conoce a tu peque como tú. Por eso <strong>los mensajes los escribes tú</strong>, a tu manera, y los dice Papá Noel, los Reyes o el elfo travieso: su nombre, su perro, su cole, lo que ha hecho esta semana…
          </p>
          <ul className="mt-3 space-y-1.5 text-[13.5px] leading-snug text-[#fff6dc]/80">
            <li>✓ Tú decides qué dice, cuándo llega y si lleva voz.</li>
            <li>✓ Si vas con prisa, tienes mensajes ya preparados que puedes cambiar.</li>
            <li>✓ Lo que tu peque cuenta te llega a ti y contestas cuando quieras.</li>
          </ul>
        </section>

        <section aria-labelledby="pasos" className="mt-10">
          <h2 id="pasos" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">Así de fácil</h2>
          <ol className="space-y-2.5">
            {pasos.map((p) => (
              <li key={p.n} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f6d77a] text-[18px] font-extrabold text-[#2a0f4a]">{p.n}</span>
                <span>
                  <span className="block text-[16.5px] font-bold">{p.t}</span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-[#fff6dc]/75">{p.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="seguro" className="mt-10">
          <h2 id="seguro" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">Y es privado</h2>
          <ul className="space-y-2.5">
            {CONFIANZA.map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-[#7ee2a8]/25 bg-[#7ee2a8]/[.06] p-4">
                <span className="block text-[15.5px] font-bold text-[#bff3d6]">✓ {t}</span>
                <span className="mt-0.5 block text-[13.5px] leading-snug text-[#fff6dc]/75">{d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-[12.5px] text-[#fff6dc]/55">
            Más detalle en la <Link href="/privacidad" className="underline underline-offset-2">política de privacidad</Link>.
          </p>
        </section>

        {billing.enabled ? (
<section aria-labelledby="coste" className="mt-10 rounded-3xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.07] p-5 text-center">
          <h2 id="coste" className="font-serif text-[22px] text-[#f6d77a]">Primero pruébalo gratis</h2>
          <p className="mt-2 text-[14.5px] leading-snug text-[#fff6dc]/85">
            {billing.annual ? '3 días sin pagar nada, sin tarjeta. Si te gusta, sigues durante 12 meses con el Pase anual' : '3 días sin pagar nada, sin tarjeta. Si te gusta, sigues hasta el 20 de enero con el Pase de Navidad'}
            {billing.enabled ? <> por <strong className="text-[#fff6dc]">{billing.price}</strong>, pago único</> : ', ahora mismo gratis'}.
            {billing.enabled && billing.campaign ? <> <span className="font-semibold text-[#f6d77a]">{billing.campaign.label}</span> hasta el {billing.campaign.until}.</> : null}
            {billing.enabled && billing.launchNote ? <> <span className="font-semibold text-[#f6d77a]">Oferta de lanzamiento {billing.launchNote}.</span></> : null}
          </p>
          <div className="mx-auto mt-4 max-w-sm">{cta}</div>
        </section>
        ) : (
          <section aria-labelledby="coste" className="mt-10 rounded-3xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.07] p-5 text-center">
            <h2 id="coste" className="font-serif text-[22px] text-[#f6d77a]">Sus dos primeros seres mágicos, gratis</h2>
            <p className="mt-2 text-[14.5px] leading-snug text-[#fff6dc]/85">{billing.annual ? 'Sin pagar nada y sin tarjeta: elige hasta dos seres mágicos para tu peque y abre sus portales cuando quieras. El portal del Ratoncito Pérez —que trabaja todo el año— y cualquier ser más se abren con el Pase anual, un pago único para 12 meses.' : 'Sin pagar nada y sin tarjeta: elige hasta dos seres mágicos para tu peque y abre sus portales cuando quieras. Si más adelante quieres que le escriban todos los seres mágicos, podrás seguir la aventura con el Pase de Navidad, un pago único.'}</p>
            <div className="mx-auto mt-4 max-w-sm">{cta}</div>
          </section>
        )}

        <p className="mt-8 text-center">
          <Link href="/guia" className="text-[14px] font-semibold text-[#f6d77a] underline underline-offset-2">Ver la guía paso a paso</Link>
          <span className="mx-3 text-[#fff6dc]/30">·</span>
          <Link href="/mayores" className="text-[13px] text-[#fff6dc]/55 underline underline-offset-2">Volver a mi cuenta</Link>
        </p>
      </div>
      <AyudaChat superficie="prueba" />
    </div>
  );
}
