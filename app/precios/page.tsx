import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { BRAND } from '@/lib/brand';
import { billingInfo } from '@/lib/billing';
import { donarVariante } from '@/lib/ab';
import { track } from '@/lib/metrics';
import { DonateCard } from '@/components/features/royal-chat/DonateCard';
import { PricingSection } from '@/components/features/royal-chat/PricingSection';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = { title: 'Precios · Prueba gratis y Pase de Navidad' };

export default async function PreciosPage({ searchParams }: { searchParams: Promise<{ donar?: string }> }) {
  await track('precios_vista', { src: 'web' });
  const billing = billingInfo();
  const donarV = await donarVariante((await searchParams).donar);
  if (!billing.enabled && billing.donations) await track(donarV === 'b' ? 'donar_vista_b' : 'donar_vista_a', { src: 'web' });
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 lg:max-w-5xl lg:pt-10">
        <nav className="mb-6 flex items-center justify-between">
          <Link href="/" className="min-h-10 rounded-full border border-white/15 px-3 py-2 text-[13px] font-semibold text-[#fff6dc]/80 active:scale-95">← Inicio</Link>
          <p className="font-serif text-[17px] text-[#f6d77a]">{BRAND}</p>
          <span className="w-16" />
        </nav>
        {billing.enabled ? <PricingSection billing={billing} /> : (
          <section className="mx-auto max-w-md rounded-3xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.07] p-6 text-center">
            <h1 className="font-serif text-[28px] text-[#f6d77a]">Gratis por ahora</h1>
            <p className="mt-2 text-[15px] leading-snug text-[#fff6dc]/85">Sin pagar nada y sin tarjeta. Abre el portal de tu peque y empieza cuando quieras.</p>
          </section>
        )}
        <ul className="mx-auto mt-6 max-w-md space-y-1.5 rounded-2xl border border-[#7ee2a8]/30 bg-[#7ee2a8]/[.07] p-4 text-[13.5px] leading-snug text-[#fff6dc]/85">
          {billing.enabled ? (
            <>
              <li>✓ Primero 3 días gratis, sin tarjeta.</li>
              <li>✓ Pago único: no es una suscripción y no hay nada que cancelar.</li>
            </>
          ) : (
            <li>✓ Gratis por ahora, sin tarjeta.</li>
          )}
          <li>✓ Solo el nombre de pila de tu peque, enlace privado y todo se borra solo.</li>
        </ul>
        <p className="mt-5 text-center">
          <Link href="/crear" className="inline-flex min-h-14 items-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-7 text-[16px] font-extrabold text-[#2a0f4a]">Abrir el portal de mi peque · gratis</Link>
        </p>
        {!billing.enabled && billing.donations && <DonateCard variante={donarV} className="mx-auto mt-7 max-w-md" />}
        <p className="mt-5 text-center text-[13.5px]"><Link href="/prueba" className="text-[#f6d77a] underline underline-offset-2">¿Cómo funciona y qué recibe mi peque?</Link></p>
      </div>
    </div>
  );
}
