import Link from 'next/link';
import { diaryAll } from '@/lib/elfDiary';
import { DiarioNoche } from './DiarioNoche';

/**
 * El diario de Chispa en la portada (REGLA DE ORO: solo lo que Chispa cuenta que hizo, en primera persona).
 * Decisión del dueño (2-dic): se ve completo. Primero las noches ya contadas (deslizables, la última primero)
 * y debajo todas las próximas, para que los peques sepan que cada noche hay una página nueva.
 */
export function DiarioEnPortada({ now }: { now: Date }) {
  const { mode, today, past, upcoming, total } = diaryAll(now);
  const abiertas = past.length;
  return (
    <section aria-labelledby="diario-title" className="mt-2 border-t border-white/10 pt-9 lg:mt-6">
      <div className="text-center">
        <p className="text-[11.5px] font-bold uppercase tracking-[.22em] text-[#7ee2a8]">Escrito por Chispa</p>
        <h2 id="diario-title" className="mt-1.5 font-serif text-[27px] leading-tight text-[#fff6dc] lg:text-[38px]">Mi diario de travesuras</h2>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-[#fff6dc]/75">
          {mode === 'sample' ? 'El 1 de diciembre empiezo a viajar y cada noche abro una puerta nueva. Mira todo lo que me espera.' : 'Cada noche hago una trastada y abro una puerta nueva.'}
        </p>
        {mode !== 'sample' && (
          <p className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full border border-[#f6d77a]/30 bg-[#f6d77a]/10 px-3.5 py-1 text-[13px] font-semibold text-[#f6d77a]">
            {abiertas} de {total} noches contadas
          </p>
        )}
      </div>

      <ol aria-label="Las noches de diciembre" className="mx-auto mt-5 grid max-w-md grid-cols-8 gap-1.5 lg:max-w-3xl lg:grid-cols-12">
        {Array.from({ length: total }, (_, i) => i + 1).map((day) => {
          const hecha = day <= (today ?? (mode === 'all' ? total : 0));
          const hoy = day === today;
          return (
            <li key={day}>
              <Link href={hecha ? `#noche-${day}` : `/diario-de-chispa#noche-${day}`} aria-label={`Noche ${day}${hoy ? ', la de hoy' : hecha ? '' : ', próxima'}`} className={`grid aspect-square place-items-center rounded-lg border text-[14px] font-bold active:scale-95 ${hoy ? 'border-[#f6d77a] bg-[#f6d77a] text-[#3a2a00]' : hecha ? 'border-[#f6d77a]/50 bg-[#f6d77a]/15 text-[#f6d77a]' : 'border-white/15 text-[#fff6dc]/45'}`}>{day}</Link>
            </li>
          );
        })}
      </ol>

      {past.length > 0 && (
        <>
          <ul aria-label="Noches ya contadas (desliza para ver más)" className="-mx-4 mt-6 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto px-4 pb-3 lg:mx-0 lg:px-0">
            {past.map((e, i) => (
              <li key={e.day} className="flex w-[82%] shrink-0 snap-center sm:w-[22rem]">
                <DiarioNoche e={e} ratio="16/9" eager={i < 1} etiqueta={e.day === today ? `Anoche · ${e.day} de diciembre` : `Noche del ${e.day} de diciembre`} className="w-full" />
              </li>
            ))}
          </ul>
          {past.length > 1 && <p aria-hidden className="text-center text-[12px] text-[#fff6dc]/45">Desliza para ver las noches anteriores →</p>}
        </>
      )}

      <p className="mt-6 text-center">
        <Link href="/diario-de-chispa" className="text-[14px] font-semibold text-[#f6d77a] underline-offset-4 hover:underline">Ver todas las noches, también las que vienen →</Link>
      </p>
    </section>
  );
}
