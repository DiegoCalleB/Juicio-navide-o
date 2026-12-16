'use client';

import { DonateCard } from './DonateCard';

/**
 * Aviso para los padres que más usan el portal: recuerda que pueden apoyar el proyecto. Solo en el panel de los padres
 * (nunca en el portal del peque), como mucho una vez cada 30 días, y se puede cerrar sin más.
 */
export function ApoyoAviso({ token, onClose }: { token: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="apoyo-aviso-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-md space-y-3 overflow-y-auto rounded-3xl border border-white/15 bg-[#121d33] p-4 text-[#e8f1ff] shadow-2xl"
      >
        <div className="flex items-start gap-3">
          <h2 id="apoyo-aviso-title" className="min-w-0 flex-1 font-serif text-[19px] leading-snug">💛 ¿Os está gustando Línea Mágica?</h2>
          <button type="button" aria-label="Cerrar" onClick={onClose} className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10">✕</button>
        </div>
        <p className="text-[13px] leading-relaxed text-[#e8f1ff]/75">
          Empezar es gratis. Si os ha hecho ilusión, un apoyo voluntario nos ayuda a mantenerla. Y si vuestro apoyo es de 3,99 € o más, vuestro Pase de Navidad se activa.
        </p>
        <DonateCard roomToken={token} publico compact={false} />
        <button type="button" onClick={onClose} className="w-full min-h-10 rounded-xl border border-white/20 text-[13px] font-semibold text-[#e8f1ff]/75">Ahora no</button>
      </div>
    </div>
  );
}
