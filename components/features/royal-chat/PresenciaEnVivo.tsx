'use client';

import { useEffect, useState } from 'react';

const KEY = 'lm_presencia';
const LATIDO_MS = 60_000;
/** Solo se enseña si hay al menos esta cifra. */
const MINIMO = 1;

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

/** «Ahora mismo» en la portada: cuántas familias hay en la web, en general (no por pantalla ni por persona). */
export function PresenciaEnVivo({ silencioso = false }: { silencioso?: boolean }) {
  const [n, setN] = useState(0);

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
        const data = (await res.json()) as { n?: number };
        if (vivo && typeof data.n === 'number') setN(data.n);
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

  if (silencioso || n < MINIMO) return null; // «silencioso»: solo late, no se enseña (paneles de los padres)
  return (
    <p className="mt-3 text-[13px] font-semibold text-[#7ee2a8]" aria-live="polite">
      {n === 1 ? 'Ahora mismo hay 1 familia en Línea Mágica' : `Ahora mismo, más de ${n} familias están en Línea Mágica`}
    </p>
  );
}
