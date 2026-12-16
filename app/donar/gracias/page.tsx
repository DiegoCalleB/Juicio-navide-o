import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { track } from '@/lib/metrics';
import { originFromHeaders } from '@/lib/site';
import { retrieveCheckoutSession } from '@/lib/stripe';
import { fulfillCheckout } from '@/services/passes';
import { ShareBar } from '@/components/features/ShareBar';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#120822' };
export const metadata: Metadata = { title: 'Gracias · Thank you', robots: { index: false, follow: false } };

/** Vuelta de Stripe tras un donativo. Se confirma el pago con Stripe (no nos fiamos de la URL). */
export default async function DonationThanks({ searchParams }: { searchParams: Promise<{ session_id?: string; l?: string }> }) {
  const { session_id, l } = await searchParams;
  const en = l === 'en';
  const session = session_id ? await retrieveCheckoutSession(session_id) : null;
  const paid = !!session?.paid && session.metadata.kind === 'donation';
  if (paid) await track('donar_gracias', { src: 'web' });
  // Si el apoyo venía del panel de la familia y alcanza el precio del Pase, aquí también se activa
  // (idempotente: el webhook hace lo mismo y solo se crea una vez). Sin sala enlazada, no devuelve nada.
  const tokens = paid && session ? await fulfillCheckout(session) : null;
  const origin = originFromHeaders(await headers());
  return (
    <div className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-[#120822] px-5 text-center text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative max-w-sm space-y-4 py-10">
        <p aria-hidden className="text-5xl">{paid ? '💛' : '✨'}</p>
        <h1 className="font-serif text-[30px] leading-tight text-[#f6d77a]">
          {paid ? (en ? 'Thank you from the bottom of our hearts! 🎄' : '¡Gracias de corazón! 🎄') : en ? "We couldn't confirm the payment" : 'No hemos podido confirmar el pago'}
        </h1>
        <p className="text-[15px] leading-relaxed text-[#fff6dc]/80">
          {paid
            ? en ? 'Your support helps us pay for the servers and the tools, so more little ones can live the magic.' : 'Tu apoyo nos ayuda a pagar los servidores y las voces para que más peques vivan la magia.'
            : en ? "If you were charged, don't worry: write to us and we'll sort it out." : 'Si te han cobrado, no te preocupes: escríbenos y lo resolvemos.'}
        </p>
        {paid && tokens && (
          <div className="rounded-2xl border border-[#f6d77a]/40 bg-[#f6d77a]/[.08] p-4">
            <p className="text-[15px] leading-relaxed text-[#fff6dc]">
              {en ? 'And one more thing: as your support came from your family panel and reached the price of the Pass, your Christmas Pass is now active for your family. 🎄' : 'Y una cosa más: como tu apoyo venía del panel de tu familia y alcanzaba el precio del Pase, tu Pase de Navidad ha quedado activo para tu familia. 🎄'}
            </p>
            <a href={`${origin}/?pase=${tokens.passToken}`} className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-white/10 px-4 font-bold text-[#f6d77a]">
              {en ? 'See my Pass' : 'Ver mi Pase'}
            </a>
          </div>
        )}
        {paid && (
          <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4">
            <p className="text-[14px] font-semibold text-[#fff6dc]">{en ? 'Share it with another family' : '¿Conoces a otra familia con peques?'}</p>
            <div className="mt-3 flex justify-center">
              <ShareBar compact path={en ? '/en' : '/'} title="Línea Mágica" text={en ? 'Santa Claus or the mischievous elf can write to your little one this Christmas. Their first two magical beings are free:' : 'Papá Noel o el elfo travieso pueden escribirle a tu peque esta Navidad. Sus dos primeros seres mágicos son gratis:'} />
            </div>
          </div>
        )}
        <Link href={en ? '/en' : '/'} className="inline-flex min-h-12 items-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-6 font-bold text-[#2a0f4a] active:scale-[0.98]">
          {en ? 'Back to home' : 'Volver al inicio'}
        </Link>
      </div>
    </div>
  );
}
