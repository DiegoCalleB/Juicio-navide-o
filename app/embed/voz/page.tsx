import type { Metadata } from 'next';
import { VoiceDemo } from '@/components/features/royal-chat/VoiceDemo';
import { heroFor } from '@/lib/brand';
import { siteNow } from '@/lib/clock';

/**
 * Prueba de voz embebible: la misma demo de la portada, sola y sin navegación, pensada para
 * que las webs de medios colaboradores la incrusten en un iframe (instrucciones y snippet en
 * docs/embed-voz.md). Reutiliza el mismo componente y el mismo endpoint (POST /api/voice-demo)
 * con todas sus guardas; las cabeceras que permiten el iframe están en next.config.ts.
 *
 * En fase 'reyes' el escaparate del widget es solo de los tres Reyes, con el mismo criterio
 * que la portada (decisión del dueño, 25-dic): la demo se filtra con `soloReyes` y abre con
 * Melchor. Por eso la página es dinámica: la fase se calcula en cada petición, no al construir.
 */
export const metadata: Metadata = {
  title: 'Prueba de voz · Línea Mágica',
  description: 'Escribe un mensaje cortito y escúchalo con la voz de Papá Noel, los Reyes Magos, el elfo travieso o el Ratoncito Pérez.',
  robots: { index: false, follow: false },
};

/** Dinámica: el escaparate sigue a la fase de temporada (lib/brand.ts), como la portada y /prueba. */
export const dynamic = 'force-dynamic';

export default function EmbedVozPage() {
  const esReyes = heroFor(siteNow()).phase === 'reyes';
  return (
    <div className="mx-auto w-full max-w-md">
      <VoiceDemo embed soloReyes={esReyes} initialCharacter={esReyes ? 'melchor' : undefined} />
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
