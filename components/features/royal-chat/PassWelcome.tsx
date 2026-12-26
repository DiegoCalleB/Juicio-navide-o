'use client';

import { useEffect, useState } from 'react';
import { savePass } from '@/lib/myPass';
import { R } from '@/components/LocaleProvider';

/**
 * Llega un enlace de pase (propio o regalado: /?pase=…). Se comprueba, se guarda en este móvil
 * y se quita de la barra de direcciones para que no se comparta por error.
 */
export function PassWelcome() {
  const [state, setState] = useState<'none' | 'ok' | 'bad'>('none');
  // El nombre correcto lo decide la caducidad real del pase (la devuelve la API): un pase que
  // vence más allá del 20 de enero de 2027 es un Pase anual; uno de Navidad, aunque se abra
  // tarde, se sigue llamando de Navidad (grandfathering también en los textos).
  const [annual, setAnnual] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    const token = url.searchParams.get('pase');
    if (!token) return;
    url.searchParams.delete('pase');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    fetch(`/api/pass/${encodeURIComponent(token)}`)
      .then((r) => r.json() as Promise<{ ok: boolean; data?: { state: string; expiresAt?: string | null } }>)
      .then((j) => {
        if (j.ok && j.data?.state === 'ok') {
          savePass(token);
          setAnnual(!!j.data?.expiresAt && Date.parse(j.data.expiresAt) > Date.parse('2027-01-21T00:00:00+01:00'));
          setState('ok');
        } else setState('bad');
      })
      .catch(() => setState('bad'));
  }, []);

  if (state === 'none') return null;
  return state === 'ok' ? (
    <div role="status" className="mb-6 rounded-2xl border border-[#f6d77a]/50 bg-[#f6d77a]/10 p-4 text-center text-[14px] text-[#fff6dc]">
      <p className="text-lg font-bold text-[#f6d77a]">🎁 {annual ? '¡Tienes un Pase anual!' : '¡Tienes un Pase de Navidad!'}</p>
      <p className="mt-1 opacity-85"><R>{annual ? 'Ya está guardado en este móvil. Abre tu portal: no tendrá límite durante 12 meses.' : 'Ya está guardado en este móvil. Abre tu portal: no tendrá límite hasta el 20 de enero.'}</R></p>
      {typeof window !== 'undefined' && window.location.pathname !== '/crear' && (
        <a href="/crear" className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-[#f6d77a] px-4 font-bold text-[#2a0f4a]">Abrir el portal</a>
      )}
    </div>
  ) : (
    <div role="status" className="mb-6 rounded-2xl border border-[#ff8a8c]/40 bg-[#ff8a8c]/10 p-4 text-center text-[13px] text-[#fff6dc]/85">
      Este pase no es válido o ya ha caducado. Aun así, puedes probar gratis.
    </div>
  );
}
