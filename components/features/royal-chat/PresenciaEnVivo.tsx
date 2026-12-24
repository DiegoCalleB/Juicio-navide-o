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
 * Prueba social de la portada, dos líneas:
 * - «Ahora mismo hay N familias en Línea Mágica»: los navegadores con latido en los
 *   últimos 2,5 minutos, contados en el servidor. Estuvo en la portada hasta el
 *   24-dic, cuando el cambio del hero la sustituyó por la línea del día porque la
 *   cifra en directo era baja (3-5) y sonaba a sitio vacío. El dueño la pidió de
 *   vuelta esa misma noche (24-dic, 21:46: «me gusta entrar y ver cuánta gente hay
 *   en cada momento») y minutos después fijó el mínimo (21:53: «Pon un mínimo de
 *   3 para mostrar la de familias»): se enseña SOLO si la presencia es 3 o más;
 *   por debajo no se pinta nada, sin texto sustituto. La cifra y la API no cambian:
 *   solo cambia el pintado.
 * - «Hoy ya la han usado N peques»: el acumulado real del día (peques distintos cuyo
 *   portal se ha creado hoy o ha tenido mensajes hoy; hasta el 24-dic se contaban
 *   familias y el dueño pidió peques). Solo se enseña si es 1 o más.
 * El latido se manda igual en el modo «silencioso» de los paneles de los padres,
 * pero allí no se enseña ninguna de las dos líneas.
 */
export function PresenciaEnVivo({ silencioso = false }: { silencioso?: boolean }) {
  const [ahora, setAhora] = useState<number | null>(null);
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
        const data = (await res.json()) as { n?: number; hoy?: number };
        if (vivo && typeof data.n === 'number') setAhora(data.n);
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

  if (silencioso || ahora === null) return null; // «silencioso»: solo late, no se enseña (paneles de los padres); sin respuesta aún, nada que enseñar
  return (
    <>
      {ahora >= 3 && (
        <p className="mt-3 text-[13px] font-semibold text-[#7ee2a8]" aria-live="polite">
          {`Ahora mismo hay ${ahora} familias en Línea Mágica`}
        </p>
      )}
      {hoy >= 1 && (
        <p className="mt-1 text-[13px] font-semibold text-[#7ee2a8]" aria-live="polite">
          {hoy === 1 ? 'Hoy ya la ha usado 1 peque' : `Hoy ya la han usado ${hoy} peques`}
        </p>
      )}
    </>
  );
}
