import Image from 'next/image';
import { elfArt } from '@/lib/elfArt';
import type { DiaryEntry } from '@/lib/elfDiary';

/** Página del diario: ilustración, fecha, título y lo que cuenta Chispa (REGLA DE ORO: primera persona, sin truco). */
export function DiarioNoche({ e, etiqueta, ratio = '4/3', eager = false, proxima = false, className = '' }: { e: DiaryEntry; etiqueta: string; ratio?: '4/3' | '16/9'; eager?: boolean; proxima?: boolean; className?: string }) {
  const art = elfArt(e.day);
  return (
    <article id={`noche-${e.day}`} className={`flex scroll-mt-6 flex-col overflow-hidden rounded-3xl border bg-[#081d27]/85 shadow-[0_10px_30px_rgba(0,0,0,.25)] ${proxima ? 'border-white/15' : 'border-[#f6d77a]/30'} ${className}`}>
      {art && (
        <div className="relative">
          <Image src={art.src} width={art.width} height={art.height} alt={`Ilustración del diario del elfo travieso: ${e.title}`} sizes="(max-width: 640px) 82vw, (max-width: 1024px) 352px, 480px" loading={eager ? 'eager' : 'lazy'} className={`w-full object-cover ${ratio === '16/9' ? 'aspect-[16/9]' : 'aspect-[4/3]'} ${proxima ? 'opacity-90' : ''}`} />
          <span className={`absolute left-3 top-3 grid size-10 place-items-center rounded-full border font-serif text-[17px] font-bold shadow-md ${proxima ? 'border-white/30 bg-[#0d2b3a]/85 text-[#fff6dc]' : 'border-[#f6d77a] bg-[#f6d77a] text-[#3a2a00]'}`} aria-hidden>{e.day}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-4 lg:p-5">
        <p className="text-[11.5px] font-bold uppercase tracking-[.18em] text-[#f6d77a]">{etiqueta}</p>
        <h3 className="mt-1 font-serif text-[21px] leading-tight text-[#fff6dc] lg:text-[23px]">{e.title}</h3>
        <p className="mt-2 font-serif text-[16px] italic leading-relaxed text-[#fff6dc]/90">«{e.text}»</p>
        <p className="mt-auto pt-3 text-right text-[13px] text-[#7ee2a8]">Vuestro elfo travieso</p>
      </div>
    </article>
  );
}
