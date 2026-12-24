'use client';

import { useEffect, useState } from 'react';

const KEY = 'lm_presencia';
const LATIDO_MS = 60_000;

function idAnonimo(): string | null {
  try {
    const guardado = sessionStorage.getItem(KEY);
    if (guardado && /^[a-z0-9]{12,40}$/.test(guardado)) return guardado;
    const nuevo = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 24);
    sessionStorage.setItem(KEY, nuevo);
    return nuevo;
  } catch {
    return null; // sin sessionStorage: se cuenta sin identificador y no se envía nada que pueda repetirse
  }
}

/**
 * Prueba social de la portada: «Hoy ya la han usado N familias», el acumulado real del
 * día (familias distintas que hoy han creado un portal o han enviado mensajes en los
 * suyos, contado en el servidor). Antes aquí vivía el «ahora mismo hay X familias» en
 * directo, pero la presencia solo guarda unos 15 minutos y ni en la noche más fuerte
 * del año pasaba de 3-5: sonaba a sitio vacío. El latido se sigue mandando igual
 * (alimenta la presencia y trae el dato del día en la respuesta); lo que cambia es
 * solo lo que se enseña. Sin dato (o con el modo «silencioso» de los paneles de los
 * padres) no se enseña nada.
 */
export function PresenciaEnVivo({ silencioso = false }: { silencioso?: boolean }) {
  const [hoy, setHoy] = useState(0);

  useEffect(() => {
    const id = idAnonimo();
    let vivo = true;
    const pulso = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const res = await fetch('/api/presencia', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id }),
          keepalive: true,
        });
        const data = (await res.json()) as { hoy?: number };
        if (vivo && typeof data.hoy === 'number') setHoy(data.hoy);
      } catch {
        /* sin red: se calla */
      }
    };
    pulso();
    const t = setInterval(pulso, LATIDO_MS);
    document.addEventListener('visibilitychange', pulso);
    return () => {
      vivo = false;
      clearInterval(t);
      document.removeEventListener('visibilitychange', pulso);
    };
  }, []);

  if (silencioso || hoy < 1) return null; // «silencioso»: solo late, no se enseña (paneles de los padres)
  return (
    <p className="mt-3 text-[13px] font-semibold text-[#7ee2a8]" aria-live="polite">
      {hoy === 1 ? 'Hoy ya la ha usado 1 familia' : `Hoy ya la han usado ${hoy} familias`}
    </p>
  );
}
