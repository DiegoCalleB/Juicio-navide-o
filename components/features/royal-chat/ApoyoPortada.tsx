'use client';

import { useEffect, useState } from 'react';
import { SOCIAL } from '@/lib/social';
import { DonateCard } from './DonateCard';
import { BRAND, Icon } from './SocialInvite';
import { BTN_PRIMARY } from '../ui';
import { REELS, REEL_URL, contar } from './LandingVideo';
import { trackClick } from '@/lib/clientEvents';
import { ShareBar } from '@/components/features/ShareBar';

const RED: Record<string, string> = { instagram: 'ig', facebook: 'fb', tiktok: 'tt', youtube: 'yt', pinterest: 'pin' };

/**
 * Un solo bloque para pedir apoyo: comentar el vídeo en Instagram, seguir el perfil y el donativo (si está encendido).
 * Va bajo «Así de fácil»; el enlace «Colaborar» de arriba lleva aquí.
 */
const TEXTO_WA = 'Mira esto: Papá Noel, los Reyes Magos o el elfo travieso pueden escribirle a tu peque esta Navidad. Sus dos primeros seres mágicos son gratis:';

/** Compartir la portada por WhatsApp con quien cada uno quiera. El enlace lleva ?src=wa para medir cuánta gente llega por boca a boca. */
function CompartirWhatsApp() {
  const [url, setUrl] = useState('https://www.lineamagica.es/?src=wa');
  useEffect(() => setUrl(`${window.location.origin}/?src=wa`), []);
  return (
    <div className="rounded-2xl border border-[#25d366]/40 bg-[#25d366]/[.08] p-4 text-center">
      <h2 className="font-serif text-[19px] leading-snug text-[#fff6dc]">¿Conoces a otra familia con peques?</h2>
      <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/70">Mándales el enlace por WhatsApp. Empezar es gratis para todos: cada peque tiene a dos seres mágicos sin pagar nada.</p>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${TEXTO_WA} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => contar('wa')}
        className="mt-4 flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25d366] px-5 text-[16.5px] font-extrabold text-[#062b14] shadow-[0_6px_22px_rgba(37,211,102,.25)] transition hover:brightness-105 active:scale-[0.99]"
      >
        <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.1-1.4A10 10 0 1 0 12 2zm0 18.1a8.1 8.1 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.6-6c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.6-.4z"/></svg>
        Compartir por WhatsApp
      </a>
      <p className="mt-4 text-[12.5px] font-semibold uppercase tracking-widest text-[#fff6dc]/60">Si no puedes apoyar con dinero, compártelo con tus amigos</p>
      <div className="mt-3 flex justify-center">
        <ShareBar path="/" title="Línea Mágica · Papá Noel, los Reyes Magos y el elfo travieso" text={TEXTO_WA} />
      </div>
    </div>
  );
}

export function ApoyoPortada({ donations, variante = 'a' }: { donations: boolean; variante?: 'a' | 'b' }) {
  return (
    <section id="donar" aria-labelledby="apoyo-title" className="mb-10 mt-10 scroll-mt-4 space-y-4">
      {donations && <DonateCard publico variante={variante} className="text-left" />}
      <CompartirWhatsApp />
      <div className="rounded-2xl border border-[#f6d77a]/40 bg-[#f6d77a]/[.07] p-4 text-center">
        <h2 id="apoyo-title" className="font-serif text-[19px] leading-snug text-[#fff6dc]">¿Te ha gustado? Ayúdame a que la magia llegue a más casas</h2>
        <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/70">Un comentario y un «me gusta» me ayudan muchísimo.</p>
        <a href={REEL_URL(REELS[0].id)} target="_blank" rel="noopener noreferrer" onClick={() => contar('ig')} className={`mt-4 ${BTN_PRIMARY}`}>Comentar en Instagram</a>
        <p className="mt-4 text-[12.5px] font-semibold uppercase tracking-widest text-[#fff6dc]/60">Sígueme</p>
        <ul aria-label="Mis redes" className="mt-2 flex justify-center gap-3">
          {SOCIAL.filter((x) => x.url).map((x) => (
            <li key={x.id}>
              <a href={x.url} target="_blank" rel="noopener noreferrer" onClick={() => { trackClick('red_clic', RED[x.id] ?? 'otra'); if (x.id === 'instagram') contar('seguir'); }} aria-label={`Línea Mágica en ${x.name}`} title={x.name} className={`grid size-12 place-items-center rounded-full shadow-md active:scale-95 ${BRAND[x.id]}`}>
                <Icon id={x.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
