'use client';

import { useEffect, useState } from 'react';
import { EmailLink } from './EmailLink';
import { hasSavedEmail, isNudgeSnoozed, snoozeNudge } from '@/lib/myEmail';

/**
 * Aviso discreto arriba del panel hasta que la familia guarda su enlace por correo. «Ahora no» lo silencia unos días.
 * Solo aparece si el envío de correo está activo.
 */
export function EmailNudge({ token }: { token: string }) {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (hasSavedEmail() || isNudgeSnoozed()) return;
    let alive = true;
    fetch('/api/contacto')
      .then((r) => r.json())
      .then((j: { data?: { enabled?: boolean } }) => alive && setShow(!!j.data?.enabled))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!show) return null;
  if (saved) return null;

  return (
    <div className="border-b border-white/10 bg-[#5eead4]/[.07] px-4 py-2.5 text-[12.5px] text-[#e8f1ff]">
      {!open ? (
        <div className="flex items-center gap-2">
          <p className="min-w-0 flex-1 leading-snug"><span aria-hidden>✉️ </span><strong className="font-semibold">No pierdas el acceso:</strong> guarda tu enlace en el correo.</p>
          <button type="button" onClick={() => setOpen(true)} className="shrink-0 rounded-full bg-[#5eead4] px-3 py-1 text-[12px] font-bold text-[#04302b]">Guardar</button>
          <button type="button" onClick={() => { snoozeNudge(); setShow(false); }} aria-label="Ahora no" className="shrink-0 px-1 text-[12px] text-[#e8f1ff]/55">Ahora no</button>
        </div>
      ) : (
        <EmailLink token={token} onSaved={() => setTimeout(() => setSaved(true), 6000)} />
      )}
    </div>
  );
}
