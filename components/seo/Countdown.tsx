'use client';
import { useEffect, useState } from 'react';

/** Cuenta atrás hasta la próxima vez que llega la fecha (hora de Madrid). El HTML inicial lleva la fecha escrita; los números aparecen al cargar. */
function madridWall(d: Date) {
  const p: Record<string, string> = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((x) => [x.type, x.value]));
  const g = (k: string) => Number(p[k] ?? 0);
  return { y: g('year'), mo: g('month'), d: g('day'), ms: Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute'), g('second')) };
}

function remaining(month: number, day: number, now = new Date()) {
  const w = madridWall(now);
  if (w.mo === month && w.d === day) return { today: true, left: 0 };
  let target = Date.UTC(w.y, month - 1, day, 0, 0, 0);
  if (target <= w.ms) target = Date.UTC(w.y + 1, month - 1, day, 0, 0, 0);
  return { today: false, left: target - w.ms };
}

export function Countdown({ title, dateText, month, day, units, todayText }: { title: string; dateText: string; month: number; day: number; units: [string, string, string, string]; todayText: string }) {
  const [r, setR] = useState<{ today: boolean; left: number } | null>(null);
  useEffect(() => {
    const tick = () => setR(remaining(month, day));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [month, day]);
  const s = r ? Math.floor(r.left / 1000) : 0;
  const parts = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
  return (
    <section aria-label={title} data-countdown className="mx-auto mt-6 max-w-sm rounded-2xl border border-[#f6d77a]/30 bg-white/[.06] p-4 text-center">
      <p className="text-[14px] font-semibold text-[#fff6dc]">{title}</p>
      <p className="text-[12.5px] text-[#fff6dc]/60">{dateText}</p>
      {r?.today ? (
        <p className="mt-2 font-serif text-[24px] text-[#f6d77a]">{todayText}</p>
      ) : (
        <div className="mt-2 grid grid-cols-4 gap-2" aria-live="off">
          {parts.map((n, i) => (
            <div key={i} className="rounded-xl bg-black/25 py-2">
              <div className="font-serif text-[26px] leading-none tabular-nums text-[#f6d77a]">{r ? String(n).padStart(i === 0 ? 1 : 2, '0') : '–'}</div>
              <div className="mt-1 text-[11.5px] text-[#fff6dc]/65">{units[i]}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
