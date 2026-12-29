import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { LocaleProvider } from '@/components/LocaleProvider';
import { LiveChildChat } from '@/components/features/royal-chat/LiveChildChat';
import { CHARACTERS, resolveCharacter } from '@/lib/characters';
import { DEMO_CHARACTER_ID, DEMO_CHILD_NAME, demoClientLabel, isDemoSession } from '@/lib/demo';
import { getDemoRoom } from '@/lib/demo-room';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Demo · Portal del peque', robots: { index: false, follow: false } };
export const viewport: Viewport = { themeColor: '#2a0f4a' };

/**
 * Vista del peque de la demo pública de doble vista (para incrustar en un iframe
 * junto a la de los padres): el mismo chat de los portales de verdad, conectado
 * al portal demo compartido. Los mensajes de voz que llegan suenan solos en
 * cuanto la vista ha recibido un primer toque (política de autoplay de los
 * navegadores); antes de ese toque, una invitación grande anuncia la nota.
 */
export default async function DemoPequePage({ params }: { params: Promise<{ session: string }> }) {
  const { session } = await params;
  if (!isDemoSession(session)) notFound();
  const demo = await getDemoRoom(session);
  if (!demo) {
    return (
      <main className="flex h-[100dvh] flex-col items-center justify-center bg-[#2a0f4a] px-6 text-center text-[#fff6dc]">
        <p className="font-serif text-xl">La magia está descansando</p>
        <p className="mt-2 text-sm text-[#fff6dc]/60">Vuelve a intentarlo dentro de un rato.</p>
      </main>
    );
  }
  const character = resolveCharacter(CHARACTERS[DEMO_CHARACTER_ID]);
  return (
    <LocaleProvider locale="es">
      <LiveChildChat token={demoClientLabel(session)} apiBase={`/api/demo/${session}/peque`} autoplayVoice character={character} childName={DEMO_CHILD_NAME} />
    </LocaleProvider>
  );
}
