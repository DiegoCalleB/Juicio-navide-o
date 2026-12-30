'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { trackClient, trackClick } from '@/lib/clientEvents';
import { SOCIAL } from '@/lib/social';

/**
 * Tarjeta «Síguenos en Instagram» en el panel de padres (nunca en la vista del peque).
 * Solo la monta PajePanel cuando el portal ya tiene un mensaje del personaje: primero
 * la magia, luego la invitación. La cara es el Ratoncito Pérez, mascota de la marca.
 * Descartable con memoria, como la tarjeta del Pase: la ✕ o el propio botón escriben la
 * cookie `lm-insta-no-<token>` y la página la lee al cargar (`descartadaInicial`) para
 * no volver a pintarla en ese navegador. El botón abre el perfil en Instagram: el toque
 * de seguir ocurre dentro de Instagram, que es lo máximo que permite la web.
 */
export function InstaFollowCard({ roomToken, descartadaInicial = false }: { roomToken: string; descartadaInicial?: boolean }) {
  const [descartada, setDescartada] = useState(descartadaInicial);
  const url = SOCIAL.find((s) => s.id === 'instagram')?.url ?? 'https://www.instagram.com/lineamagica.es/';

  useEffect(() => {
    if (!descartada) trackClient('insta_seguir_vista');
  }, [descartada]);

  if (descartada) return null;

  const recordar = () => {
    document.cookie = `lm-insta-no-${roomToken}=${new Date().toISOString()}; path=/; max-age=${365 * 86_400}; samesite=lax; secure`;
    setDescartada(true);
  };

  return (
    <section aria-label="Síguenos en Instagram" className="relative border-b border-[#f6d77a]/25 bg-[#f6d77a]/[.06] px-4 py-3">
      <button type="button" onClick={recordar} aria-label="Ahora no: ocultar la tarjeta de Instagram" className="absolute right-1.5 top-1.5 grid size-11 place-items-center rounded-full text-[15px] text-[#e8f1ff]/60 active:bg-white/10">
        ✕
      </button>
      <div className="flex items-center gap-3 pr-10">
        <Image src="/icons/characters/raton_perez-192.png" alt="Ratoncito Pérez, mascota de Línea Mágica" width={44} height={44} sizes="44px" className="size-11 shrink-0 rounded-full object-cover ring-2 ring-[#f6d77a]/60" />
        <div className="min-w-0">
          <p className="font-serif text-[16px] leading-snug">Síguenos en Instagram</p>
          <p className="text-[13px] leading-relaxed text-[#e8f1ff]/75">Cada día, un poco de magia en @lineamagica.es</p>
        </div>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          trackClick('insta_seguir_clic');
          recordar();
        }}
        className="mt-2.5 grid min-h-11 w-full place-items-center rounded-xl bg-gradient-to-tr from-[#f9a03f] via-[#e1306c] to-[#6a3de8] px-3 font-bold text-white active:scale-[0.98]"
      >
        Seguir en Instagram
      </a>
    </section>
  );
}
