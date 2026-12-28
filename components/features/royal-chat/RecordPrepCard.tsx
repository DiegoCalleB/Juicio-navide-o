'use client';

import { useEffect, useState } from 'react';

/**
 * Tarjeta pequeña «prepara la grabación»: se ve en el panel de los padres antes de entregar un mensaje especial
 * (el primer saludo del portal o al programar mensajes con el planificador). Nunca bloquea ni se interpone
 * entre la familia y el mensaje: «Entendido» o «Ahora no» la quitan de este portal y no vuelve a salir en él.
 * Solo vive en el panel de los padres, nunca en el portal del peque.
 */

const KEY_PORTALES = 'lm_grabar_portales';

export function RecordPrepCard({ roomKey }: { roomKey: string }) {
  // null = aún sin decidir (leyendo el navegador): se reserva el hueco de la tarjeta con
  // un marcador de su altura para que al aparecer no empuje lo que la rodea (CLS).
  const [visible, setVisible] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const portales: string[] = JSON.parse(localStorage.getItem(KEY_PORTALES) ?? '[]') as string[];
      setVisible(!portales.includes(roomKey));
    } catch {
      setVisible(true);
    }
  }, [roomKey]);

  if (visible === null) {
    return <section aria-hidden className="min-h-[161px] rounded-2xl border border-white/12 bg-white/[.04]" />;
  }
  if (!visible) return null;

  const cerrar = () => {
    try {
      const portales: string[] = JSON.parse(localStorage.getItem(KEY_PORTALES) ?? '[]') as string[];
      if (!portales.includes(roomKey)) localStorage.setItem(KEY_PORTALES, JSON.stringify([...portales, roomKey].slice(-50)));
    } catch { /* nada */ }
    setVisible(false);
  };

  return (
    <section aria-label="Prepara la grabación" className="rounded-2xl border border-white/12 bg-white/[.04] p-3 text-[12.5px] leading-relaxed">
      <p className="font-semibold text-[#e8f1ff]">Este momento merece guardarse 📱</p>
      <p className="mt-0.5 text-[#e8f1ff]/75">
        Cuando le enseñes el mensaje, ten el móvil a mano y grábale la reacción. Esos 10 segundos valen oro… y son el recuerdo que te quedará cuando crezca.
      </p>
      <div className="mt-2 flex items-center gap-4">
        <button type="button" onClick={cerrar} className="min-h-11 rounded-xl bg-[#5eead4] px-3.5 text-[12.5px] font-bold text-[#04302b] active:scale-[0.98]">
          Entendido
        </button>
        <button type="button" onClick={cerrar} className="inline-flex min-h-11 items-center px-1 text-[12.5px] font-semibold text-[#e8f1ff]/60 underline-offset-2 active:scale-95">
          Ahora no
        </button>
      </div>
    </section>
  );
}
