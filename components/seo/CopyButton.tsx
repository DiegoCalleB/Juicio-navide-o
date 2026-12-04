'use client';

import { useState } from 'react';

/** Copia un texto al portapapeles. Mejora opcional: sin JS el texto sigue visible y seleccionable. */
export function CopyButton({ text, label = 'Copiar mensaje', doneLabel = '¡Copiado!' }: { text: string; label?: string; doneLabel?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          /* sin permisos: el texto se puede seleccionar a mano */
        }
      }}
      className="mt-2 inline-flex min-h-9 items-center rounded-full border border-[#f6d77a]/40 px-3 text-[12.5px] font-bold text-[#f6d77a] active:scale-95"
    >
      {done ? doneLabel : label}
    </button>
  );
}
