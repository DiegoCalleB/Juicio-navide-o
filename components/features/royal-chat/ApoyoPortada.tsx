'use client';

import { SOCIAL } from '@/lib/social';
import { DonateCard } from './DonateCard';
import { REELS, REEL_URL, contar } from './LandingVideo';

/**
 * Un solo bloque para pedir apoyo: comentar el vídeo en Instagram, seguir el perfil y el donativo (si está encendido).
 * Va bajo «Así de fácil»; el enlace «Colaborar» de arriba lleva aquí.
 */
export function ApoyoPortada({ donations }: { donations: boolean }) {
  const perfil = SOCIAL.find((s) => s.id === 'instagram')?.url ?? 'https://www.instagram.com/lineamagica.es/';
  return (
    <section id="donar" aria-labelledby="apoyo-title" className="mb-8 scroll-mt-4 space-y-3">
      <div className="rounded-2xl border border-[#f6d77a]/40 bg-[#f6d77a]/[.07] p-4 text-center">
        <h2 id="apoyo-title" className="font-serif text-[19px] leading-snug text-[#fff6dc]">¿Te ha gustado? Ayúdanos a que la magia llegue a más casas</h2>
        <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/70">Un comentario y un «me gusta» en Instagram nos ayudan muchísimo.</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <a href={REEL_URL(REELS[0].id)} target="_blank" rel="noopener noreferrer" onClick={() => contar('ig')} className="flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-3 text-[14.5px] font-extrabold text-[#2a0f4a] active:scale-[0.99]">Comentar</a>
          <a href={perfil} target="_blank" rel="noopener noreferrer" onClick={() => contar('seguir')} className="flex min-h-12 items-center justify-center rounded-xl border border-[#f6d77a]/50 px-3 text-[14.5px] font-semibold text-[#f6d77a]">Seguir</a>
        </div>
      </div>
      {donations && <DonateCard publico className="text-left" />}
    </section>
  );
}
