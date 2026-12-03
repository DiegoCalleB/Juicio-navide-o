'use client';

import { useState } from 'react';
import { removeRoom } from '@/lib/myRooms';
import type { ApiResult } from './mapping';

/**
 * Borrar un portal cuando los padres quieran: pide confirmar, borra mensajes, audios y fotos de los dos móviles y quita
 * el portal de la lista de este móvil. Con `onDeleted` avisa al padre (p. ej. la página de la familia); sin él, vuelve a la portada.
 */
export function DeletePortal({ token, childName, compact = false, onDeleted }: { token: string; childName: string; compact?: boolean; onDeleted?: () => void }) {
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const erase = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/rooms/${token}`, { method: 'DELETE' });
      const json = (await res.json()) as ApiResult<null>;
      if (!json.ok) throw new Error(json.error?.message ?? 'No se pudo borrar.');
      removeRoom(`/paje/${token}`);
      if (onDeleted) onDeleted();
      else window.location.href = '/';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo borrar.');
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      {ask ? (
        <div role="alertdialog" aria-label="Confirmar borrado del portal" className="flex flex-wrap items-center gap-2 rounded-xl bg-[#ff8a8c]/10 p-2.5 text-[13px]">
          <span className="flex-1 font-semibold text-[#ff8a8c]">¿Borrar el portal de {childName} para siempre?</span>
          <button type="button" onClick={erase} disabled={busy} className="rounded-lg bg-[#ff8a8c] px-3 py-1.5 font-bold text-[#2a0a0c] disabled:opacity-50">
            {busy ? 'Borrando…' : 'Sí, borrar'}
          </button>
          <button type="button" onClick={() => setAsk(false)} disabled={busy} className="rounded-lg border border-white/20 px-3 py-1.5 font-semibold">No</button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAsk(true)}
          className={compact ? 'w-full py-1 text-center text-[12.5px] font-semibold text-[#ff8a8c]/80 underline underline-offset-2' : 'min-h-11 w-full rounded-xl border border-[#ff8a8c]/50 font-bold text-[#ff8a8c]'}
        >
          Borrar este portal
        </button>
      )}
      {error && <p role="alert" className="text-[13px] text-[#ff8a8c]">{error}</p>}
    </div>
  );
}
