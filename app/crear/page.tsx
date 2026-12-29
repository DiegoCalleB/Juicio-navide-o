import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { BRAND, heroFor } from '@/lib/brand';
import { billingInfo } from '@/lib/billing';
import { isCharacterId } from '@/lib/characters';
import { siteNow } from '@/lib/clock';
import { entrySource, trackEntry } from '@/lib/metrics';
import { SrcKeeper } from '@/components/features/SrcKeeper';
import { CreateRoomForm } from '@/components/features/royal-chat/CreateRoomForm';
import { PassWelcome } from '@/components/features/royal-chat/PassWelcome';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = {
  title: 'Abre el portal mágico de tu peque',
  description: 'Abre el portal de tu peque en un minuto: elige quién le escribe —Papá Noel, los Reyes Magos, el Ratoncito Pérez y más seres mágicos— y dale su enlace privado. Sin cuentas ni descargas, y lo borras cuando quieras.',
  robots: { index: false, follow: true },
};

/** Abrir el portal, paso a paso (1: el peque · 2: el personaje). /crear?personaje=duende_chispa deja elegido al personaje. */
export default async function CrearPage({ searchParams }: { searchParams: Promise<{ personaje?: string; src?: string; utm_source?: string }> }) {
  const { personaje, src, utm_source } = await searchParams;
  // El mismo origen se apunta en «ven Abre el portal» y, más tarde, en el portal creado (si viene de dentro de la web, se arrastra el de la sesión).
  const visita = await entrySource(src, utm_source);
  const origen = visita === 'web' ? undefined : visita;
  await trackEntry('crear_vista', src, utm_source);
  const initialCharacter = personaje && isCharacterId(personaje) ? personaje : undefined;
  const billing = billingInfo();
  const hero = heroFor(siteNow());
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 lg:max-w-2xl lg:pt-10">
        <nav className="mb-5 flex items-center justify-between">
          <Link href="/" className="min-h-10 rounded-full border border-white/15 px-3 py-2 text-[13px] font-semibold text-[#fff6dc]/80 active:scale-95">← Inicio</Link>
          <p className="font-serif text-[17px] text-[#f6d77a]">{BRAND}</p>
          <span className="flex items-center">
            <Link href="/guia" className="min-h-10 rounded-full px-2 py-2 text-[13px] font-semibold text-[#f6d77a]/85 underline underline-offset-2">Guía</Link>
            <Link href="/precios" className="min-h-10 rounded-full px-2 py-2 text-[13px] font-semibold text-[#f6d77a]/85 underline underline-offset-2">Precios</Link>
          </span>
        </nav>
        <SrcKeeper src={origen} />
        <PassWelcome />
        <section aria-label="Tu peque, protegido" className="mb-6 rounded-2xl border border-[#7ee2a8]/30 bg-[#7ee2a8]/[.07] px-4 py-3.5">
          <p className="text-[13px] font-bold uppercase tracking-wide text-[#bff3d6]">Tu peque, protegido</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] leading-snug text-[#fff6dc]/85">
            <li>✓ Solo el nombre de pila</li>
            <li>✓ Sin cuenta ni contraseña</li>
            <li>✓ Enlace privado, solo tuyo</li>
            <li>✓ Lo borras cuando quieras</li>
            <li className="col-span-2">✓ {billing.enabled ? '3 días gratis, sin tarjeta' : billing.extraPortals ? 'Dos seres mágicos gratis por peque, sin tarjeta · el Ratoncito Pérez se abre con el Pase anual' : 'Gratis por ahora, sin tarjeta'}</li>
          </ul>
        </section>
        <section id="crear" aria-label="Abrir el portal">
          <CreateRoomForm src={origen} billing={billing} defaultCharacter={hero.defaultCharacter} reyesSeason={hero.phase === 'reyes'} initialCharacter={initialCharacter} />
        </section>
      </div>
    </div>
  );
}
