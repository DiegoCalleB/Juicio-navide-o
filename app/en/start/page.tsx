import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { donationsEnabled } from '@/lib/billing';
import { track } from '@/lib/metrics';
import { CreateRoomEn } from '@/components/features/royal-chat/CreateRoomEn';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#1d0b3a' };
export const metadata: Metadata = { title: "Open your child's magic portal", robots: { index: false, follow: true } };

export default async function StartPage() {
  await track('crear_vista', { src: 'en' });
  return (
    <div data-scroll-root className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <div className="relative mx-auto w-full max-w-md px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 lg:max-w-xl lg:pt-10">
        <nav className="mb-5 flex items-center justify-between">
          <Link href="/en" className="min-h-10 rounded-full border border-white/15 px-3 py-2 text-[13px] font-semibold text-[#fff6dc]/80 active:scale-95">← Home</Link>
          <p className="font-serif text-[17px] text-[#f6d77a]">Línea Mágica</p>
          <span className="w-16" />
        </nav>
        <section aria-label="Your child, protected" className="mb-4 rounded-2xl border border-[#7ee2a8]/30 bg-[#7ee2a8]/[.07] p-4">
          <p className="text-[14.5px] font-bold text-[#bff3d6]">Before you type their name</p>
          <ul className="mt-2 space-y-1 text-[13.5px] leading-snug text-[#fff6dc]/85">
            <li>✓ First name only: never a surname, address or phone number.</li>
            <li>✓ No account or password. Their link is private: only people you choose can open it.</li>
            <li>✓ Deleted automatically after 45 days or after the holidays, and you can delete it sooner.</li>
            <li>✓ Free for now, no card needed.</li>
          </ul>
        </section>
        <CreateRoomEn donations={donationsEnabled()} />
      </div>
    </div>
  );
}
