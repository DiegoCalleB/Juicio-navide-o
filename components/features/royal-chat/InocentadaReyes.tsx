'use client';

import { useState } from 'react';
import { trackClick } from '@/lib/clientEvents';
import { contar } from './LandingVideo';

/** El vídeo de la inocentada a los Reyes, en el canal de YouTube (28-dic-2026). */
const VIDEO_ID = 'gs4zgmqjBWI';
const VIDEO_URL = `https://www.youtube.com/shorts/${VIDEO_ID}`;
/** Miniatura vertical (720×1280) que sirve YouTube: es solo la fachada, no carga ningún iframe. */
const POSTER = `https://i.ytimg.com/vi/${VIDEO_ID}/oar2.jpg`;

/**
 * Bloque estacional de la portada: la inocentada a los Reyes Magos del Día de los
 * Inocentes (Chispa se la lía a Baltasar: primero el globo de agua, luego el de harina).
 * Solo lo pinta RoyalLanding en fase 'reyes': el 7 de enero, al pasar la portada a
 * 'raton', desaparece solo, sin tocar código.
 * Ligero o no entra (auditoría de rendimiento, dic-2026): fachada con la miniatura y
 * botón de play, como los reels de «Míralo en acción»; el iframe de YouTube solo se
 * carga al pulsar. La apertura se cuenta como los demás vídeos de la portada
 * (`contar('ver')` y `video_reel` con detalle `inocentada`).
 */
export function InocentadaReyes() {
  const [abierto, setAbierto] = useState(false);
  const abrir = () => {
    setAbierto(true);
    contar('ver');
    trackClick('video_reel', 'inocentada');
  };
  return (
    <section aria-labelledby="inocentada-title" className="text-center">
      <h2 id="inocentada-title" className="mb-2 font-serif text-[24px] text-[#f6d77a]">La inocentada a los Reyes Magos</h2>
      <p className="mx-auto mb-4 max-w-md text-balance text-[14.5px] leading-relaxed text-[#fff6dc]/80">
        Chispa, el elfo travieso, se la ha liado a Baltasar: primero el globo de agua, luego el de harina. Feliz Día de los Inocentes.
      </p>
      <div className="mx-auto w-[11.5rem]">
        <div className="overflow-hidden rounded-3xl border-2 border-[#f6d77a]/60 bg-black shadow-[0_10px_40px_rgba(0,0,0,.5)]">
          {!abierto ? (
            <button type="button" onClick={abrir} aria-label="Ver el vídeo: la inocentada a los Reyes Magos" className="relative block aspect-[9/16] w-full bg-gradient-to-b from-[#3b1466] to-[#120822]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={POSTER} alt="" aria-hidden width={720} height={1280} loading="lazy" decoding="async" className="size-full object-cover" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-[#f6d77a] text-[26px] text-[#2a0f4a] shadow-lg">▶</span>
              </span>
            </button>
          ) : (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
              title="Vídeo: la inocentada a los Reyes Magos"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block aspect-[9/16] w-full border-0 bg-black"
            />
          )}
        </div>
        {abierto && (
          <p className="mt-2 text-[12.5px] text-[#fff6dc]/60">
            ¿No carga?{' '}
            <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Ábrelo en YouTube</a>
          </p>
        )}
      </div>
    </section>
  );
}
