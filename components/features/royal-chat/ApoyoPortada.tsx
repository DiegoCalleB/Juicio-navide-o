'use client';

import { SOCIAL } from '@/lib/social';
import { DonateCard } from './DonateCard';
import { BRAND, Icon } from './SocialInvite';
import { BTN_PRIMARY } from '../ui';
import { REELS, REEL_URL, contar } from './LandingVideo';
import { trackClick } from '@/lib/clientEvents';

const RED: Record<string, string> = { instagram: 'ig', facebook: 'fb', tiktok: 'tt', youtube: 'yt' };

/**
 * Un solo bloque para pedir apoyo: comentar el vídeo en Instagram, seguir el perfil y el donativo (si está encendido).
 * Va bajo «Así de fácil»; el enlace «Colaborar» de arriba lleva aquí.
 */
export function ApoyoPortada({ donations, variante = 'a' }: { donations: boolean; variante?: 'a' | 'b' }) {
  return (
    <section id="donar" aria-labelledby="apoyo-title" className="mb-10 scroll-mt-4 space-y-4">
      <div className="rounded-2xl border border-[#f6d77a]/40 bg-[#f6d77a]/[.07] p-4 text-center">
        <h2 id="apoyo-title" className="font-serif text-[19px] leading-snug text-[#fff6dc]">¿Te ha gustado? Ayúdanos a que la magia llegue a más casas</h2>
        <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/70">Un comentario y un «me gusta» nos ayudan muchísimo.</p>
        <a href={REEL_URL(REELS[0].id)} target="_blank" rel="noopener noreferrer" onClick={() => contar('ig')} className={`mt-4 ${BTN_PRIMARY}`}>Comentar en Instagram</a>
        <p className="mt-4 text-[12.5px] font-semibold uppercase tracking-widest text-[#fff6dc]/60">Síguenos</p>
        <ul aria-label="Nuestras redes" className="mt-2 flex justify-center gap-3">
          {SOCIAL.filter((x) => x.url).map((x) => (
            <li key={x.id}>
              <a href={x.url} target="_blank" rel="noopener noreferrer" onClick={() => { trackClick('red_clic', RED[x.id] ?? 'otra'); if (x.id === 'instagram') contar('seguir'); }} aria-label={`Línea Mágica en ${x.name}`} title={x.name} className={`grid size-12 place-items-center rounded-full shadow-md active:scale-95 ${BRAND[x.id]}`}>
                <Icon id={x.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      {donations && <DonateCard publico variante={variante} className="text-left" />}
    </section>
  );
}
