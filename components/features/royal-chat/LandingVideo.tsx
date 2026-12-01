'use client';

import { useState } from 'react';

/** Reel de Instagram con el vídeo definitivo. Sus reproducciones suman en el reel. */
const REEL_ID = 'DgYZrDuoFRF';
const PERFIL = 'https://www.instagram.com/lineamagica.es/';

/**
 * «Míralo en acción». No se carga nada de Instagram hasta pulsar: la portada sigue ligera y sin terceros.
 * Si Instagram no carga, queda el MP4 propio como respaldo.
 */
function contar(ev: 'ver' | 'ig' | 'seguir') {
  try { void fetch('/api/video', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev }) }); } catch { /* nunca rompe */ }
}

export function LandingVideo() {
  const [modo, setModo] = useState<'cartel' | 'reel' | 'propio'>('cartel');
  const ver = () => {
    setModo('reel');
    contar('ver');
  };
  return (
    <section aria-labelledby="video-title" className="text-center">
      <h2 id="video-title" className="mb-1 font-serif text-[24px] text-[#f6d77a]">Míralo en acción</h2>
      <p className="mx-auto mb-3 max-w-xs text-[14px] leading-snug text-[#fff6dc]/70">Esto es lo que vive tu peque cuando el elfo travieso y Papá Noel le escriben.</p>
      <div className="mx-auto w-full max-w-[17rem] overflow-hidden rounded-3xl border-2 border-[#f6d77a]/60 bg-black shadow-[0_10px_40px_rgba(0,0,0,.5)]">
        {modo === 'cartel' && (
          <button type="button" onClick={ver} aria-label="Ver el vídeo" className="relative block aspect-[9/16] w-full bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/video/elfo-travieso.jpg" alt="" className="size-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-[#f6d77a] text-[26px] text-[#2a0f4a] shadow-lg">▶</span>
            </span>
          </button>
        )}
        {modo === 'reel' && (
          <iframe
            src={`https://www.instagram.com/reel/${REEL_ID}/embed/`}
            title="Vídeo: el elfo travieso y Papá Noel hablan con tu peque"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="block aspect-[9/16] w-full border-0 bg-black"
          />
        )}
        {modo === 'propio' && (
          <video controls playsInline autoPlay poster="/video/elfo-travieso.jpg" aria-label="Vídeo: el elfo travieso y Papá Noel hablan con tu peque" className="aspect-[9/16] w-full bg-black object-cover">
            <source src="/video/elfo-travieso.mp4" type="video/mp4" />
          </video>
        )}
      </div>
      <div className="mx-auto mt-4 w-full max-w-[17rem] rounded-2xl border border-[#f6d77a]/40 bg-[#f6d77a]/[.07] p-3.5">
        <p className="font-serif text-[17px] leading-snug text-[#fff6dc]">¿Te ha gustado? Ayúdanos a que la magia llegue a más casas</p>
        <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/70">Un comentario y un «me gusta» en Instagram nos ayudan muchísimo.</p>
        <a
          href={`https://www.instagram.com/reel/${REEL_ID}/`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => contar('ig')}
          className="mt-3 flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-4 text-[15px] font-extrabold text-[#2a0f4a] active:scale-[0.99]"
        >
          Comentar en Instagram
        </a>
        <a
          href={PERFIL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => contar('seguir')}
          className="mt-2 flex min-h-11 items-center justify-center rounded-xl border border-[#f6d77a]/50 px-4 text-[14px] font-semibold text-[#f6d77a]"
        >
          Seguir a Línea Mágica
        </a>
      </div>
      {modo === 'reel' && (
        <p className="mt-2 text-[12.5px] text-[#fff6dc]/60">
          ¿No carga? <button type="button" onClick={() => setModo('propio')} className="underline underline-offset-2">Míralo aquí</button>
        </p>
      )}
    </section>
  );
}
