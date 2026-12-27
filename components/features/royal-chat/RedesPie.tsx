'use client';

import { SOCIAL } from '@/lib/social';
import { trackClick } from '@/lib/clientEvents';
import { contar } from './LandingVideo';
import { BRAND, Icon } from './SocialInvite';

const RED: Record<string, string> = { instagram: 'ig', facebook: 'fb', tiktok: 'tt', youtube: 'yt', pinterest: 'pin' };

/**
 * Fila pequeña de iconos sociales en el pie de la portada (limpieza «Marie Kondo», dic-2026):
 * la tarjeta «¿Te ha gustado?» sale de la portada y las redes quedan aquí, discretas,
 * con la misma medición (red_clic) que tenían en la tarjeta.
 */
export function RedesPie() {
  return (
    <ul aria-label="Mis redes" className="flex justify-center gap-2.5">
      {SOCIAL.filter((x) => x.url).map((x) => (
        <li key={x.id}>
          <a href={x.url} target="_blank" rel="noopener noreferrer" onClick={() => { trackClick('red_clic', RED[x.id] ?? 'otra'); if (x.id === 'instagram') contar('seguir'); }} aria-label={`Línea Mágica en ${x.name}`} title={x.name} className={`grid size-10 place-items-center rounded-full shadow-md active:scale-95 ${BRAND[x.id]}`}>
            <Icon id={x.id} />
          </a>
        </li>
      ))}
    </ul>
  );
}
