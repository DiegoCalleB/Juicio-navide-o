'use client';

import { useEffect, useState } from 'react';
import { trackClick } from '@/lib/clientEvents';

/**
 * «Contárselo a otra familia»: un toque y se abre WhatsApp con un texto que solo cuenta la magia (nada de cómo se monta).
 * Va en la zona de los padres. El enlace lleva ?src=wa para medir cuánta gente llega por boca a boca.
 */
export function InviteFamilies({ className = '' }: { className?: string }) {
  const [origin, setOrigin] = useState('');
  const [canNative, setCanNative] = useState(false);
  useEffect(() => {
    setOrigin(window.location.origin);
    setCanNative(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const text = '🧝 Esta Navidad el elfo travieso y Papá Noel pueden escribirle a tu peque. Gratis por ahora:';
  const url = `${origin || 'https://www.lineamagica.es'}/?src=wa`;
  const share = async () => {
    trackClick('invitar_clic', 'nativo');
    try {
      await navigator.share({ title: 'Línea Mágica', text, url });
    } catch {
      /* la persona cerró el menú */
    }
  };

  return (
    <section aria-label="Contárselo a otra familia" className={`rounded-2xl border border-[#25d366]/35 bg-[#25d366]/[.07] p-3.5 text-[13px] leading-relaxed ${className}`}>
      <p className="font-semibold text-[#7ee2a8]">¿Conoces a otra familia con peques?</p>
      <p className="mt-0.5 opacity-75">Mándales el enlace por WhatsApp: los dos primeros seres mágicos de cada peque son gratis.</p>
      <div className="mt-2.5 flex gap-2">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackClick('invitar_clic', 'whatsapp')}
          className="grid min-h-11 flex-1 place-items-center rounded-xl bg-[#25d366] font-bold text-[#062b14] active:scale-[0.98]"
        >
          Contárselo por WhatsApp
        </a>
        {canNative && (
          <button type="button" onClick={share} className="min-h-11 rounded-xl border border-white/25 px-3 font-semibold active:scale-[0.98]">
            Otras apps
          </button>
        )}
      </div>
    </section>
  );
}
