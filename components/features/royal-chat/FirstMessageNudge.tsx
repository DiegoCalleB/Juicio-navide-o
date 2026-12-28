'use client';

import { useEffect } from 'react';

/**
 * Aviso para los padres cuando el portal lleva más de 24 h sin ningún mensaje suyo. Solo se ve en el panel de los padres.
 * Cuenta cuántas veces se ve y cuántas se pulsa (contadores propios, sin datos personales).
 */
export function FirstMessageNudge({ short, onWrite }: { short: string; onWrite: () => void }) {
  useEffect(() => {
    fetch('/api/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev: 'aviso_primero_vista' }) }).catch(() => {});
  }, []);

  return (
    <div role="status" className="flex items-center gap-2 border-b border-white/10 bg-[#f6d77a]/[.08] px-4 py-2.5 text-[12.5px] text-[#e8f1ff]">
      <p className="min-w-0 flex-1 leading-snug">
        <strong className="font-semibold">{short} espera tu primer mensaje.</strong> Escríbele algo y lo verá al abrir su portal.
      </p>
      <button
        type="button"
        onClick={() => {
          fetch('/api/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev: 'aviso_primero_clic' }) }).catch(() => {});
          onWrite();
        }}
        className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-[#f6d77a] px-3.5 text-[12px] font-bold text-[#2a1d00] active:scale-95"
      >
        Escribirle
      </button>
    </div>
  );
}
