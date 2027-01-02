'use client';

import { useEffect, useRef, useState } from 'react';
import { trackClient, trackClick } from '@/lib/clientEvents';
import { CHARACTERS, resolveCharacter } from '@/lib/characters';
import { BTN_PRIMARY, CARD, SECTION_TITLE } from '../ui';
import { TrackedLink } from '../TrackedLink';
import { RoyalAvatar } from './RoyalAvatar';

/**
 * La demo doble en vivo de la portada: las dos pantallas del mismo portal a la
 * vez (la misma sala demo que se incrusta en el portfolio). Nace como FACHADA
 * ligera — titular, invitación y botón — y los dos iframes solo se montan al
 * tocar el botón: en reposo la sección no carga ni un byte de la demo, para no
 * deshacer el adelgazamiento de la portada.
 *
 * El ciclo se mide mirando la propia sala (sondeo suave mientras la demo está
 * abierta): mensaje nuevo del personaje y, después, respuesta del peque. Como
 * la sala es compartida por todos los visitantes, el «ciclo» certifica que el
 * ciclo completo ha ocurrido a la vista de quien mira, no quién lo ha hecho.
 */
const SESION = 'portfolio';
const MENSAJES_API = `/api/demo/${SESION}/padres/messages`;

export function DemoDoble({ crearHref }: { crearHref: string }) {
  const [started, setStarted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cycleRef = useRef<{ base: Set<string>; kingAt: number | null; done: boolean }>({ base: new Set(), kingAt: null, done: false });
  const reyes = resolveCharacter(CHARACTERS.reyes_magos);

  // Vista de la fachada (una por pestaña, como el resto de «vistas» de la casa).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trackClient('demo_doble_vista', 'web');
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Vigilancia del ciclo mientras la demo está abierta (máx. 12 min).
  useEffect(() => {
    if (!started) return;
    let stop = false;
    const t0 = Date.now();
    const tick = async () => {
      try {
        const res = await fetch(MENSAJES_API, { cache: 'no-store' });
        const body = (await res.json()) as { data?: { messages?: { id: string; from: string; at: string }[] } };
        const msgs = body?.data?.messages ?? [];
        const st = cycleRef.current;
        if (st.base.size === 0) {
          msgs.forEach((m) => st.base.add(m.id));
          return;
        }
        if (st.done) return;
        if (st.kingAt === null) {
          const k = msgs.find((m) => m.from === 'king' && !st.base.has(m.id));
          if (k) st.kingAt = Date.parse(k.at);
        }
        if (st.kingAt !== null) {
          const c = msgs.find((m) => m.from === 'child' && !st.base.has(m.id) && Date.parse(m.at) > (st.kingAt ?? 0));
          if (c) {
            st.done = true;
            trackClick('demo_doble_ciclo', 'web');
          }
        }
      } catch {
        /* la medición nunca rompe la página */
      }
    };
    void tick();
    const iv = setInterval(() => {
      if (!stop && !cycleRef.current.done && Date.now() - t0 < 12 * 60_000) void tick();
    }, 5000);
    return () => {
      stop = true;
      clearInterval(iv);
    };
  }, [started]);

  const start = () => {
    trackClick('demo_doble_inicio', 'web');
    setStarted(true);
  };

  return (
    <section ref={sectionRef} aria-labelledby="demo-doble-title" className="mb-10">
      <h2 id="demo-doble-title" className={SECTION_TITLE}>
        Pruébalo en vivo: escribe como padre, escúchalo como tu peque
      </h2>

      {!started ? (
        <div className={`mx-auto max-w-md p-5 text-center lg:max-w-3xl ${CARD}`}>
          <div className="flex justify-center">
            <RoyalAvatar character={reyes} size={72} />
          </div>
          <p className="mx-auto mt-3 max-w-xl text-balance text-[15px] leading-relaxed text-[#fff6dc]/85">
            Esto no es un vídeo: es el portal de verdad, con una peque de mentira, Lucía. Escribe en el panel de los padres y mira —y escucha— lo que le llega a su portal, en directo y con las voces de Melchor, Gaspar y Baltasar. Y si ella contesta, su respuesta aparece en tu panel.
          </p>
          <button type="button" onClick={start} className={`${BTN_PRIMARY} mx-auto mt-4 max-w-sm`}>
            ▶ Probar la demo en vivo
          </button>
          <p className="mt-2.5 text-[12.5px] text-[#fff6dc]/55">La demo se carga al tocar el botón, para que esta página siga yendo ligera.</p>
        </div>
      ) : (
        <>
          <p className="mx-auto mb-3 max-w-md text-center text-[13.5px] leading-snug text-[#fff6dc]/70 lg:max-w-3xl">
            <strong className="text-[#f6d77a]">1.</strong> Escribe algo bonito en el panel de los padres. <strong className="text-[#f6d77a]">2.</strong> Mira y escucha el portal de Lucía. <strong className="text-[#f6d77a]">3.</strong> Contesta como Lucía y verás su respuesta en el panel.
          </p>
          <div className="mx-auto grid max-w-md gap-4 lg:max-w-5xl lg:grid-cols-2">
            <figure className="overflow-hidden rounded-3xl border border-white/15 bg-[#0a1220] shadow-[0_18px_50px_rgba(0,0,0,.45)]">
              <figcaption className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
                <span className="text-[13px] font-bold uppercase tracking-[.14em] text-[#5eead4]">Panel de padres</span>
                <span className="text-[12px] text-[#e8f1ff]/55">Aquí escribes tú</span>
              </figcaption>
              <iframe
                src={`/embed/demo/${SESION}/padres`}
                title="Demo en vivo: panel de los padres"
                allow="microphone"
                className="block h-[600px] w-full border-0"
              />
            </figure>
            <figure className="overflow-hidden rounded-3xl border border-white/15 bg-[#2a0f4a] shadow-[0_18px_50px_rgba(0,0,0,.45)]">
              <figcaption className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
                <span className="text-[13px] font-bold uppercase tracking-[.14em] text-[#f6d77a]">Tu peque</span>
                <span className="text-[12px] text-[#fff6dc]/55">Lo que ve y oye Lucía</span>
              </figcaption>
              <iframe
                src={`/embed/demo/${SESION}/peque`}
                title="Demo en vivo: el portal del peque"
                allow="microphone"
                className="block h-[600px] w-full border-0"
              />
            </figure>
          </div>
        </>
      )}

      <div className="mx-auto mt-5 max-w-md lg:max-w-3xl">
        <p className="mb-2 text-center text-[13.5px] text-[#fff6dc]/70">La demo es con Lucía, que es de mentira. El de tu peque lleva su nombre, su personaje y solo lo ve tu familia.</p>
        <TrackedLink href={crearHref} ev="cta_crear" className={BTN_PRIMARY}>
          Crear el portal de mi peque
        </TrackedLink>
      </div>
    </section>
  );
}
