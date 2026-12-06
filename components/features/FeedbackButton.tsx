'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { trackClient } from '@/lib/clientEvents';
import { FeedbackForm } from './FeedbackForm';

/** Botón que abre el formulario de comentarios en una hoja sobre la pantalla. Solo para los padres. */
export function FeedbackButton({
  token,
  className = '',
  children,
  tone = 'panel',
}: {
  token?: string;
  className?: string;
  children?: ReactNode;
  tone?: 'panel' | 'landing';
}) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    const btn = opener.current;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      btn?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={opener}
        type="button"
        onClick={() => { trackClient('comentarios_abrir'); setOpen(true); }}
        className={className}
      >
        {children ?? '💬 Cuéntanos qué mejorar'}
      </button>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 sm:items-center" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div role="dialog" aria-modal="true" aria-labelledby={titleId} className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-white/15 bg-[#121d33] p-5 shadow-2xl sm:rounded-3xl">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h2 id={titleId} className="font-serif text-[22px] text-[#fff6dc]">Cuéntanos qué mejorar</h2>
                <p className="mt-0.5 text-[13px] text-[#e8f1ff]/65">Problemas, ideas o dudas. Lo leemos todo.</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-[16px] text-[#e8f1ff]">✕</button>
            </div>
            <FeedbackForm token={token} tone={tone} onDone={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
