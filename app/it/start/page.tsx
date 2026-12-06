import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { track } from '@/lib/metrics';
import { donationsEnabled } from '@/lib/billing';
import { CreateRoomItFr } from '@/components/features/royal-chat/CreateRoomItFr';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = { title: 'Apri il portale magico di tuo figlio', robots: { index: false, follow: true } };

export default async function StartPage() {
  await track('crear_vista', { src: 'it' });
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 lg:max-w-xl lg:pt-10">
        <nav className="mb-5 flex items-center justify-between">
          <Link href="/it" className="min-h-10 rounded-full border border-white/15 px-3 py-2 text-[13px] font-semibold text-[#fff6dc]/80 active:scale-95">← Home</Link>
          <p className="font-serif text-[17px] text-[#f6d77a]">Línea Mágica</p>
          <span className="w-16" />
        </nav>
        <section aria-label="Suo figlio, al sicuro" className="mb-4 rounded-2xl border border-[#7ee2a8]/30 bg-[#7ee2a8]/[.07] p-4">
          <p className="text-[14.5px] font-bold text-[#bff3d6]">Prima di scrivere il suo nome</p>
          <ul className="mt-2 space-y-1 text-[13.5px] leading-snug text-[#fff6dc]/85">
            <li>✓ Solo il nome di battesimo: mai cognome, indirizzo o telefono.</li>
            <li>✓ Nessun account né password. Il link è privato: lo apre solo chi decide Lei.</li>
            <li>✓ Si cancella da solo dopo 45 giorni o a fine festività, e può eliminarlo prima.</li>
            <li>✓ Gratis per ora, senza carta.</li>
          </ul>
        </section>
        <CreateRoomItFr lang="it" donations={donationsEnabled()} />
      </div>
    </div>
  );
}
