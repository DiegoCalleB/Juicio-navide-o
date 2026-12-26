'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getCheckoutReturn, savePass, setCheckoutReturn } from '@/lib/myPass';
import { R } from '@/components/LocaleProvider';

export function PassReady({ passToken, passLink, annual = false }: { passToken: string | null; passLink: string | null; annual?: boolean }) {
  const [back, setBack] = useState<string | null>(null);

  useEffect(() => {
    if (passToken) savePass(passToken);
    setBack(getCheckoutReturn());
    setCheckoutReturn(null);
  }, [passToken]);

  if (!passToken || !passLink) {
    return (
      <main className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-[#0a1220] px-4 text-center text-[#e8f1ff]">
        <div className="max-w-sm space-y-4">
          <h1 className="text-2xl font-bold">El pago no se ha completado</h1>
          <p className="opacity-75">No se ha hecho ningún cargo. Puedes volver e intentarlo de nuevo.</p>
          <Link href="/" className="inline-flex min-h-12 items-center rounded-2xl bg-[#5eead4] px-5 font-bold text-[#04302b]">Volver</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="fixed inset-0 z-40 overflow-y-auto bg-[#0a1220] text-[#e8f1ff]">
      <div className="mx-auto max-w-md space-y-4 px-4 pb-10 pt-10">
        <p className="text-center text-4xl" aria-hidden>🎁</p>
        <h1 className="text-center text-2xl font-bold">{annual ? '¡Ya tienes tu Pase anual!' : '¡Ya tienes tu Pase de Navidad!'}</h1>
        <p className="text-center text-[14px] opacity-75">
          <R>{back ? 'Tu portal ya no tiene límite. ' : ''}{annual ? 'Los portales que crees desde este móvil tampoco tendrán límite durante 12 meses.' : 'Los portales que crees desde este móvil tampoco tendrán límite hasta el 20 de enero.'}</R>
        </p>

        {back && (
          <Link href={back} className="flex min-h-12 items-center justify-center rounded-2xl bg-[#5eead4] font-bold text-[#04302b]">
            Volver a mi panel
          </Link>
        )}
        {!back && (
          <Link href="/crear" className="flex min-h-12 items-center justify-center rounded-2xl bg-[#5eead4] font-bold text-[#04302b]">
            Abrir un portal
          </Link>
        )}

        <section className="space-y-2 rounded-2xl border border-white/15 bg-white/[.04] p-4 text-[13px]">
          <p className="font-semibold">Guarda tu pase</p>
          <p className="opacity-70"><R>Ya está guardado en este móvil. Si quieres usarlo en otro, mándatelo:</R></p>
          <a
            href={`mailto:?subject=${encodeURIComponent(annual ? 'Mi Pase anual' : 'Mi Pase de Navidad')}&body=${encodeURIComponent(passLink)}`}
            className="flex min-h-10 items-center justify-center rounded-xl border border-[#5eead4]/40 font-semibold text-[#5eead4]"
          >
            Enviármelo por correo
          </a>
        </section>
        <p className="text-center text-[11px] opacity-50">Recibirás el recibo de Stripe en tu correo.</p>
      </div>
    </main>
  );
}
