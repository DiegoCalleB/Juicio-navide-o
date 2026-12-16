/**
 * Vídeo del héroe de temporada (Papá Noel; Reyes cuando exista su asset).
 * Se reproduce solo, en silencio y en bucle: es el protagonista visual de la ventana y no
 * carga nada de terceros. El póster es el fotograma del «shhh», para que el primer
 * pantallazo ya sea el personaje aunque el vídeo tarde en arrancar.
 */
export function HeroVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  return (
    <div className="mx-auto w-full max-w-[19rem] lg:max-w-[21rem]">
      <div className="overflow-hidden rounded-3xl border-2 border-[#f6d77a]/60 bg-black shadow-[0_10px_40px_rgba(0,0,0,.5)]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={label}
          className="block aspect-[9/16] w-full bg-black object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
