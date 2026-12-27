'use client';

import Image from 'next/image';
import { useState } from 'react';
import { trackClick } from '@/lib/clientEvents';

/** Reels de Instagram con los vídeos de la portada. Sus reproducciones suman en cada reel. */
export const REELS = [
  { id: 'Dg-QEnyON3w', label: 'Papá Noel le escribe a tu peque', poster: '/video/papa-noel-480.svg' },
  { id: 'DhJRl-3OQpE', label: 'Los Reyes Magos les mandan fotos a Alba y Emma', poster: '/video/reyes-magos-480.svg' },
  { id: 'DhOHFjgwDid', label: 'Los Reyes Magos bailan el Jingle', poster: '/video/reyes-jingle-480.svg' },
  { id: 'DgYZrDuoFRF', label: 'El elfo travieso y Papá Noel hablan con tu peque', poster: '/video/elfo-travieso-480.webp' },
  { id: 'DgbRXMbo6N5', label: 'Mira lo que el elfo le escribe a tu peque', poster: '/video/reel-llave.jpg' },
] as const;
export const REEL_URL = (id: string) => `https://www.instagram.com/reel/${id}/`;

export function contar(ev: 'ver' | 'ig' | 'seguir' | 'wa') {
  try { void fetch('/api/video', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev }) }); } catch { /* nunca rompe */ }
}

/**
 * «Míralo en acción». Se deslizan de lado. No se carga nada de Instagram hasta pulsar un vídeo: la portada sigue
 * ligera y sin terceros. Si el primero no carga, queda el MP4 propio como respaldo.
 * Tarjetas estrechas (11,5rem) desde la limpieza «Marie Kondo» de la portada (dic-2026):
 * un vídeo protagonista y el segundo en el carril, sin comerse media pantalla extra.
 * Con `soloReyes` (la portada en fase 'reyes') el escaparate de vídeos es 100 % Reyes: solo
 * quedan los dos reels de los Reyes Magos (el de las fotos a Alba y Emma y el del Jingle) y
 * los del elfo quedan aparcados hasta el año que viene
 * (y sin el respaldo propio, que es un vídeo del elfo: el enlace pasa a ser el de Instagram).
 */
export function LandingVideo({ soloReyes = false }: { soloReyes?: boolean }) {
  const reels = soloReyes ? REELS.filter((r) => r.id === 'DhJRl-3OQpE' || r.id === 'DhOHFjgwDid') : REELS;
  const [abiertos, setAbiertos] = useState<Record<string, 'reel' | 'propio'>>({});
  const abrir = (id: string) => {
    setAbiertos((a) => ({ ...a, [id]: 'reel' }));
    contar('ver');
    trackClick('video_reel', `r${reels.findIndex((r) => r.id === id) + 1}`);
  };
  return (
    <section aria-labelledby="video-title" className="text-center">
      <h2 id="video-title" className="mb-3 font-serif text-[24px] text-[#f6d77a]">Míralo en acción</h2>
      <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:justify-center lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {reels.map((r, i) => {
          const modo = abiertos[r.id];
          return (
            <li key={r.id} className="w-[11.5rem] shrink-0 snap-center">
              <div className="overflow-hidden rounded-3xl border-2 border-[#f6d77a]/60 bg-black shadow-[0_10px_40px_rgba(0,0,0,.5)]">
                {!modo && (
                  <button type="button" onClick={() => abrir(r.id)} aria-label={`Ver el vídeo: ${r.label}`} className="relative block aspect-[9/16] w-full bg-gradient-to-b from-[#3b1466] to-[#120822]">
                    {r.poster && (
                      <Image src={r.poster} alt="" aria-hidden width={480} height={853} sizes="248px" className="size-full object-cover" />
                    )}
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex size-16 items-center justify-center rounded-full bg-[#f6d77a] text-[26px] text-[#2a0f4a] shadow-lg">▶</span>
                    </span>
                  </button>
                )}
                {modo === 'reel' && (
                  <iframe
                    src={`${REEL_URL(r.id)}embed/`}
                    title={`Vídeo: ${r.label}`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="block aspect-[9/16] w-full border-0 bg-black"
                  />
                )}
                {modo === 'propio' && (
                  <video controls playsInline autoPlay poster="/video/elfo-travieso.webp" aria-label={`Vídeo: ${r.label}`} className="aspect-[9/16] w-full bg-black object-cover">
                    <source src="/video/elfo-travieso.mp4" type="video/mp4" />
                  </video>
                )}
              </div>
              {modo === 'reel' && (
                <p className="mt-2 text-[12.5px] text-[#fff6dc]/60">
                  ¿No carga?{' '}
                  {i === 0 && !soloReyes ? (
                    <button type="button" onClick={() => setAbiertos((a) => ({ ...a, [r.id]: 'propio' }))} className="underline underline-offset-2">Míralo aquí</button>
                  ) : (
                    <a href={REEL_URL(r.id)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Ábrelo en Instagram</a>
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
