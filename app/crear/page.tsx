import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { BRAND, heroFor } from '@/lib/brand';
import { billingInfo } from '@/lib/billing';
import { isCharacterId } from '@/lib/characters';
import { siteNow } from '@/lib/clock';
import { track } from '@/lib/metrics';
import { CreateRoomForm } from '@/components/features/royal-chat/CreateRoomForm';
import { PassWelcome } from '@/components/features/royal-chat/PassWelcome';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = { title: 'Abre el portal mágico de tu peque', robots: { index: false, follow: true } };

/** Abrir el portal, paso a paso (1: el peque · 2: el personaje). /crear?personaje=duende_chispa deja elegido al personaje. */
export default async function CrearPage({ searchParams }: { searchParams: Promise<{ personaje?: string }> }) {
  const { personaje } = await searchParams;
  await track('crear_vista', { src: 'web' });
  const initialCharacter = personaje && isCharacterId(personaje) ? personaje : undefined;
  const billing = billingInfo();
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
        <PassWelcome />
        <section aria-label="Tu peque, protegido" className="mb-4 rounded-2xl border border-[#7ee2a8]/30 bg-[#7ee2a8]/[.07] p-4">
          <p className="text-[14.5px] font-bold text-[#bff3d6]">Antes de escribir su nombre</p>
          <ul className="mt-2 space-y-1 text-[13.5px] leading-snug text-[#fff6dc]/85">
            <li>✓ Solo el nombre de pila: nunca apellidos, dirección ni teléfono.</li>
            <li>✓ Sin cuenta ni contraseña. Su enlace es privado: solo entra quien tú elijas.</li>
            <li>✓ Se borra solo a los 45 días o pasadas las fiestas, y puedes pedir que se borre antes.</li>
            <li>✓ {billing.enabled ? '3 días gratis, sin tarjeta.' : 'Gratis esta Navidad, sin tarjeta.'}</li>
          </ul>
          <Link href="/prueba" className="mt-2.5 inline-flex min-h-10 items-center text-[13.5px] font-semibold text-[#f6d77a] underline underline-offset-2">Ver cómo funciona, paso a paso</Link>
        </section>
        <section id="crear" aria-label="Abrir el portal">
          <CreateRoomForm billing={billing} defaultCharacter={heroFor(siteNow()).defaultCharacter} initialCharacter={initialCharacter} />
        </section>
      </div>
    </div>
  );
}
