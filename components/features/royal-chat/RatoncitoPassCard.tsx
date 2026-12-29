'use client';

import { useEffect, useState } from 'react';
import { trackClient, trackClick } from '@/lib/clientEvents';
import { PassOffer, type BillingInfo } from '@/components/features/royal-chat/PassOffer';

/** Día de hoy en España como número AAAAMMDD (mismo enfoque que lib/brand.ts). */
function madridToday(): number {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number);
  return (p[0] ?? 0) * 10000 + (p[1] ?? 0) * 100 + (p[2] ?? 0);
}

/**
 * Tarjeta del Pase anual en el panel de padres (nunca en la vista del peque).
 * Solo desde el 26 de diciembre de 2026 (hora de Madrid) y solo si el modelo anual está
 * activo en el servidor (billing.annual): antes de esa fecha no se pinta nada, ni
 * con el reloj del móvil adelantado. Si la familia ya tiene pase, tampoco sale
 * (lo decide quien la monta: solo se renderiza sin pase).
 */
export function RatoncitoPassCard({ billing, roomToken, descartadaInicial = false }: { billing: BillingInfo; roomToken?: string; descartadaInicial?: boolean }) {
  // La visibilidad se decide en el primer render (modelo anual + fecha): son datos que ya
  // están al montar, y así la tarjeta nace en su sitio en vez de insertarse a los 2-3 s
  // empujando el compositor (CLS). El conteo de la vista sigue yendo en un efecto.
  const [visible] = useState(() => !!billing.annual && madridToday() >= 20261226);
  const [open, setOpen] = useState(false);
  // Descartable con memoria (V3): la ✕ la quita de en medio y la cookie `lm-pase-no-<token>`
  // lo recuerda 14 días (la página la lee y pasa `descartadaInicial`). La oferta no
  // desaparece: queda como línea fina en los ajustes del panel y en la puerta del ser.
  const [descartada, setDescartada] = useState(descartadaInicial);

  useEffect(() => {
    if (visible && !descartada) trackClient('ratoncito_tarjeta_vista');
  }, [visible, descartada]);

  if (!visible || descartada) return null;

  const descartar = () => {
    if (roomToken) {
      document.cookie = `lm-pase-no-${roomToken}=${new Date().toISOString()}; path=/; max-age=${14 * 86_400}; samesite=lax; secure`;
    }
    setDescartada(true);
  };
  return (
    <section aria-label="El Ratoncito Pérez y el Pase anual" className="relative border-b border-[#f6d77a]/25 bg-[#f6d77a]/[.06] px-4 py-3">
      <button type="button" onClick={descartar} aria-label="Ahora no: ocultar la tarjeta del Pase" className="absolute right-1.5 top-1.5 grid size-11 place-items-center rounded-full text-[15px] text-[#e8f1ff]/60 active:bg-white/10">
        ✕
      </button>
      <p className="pr-10 font-serif text-[16px] leading-snug">El Ratoncito Pérez trabaja todo el año 🐭</p>
      <p className="mt-0.5 text-[13px] leading-relaxed text-[#e8f1ff]/75">
        Cada diente que se cae es una visita suya. Con el Pase anual, todos los seres mágicos quedan abiertos para todos tus peques durante 12 meses, con un solo pago y sin suscripción.
      </p>
      {open ? (
        <div className="mt-3">
          <PassOffer billing={billing} roomToken={roomToken} title="Pase anual" extra />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            trackClick('ratoncito_tarjeta_clic');
            setOpen(true);
          }}
          className="mt-2.5 grid min-h-11 w-full place-items-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-3 font-bold text-[#2a0f4a] active:scale-[0.98]"
        >
          Quiero el Pase anual · {billing.price}
        </button>
      )}
    </section>
  );
}
