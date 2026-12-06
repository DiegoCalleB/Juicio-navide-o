import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { track } from '@/lib/metrics';
import { retrieveCheckoutSession } from '@/lib/stripe';
import { ShareBar } from '@/components/features/ShareBar';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#120822' };
export const metadata: Metadata = { title: 'Gracias · Thank you', robots: { index: false, follow: false } };

const SHARE_ES = 'Papá Noel o el elfo travieso pueden escribirle a tu peque esta Navidad. Es gratis por ahora:';
const SHARE_EN = 'Santa Claus or the mischievous elf can write to your little one this Christmas. Free for now:';
const SHARE_IT = 'Babbo Natale o l’elfo birichino possono scrivere al tuo piccolo questo Natale. Gratis per ora:';
const SHARE_FR = 'Le Père Noël ou le lutin malicieux peuvent écrire à votre enfant pour Noël. Gratuit pour l’instant :';

/** Vuelta de Stripe tras un donativo. Se confirma el pago con Stripe (no nos fiamos de la URL). */
export default async function DonationThanks({ searchParams }: { searchParams: Promise<{ session_id?: string; l?: string }> }) {
  const { session_id, l } = await searchParams;
  const lang: 'es' | 'en' | 'it' | 'fr' = l === 'en' || l === 'it' || l === 'fr' ? l : 'es';
  const T = (es: string, en: string, it: string, fr: string) => ({ es, en, it, fr })[lang];
  const session = session_id ? await retrieveCheckoutSession(session_id) : null;
  const paid = !!session?.paid && session.metadata.kind === 'donation';
  if (paid) await track('donar_gracias', { src: 'web' });
  const home = lang === 'es' ? '/' : `/${lang}`;
  return (
    <div lang={lang} className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-[#120822] px-5 text-center text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative max-w-sm space-y-4 py-10">
        <p aria-hidden className="text-5xl">{paid ? '💛' : '✨'}</p>
        <h1 className="font-serif text-[30px] leading-tight text-[#f6d77a]">
          {paid
            ? T('¡Gracias de corazón! 🎄', 'Thank you from the bottom of our hearts! 🎄', 'Grazie di cuore! 🎄', 'Merci de tout cœur ! 🎄')
            : T('No hemos podido confirmar el pago', "We couldn't confirm the payment", 'Non siamo riusciti a confermare il pagamento', 'Nous n’avons pas pu confirmer le paiement')}
        </h1>
        <p className="text-[15px] leading-relaxed text-[#fff6dc]/80">
          {paid
            ? T('Tu apoyo nos ayuda a pagar los servidores y las voces para que más peques vivan la magia.', 'Your support helps us pay for the servers and the tools, so more little ones can live the magic.', 'Il tuo sostegno ci aiuta a pagare i server e gli strumenti, perché più piccoli possano vivere la magia.', 'Votre soutien nous aide à payer les serveurs et les outils, pour que plus d’enfants vivent la magie.')
            : T('Si te han cobrado, no te preocupes: escríbenos y lo resolvemos.', "If you were charged, don't worry: write to us and we'll sort it out.", 'Se ti hanno addebitato il pagamento, non preoccuparti: scrivici e risolviamo.', 'Si vous avez été débité, ne vous inquiétez pas : écrivez-nous et nous réglerons cela.')}
        </p>
        {paid && (
          <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4">
            <p className="text-[14px] font-semibold text-[#fff6dc]">{T('¿Conoces a otra familia con peques?', 'Share it with another family', 'Conosci un’altra famiglia con bambini?', 'Vous connaissez une autre famille avec des enfants ?')}</p>
            <div className="mt-3 flex justify-center">
              <ShareBar compact path={home} title="Línea Mágica" text={T(SHARE_ES, SHARE_EN, SHARE_IT, SHARE_FR)} />
            </div>
          </div>
        )}
        <Link href={home} className="inline-flex min-h-12 items-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-6 font-bold text-[#2a0f4a] active:scale-[0.98]">
          {T('Volver al inicio', 'Back to home', 'Torna alla home', 'Retour à l’accueil')}
        </Link>
      </div>
    </div>
  );
}
