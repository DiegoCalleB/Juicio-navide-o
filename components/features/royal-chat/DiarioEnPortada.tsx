import Link from 'next/link';
import { diaryAll } from '@/lib/elfDiary';
import { DiarioNoche } from './DiarioNoche';

/**
 * El diario de Chispa en la portada (REGLA DE ORO: solo lo que Chispa cuenta que hizo, en primera persona).
 * Decisión del dueño (2-dic): se ve completo. Primero las noches ya contadas (deslizables, la última primero)
 * y debajo todas las próximas, para que los peques sepan que cada noche hay una página nueva.
 * Modo `compact` (ventanas de Papá Noel y Reyes): el diario no compite con el héroe de temporada;
 * se enseña reducido a las 3 últimas noches contadas, sin el calendario, y con el enlace claro a
 * /ideas-elfo. La página /ideas-elfo y el diario completo no cambian.
 */
export function DiarioEnPortada({ now, compact = false }: { now: Date; compact?: boolean }) {
  const { mode, today, past, upcoming, total } = diaryAll(now);
  const abiertas = past.length;
  const visibles = compact ? past.slice(0, 3) : past;
  return (
    <section aria-labelledby="diario-title" className="mt-2 border-t border-white/10 pt-9 lg:mt-6">
      <div className="text-center">
        <p className="text-[11.5px] font-bold uppercase tracking-[.22em] text-[#7ee2a8]">Lo cuenta el elfo</p>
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

      {!compact && (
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
      )}

      {visibles.length > 0 && (
        <>
          <ul aria-label="Noches ya contadas (desliza para ver más)" className="-mx-4 mt-6 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto px-4 pb-3 lg:mx-0 lg:px-0">
            {visibles.map((e, i) => (
              <li key={e.day} className="flex w-[82%] shrink-0 snap-center sm:w-[22rem]">
                <DiarioNoche e={e} ratio="16/9" eager={i < 1} etiqueta={e.day === today ? `Anoche · ${e.day} de diciembre` : `Noche del ${e.day} de diciembre`} className="w-full" />
              </li>
            ))}
          </ul>
          {visibles.length > 1 && <p aria-hidden className="text-center text-[12px] text-[#fff6dc]/45">Desliza para ver las noches anteriores →</p>}
        </>
      )}

      {compact ? (
        <div className="mt-6 text-center">
          <p>
            <Link href="/ideas-elfo" className="text-[15px] font-bold text-[#f6d77a] underline underline-offset-4 hover:underline">Ver todas las trastadas del elfo →</Link>
          </p>
          <p className="mt-2">
            <Link href="/diario-de-chispa" className="text-[13px] font-semibold text-[#fff6dc]/60 underline-offset-4 hover:underline">Leer el diario completo de Chispa</Link>
          </p>
        </div>
      ) : (
        <p className="mt-6 text-center">
          <Link href="/diario-de-chispa" className="text-[14px] font-semibold text-[#f6d77a] underline-offset-4 hover:underline">Ver todas las noches, también las que vienen →</Link>
        </p>
      )}
    </section>
  );
}
