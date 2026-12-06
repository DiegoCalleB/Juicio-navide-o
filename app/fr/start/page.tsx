import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { track } from '@/lib/metrics';
import { donationsEnabled } from '@/lib/billing';
import { CreateRoomItFr } from '@/components/features/royal-chat/CreateRoomItFr';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = { title: 'Ouvrir le portail magique de votre enfant', robots: { index: false, follow: true } };

export default async function StartPage() {
  await track('crear_vista', { src: 'fr' });
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 lg:max-w-xl lg:pt-10">
        <nav className="mb-5 flex items-center justify-between">
          <Link href="/fr" className="min-h-10 rounded-full border border-white/15 px-3 py-2 text-[13px] font-semibold text-[#fff6dc]/80 active:scale-95">← Accueil</Link>
          <p className="font-serif text-[17px] text-[#f6d77a]">Línea Mágica</p>
          <span className="w-16" />
        </nav>
        <section aria-label="Votre enfant, protégé" className="mb-4 rounded-2xl border border-[#7ee2a8]/30 bg-[#7ee2a8]/[.07] p-4">
          <p className="text-[14.5px] font-bold text-[#bff3d6]">Avant de saisir son prénom</p>
          <ul className="mt-2 space-y-1 text-[13.5px] leading-snug text-[#fff6dc]/85">
            <li>✓ Prénom uniquement : jamais de nom de famille, d’adresse ni de téléphone.</li>
            <li>✓ Aucun compte ni mot de passe. Le lien est privé : seules les personnes que vous choisissez peuvent l’ouvrir.</li>
            <li>✓ Supprimé automatiquement après 45 jours ou après les fêtes, et vous pouvez le supprimer plus tôt.</li>
            <li>✓ Gratuit pour le moment, sans carte bancaire.</li>
          </ul>
        </section>
        <CreateRoomItFr lang="fr" donations={donationsEnabled()} />
      </div>
    </div>
  );
}
