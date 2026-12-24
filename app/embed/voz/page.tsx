import type { Metadata } from 'next';
import { VoiceDemo } from '@/components/features/royal-chat/VoiceDemo';

/**
 * Prueba de voz embebible: la misma demo de la portada, sola y sin navegación, pensada para
 * que las webs de medios colaboradores la incrusten en un iframe (instrucciones y snippet en
 * docs/embed-voz.md). Reutiliza el mismo componente y el mismo endpoint (POST /api/voice-demo)
 * con todas sus guardas; las cabeceras que permiten el iframe están en next.config.ts.
 */
export const metadata: Metadata = {
  title: 'Prueba de voz · Línea Mágica',
  description: 'Escribe un mensaje cortito y escúchalo con la voz de Papá Noel, los Reyes Magos, el elfo travieso o el Ratoncito Pérez.',
  robots: { index: false, follow: false },
};

export default function EmbedVozPage() {
  return (
    <div className="mx-auto w-full max-w-md">
      <VoiceDemo embed />
      <p className="mt-3 text-center">
        <a
          href="https://www.lineamagica.es"
          target="_top"
          rel="noreferrer"
          className="inline-block rounded-full bg-[#2a0f4a]/85 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#fff6dc] shadow-sm transition hover:bg-[#2a0f4a]"
        >
          Hecho con <span className="text-[#f6d77a]">Línea Mágica</span> ✨
        </a>
      </p>
    </div>
  );
}
