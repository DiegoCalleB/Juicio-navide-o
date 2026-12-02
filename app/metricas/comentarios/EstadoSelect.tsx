'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const NEXT: Record<string, { to: 'nuevo' | 'leido' | 'resuelto'; label: string }[]> = {
  nuevo: [{ to: 'leido', label: 'Marcar como leído' }, { to: 'resuelto', label: 'Resuelto' }],
  leido: [{ to: 'resuelto', label: 'Resuelto' }, { to: 'nuevo', label: 'Volver a nuevo' }],
  resuelto: [{ to: 'nuevo', label: 'Reabrir' }],
};

export function EstadoSelect({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const change = async (to: string) => {
    setBusy(true);
    await fetch('/api/metricas/comentarios', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status: to }) }).catch(() => undefined);
    setBusy(false);
    router.refresh();
  };
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {(NEXT[status] ?? []).map((a) => (
        <button key={a.to} type="button" disabled={busy} onClick={() => change(a.to)} className="rounded-full border border-white/20 px-3 py-1 text-[12px] text-white/80 disabled:opacity-50">{a.label}</button>
      ))}
    </div>
  );
}
