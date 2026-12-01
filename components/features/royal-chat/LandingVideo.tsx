/**
 * «Míralo en acción»: el vídeo de la portada (lo que vive el peque, visto desde su chat). Sin reproducción automática
 * (lleva sonido) y sin descargar nada hasta que se pulsa: el vídeo solo pesa cuando alguien quiere verlo.
 */
export function LandingVideo() {
  return (
    <section aria-labelledby="video-title" className="mb-8 text-center">
      <h2 id="video-title" className="mb-1 font-serif text-[24px] text-[#f6d77a]">Míralo en acción</h2>
      <p className="mx-auto mb-3 max-w-xs text-[14px] leading-snug text-[#fff6dc]/70">Esto es lo que vive tu peque cuando el elfo travieso y Papá Noel le escriben.</p>
      <div className="mx-auto w-full max-w-[17rem] overflow-hidden rounded-3xl border-2 border-[#f6d77a]/60 bg-black shadow-[0_10px_40px_rgba(0,0,0,.5)]">
        <video
          controls
          playsInline
          loop
          preload="none"
          poster="/video/elfo-travieso.jpg"
          aria-label="Vídeo: el elfo travieso y Papá Noel hablan con tu peque"
          className="aspect-[9/16] w-full bg-black object-cover"
        >
          <source src="/video/elfo-travieso.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
