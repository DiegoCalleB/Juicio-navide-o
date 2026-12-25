'use client';

import { useEffect, useState } from 'react';

/**
 * Aviso de Navidad: invita a los padres a reenviar Línea Mágica al grupo familiar.
 * Solo en el panel de los padres (nunca en la vista del peque), una sola vez por familia
 * (localStorage) y solo hasta el 24 de diciembre (retirada el 25-dic, al pasar la web a Reyes).
 */
const SHARE_URL = 'https://www.lineamagica.es/?utm_source=app&utm_medium=compartir&utm_campaign=familias';
const SHARE_TEXT = '🎄 Papá Noel y los Reyes Magos pueden escribirle a tu peque por su nombre, en directo. Mira:';
const STORAGE_KEY = 'lm_nochebuena_compartir';

/** Día de hoy en España como número AAAAMMDD (mismo enfoque que lib/brand.ts). */
function madridToday(): number {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number);
  return (p[0] ?? 0) * 10000 + (p[1] ?? 0) * 100 + (p[2] ?? 0);
}

function evento(ev: 'compartir_nochebuena_vista' | 'compartir_nochebuena_click'): void {
  void fetch('/api/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev }) }).catch(() => undefined);
}

export function NochebuenaShareCard() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      if (madridToday() >= 20251225) return;
      if (localStorage.getItem(STORAGE_KEY)) return;
      setVisible(true);
      evento('compartir_nochebuena_vista');
    } catch {
      /* sin almacenamiento: no se muestra */
    }
  }, []);
  if (!visible) return null;
  const cerrar = () => {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* sin almacenamiento */
    }
    setVisible(false);
  };
  return (
    <section aria-label="Compartir la magia esta Navidad" className="border-b border-[#25d366]/25 bg-[#25d366]/[.07] px-4 py-3">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-serif text-[16px] leading-snug">La magia se comparte 🎄</p>
          <p className="mt-0.5 text-[13px] leading-relaxed text-[#e8f1ff]/75">Si en tu familia hay más peques, Papá Noel y los Reyes también pueden escribirles por su nombre. Reenvíales esto 👇</p>
        </div>
        <button type="button" aria-label="Cerrar" onClick={cerrar} className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 active:scale-95">✕</button>
      </div>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${SHARE_URL}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          evento('compartir_nochebuena_click');
          cerrar();
        }}
        className="mt-2.5 grid min-h-11 place-items-center rounded-xl bg-[#25d366] px-3 font-bold text-[#062b14] active:scale-[0.98]"
      >
        Reenviar por WhatsApp
      </a>
    </section>
  );
}
