import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { LocaleProvider } from '@/components/LocaleProvider';
import { DemoParentPanel } from '@/components/features/royal-chat/DemoParentPanel';
import { CHARACTERS, resolveCharacter } from '@/lib/characters';
import { DEMO_CHARACTER_ID, DEMO_CHILD_NAME, demoClientLabel, isDemoSession } from '@/lib/demo';
import { getDemoRoom } from '@/lib/demo-room';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Demo · Panel de los padres', robots: { index: false, follow: false } };
export const viewport: Viewport = { themeColor: '#0a1220' };

/**
 * Vista de los padres de la demo pública de doble vista (para incrustar en un
 * iframe junto a la del peque): el visitante escribe como los Reyes Magos en un
 * portal ficticio y el mensaje llega —con sus voces— a la vista del peque de al lado.
 * Sin cabecera ni pie de la web: la página ES el panel.
 */
export default async function DemoPadresPage({ params }: { params: Promise<{ session: string }> }) {
  const { session } = await params;
  if (!isDemoSession(session)) notFound();
  const demo = await getDemoRoom(session);
  if (!demo) {
    return (
      <main className="flex h-[100dvh] flex-col items-center justify-center bg-[#0a1220] px-6 text-center text-[#e8f1ff]">
        <p className="font-serif text-xl">La demo no está disponible ahora mismo</p>
        <p className="mt-2 text-sm text-[#e8f1ff]/60">Vuelve a intentarlo dentro de un rato.</p>
      </main>
    );
  }
  const character = resolveCharacter(CHARACTERS[DEMO_CHARACTER_ID]);
  return (
    <main className="h-[100dvh]">
      <LocaleProvider locale="es">
        <DemoParentPanel apiBase={`/api/demo/${session}/padres`} dictadoToken={demoClientLabel(session)} character={character} childName={DEMO_CHILD_NAME} />
      </LocaleProvider>
    </main>
  );
}
