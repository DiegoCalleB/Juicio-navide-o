'use client';

import { useEffect, useState } from 'react';
import { EmailLink } from './EmailLink';
import { hasSavedEmail, isNudgeSnoozed, snoozeNudge } from '@/lib/myEmail';

/**
 * Aviso discreto arriba del panel hasta que la familia guarda su enlace por correo. «Ahora no» lo silencia unos días.
 * Solo aparece si el envío de correo está activo.
 * Mientras se decide (consulta a /api/contacto) se reserva el hueco de la franja con un
 * marcador de la misma altura, para que al aparecer no empuje el panel (CLS). Si el
 * navegador ya sabe que no toca (correo guardado o silenciado), ni siquiera se reserva.
 */
export function EmailNudge({ token }: { token: string }) {
  const [estado, setEstado] = useState<'pendiente' | 'visible' | 'oculto'>(() =>
    hasSavedEmail() || isNudgeSnoozed() ? 'oculto' : 'pendiente',
  );
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (estado !== 'pendiente') return;
    let alive = true;
    fetch('/api/contacto')
      .then((r) => r.json())
      .then((j: { data?: { enabled?: boolean } }) => alive && setEstado(j.data?.enabled ? 'visible' : 'oculto'))
      .catch(() => alive && setEstado('oculto'));
    return () => {
      alive = false;
    };
  }, [estado]);

  if (estado === 'oculto' || saved) return null;
  if (estado === 'pendiente') {
    return <div aria-hidden className="min-h-[74px] border-b border-white/10 bg-[#5eead4]/[.07]" />;
  }

  return (
    <div className="border-b border-white/10 bg-[#5eead4]/[.07] px-4 py-2.5 text-[12.5px] text-[#e8f1ff]">
      {!open ? (
        <div className="flex items-center gap-2">
          <p className="min-w-0 flex-1 leading-snug"><span aria-hidden>✉️ </span><strong className="font-semibold">No pierdas el acceso:</strong> guarda tu enlace en el correo.</p>
          <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-[#5eead4] px-3.5 text-[12px] font-bold text-[#04302b]">Guardar</button>
          <button type="button" onClick={() => { snoozeNudge(); setEstado('oculto'); }} aria-label="Ahora no" className="inline-flex min-h-11 shrink-0 items-center px-2 text-[12px] text-[#e8f1ff]/55">Ahora no</button>
        </div>
      ) : (
        <EmailLink token={token} onSaved={() => setTimeout(() => setSaved(true), 6000)} />
      )}
    </div>
  );
}
