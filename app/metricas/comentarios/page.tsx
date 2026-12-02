import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { FEEDBACK_LABELS } from '@/lib/feedback';
import { cookieValid, METRICS_COOKIE, metricsToken } from '@/lib/metricsAuth';
import { getRoomStore } from '@/services/room-store';
import type { FeedbackRecord } from '@/services/room-store/types';
import { EstadoSelect } from './EstadoSelect';

export const dynamic = 'force-dynamic';
export const viewport: Viewport = { themeColor: '#0f1420' };
export const metadata: Metadata = { title: 'Comentarios', robots: { index: false, follow: false } };

const STATUS_NAMES: Record<string, string> = { nuevo: 'Nuevos', leido: 'Leídos', resuelto: 'Resueltos' };
const when = (iso: string) => new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));

export default async function ComentariosPage({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  if (!metricsToken()) notFound();
  if (!cookieValid((await cookies()).get(METRICS_COOKIE)?.value)) redirect('/metricas');

  const q = (await searchParams).estado;
  const filter = q === 'nuevo' || q === 'leido' || q === 'resuelto' ? q : null;
  let all: FeedbackRecord[] = [];
  let problem = '';
  try {
    all = await getRoomStore().listFeedback(300);
  } catch (e) {
    problem = e instanceof Error ? e.message : 'Error leyendo los comentarios';
  }
  const count = (s: string) => all.filter((f) => f.status === s).length;
  const list = filter ? all.filter((f) => f.status === filter) : all;

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#0f1420] text-[#eef2ff]">
      <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[24px] font-bold">Comentarios</h1>
          <a href="/metricas" className="text-[13px] text-white/60 underline underline-offset-2">← Métricas</a>
        </header>
        <nav aria-label="Estado" className="mt-3 flex flex-wrap gap-2 text-[13px]">
          <a href="/metricas/comentarios" className={`rounded-full border px-3 py-1.5 ${!filter ? 'border-[#f6d77a] text-[#f6d77a]' : 'border-white/20 text-white/70'}`}>Todos ({all.length})</a>
          {(['nuevo', 'leido', 'resuelto'] as const).map((s) => (
            <a key={s} href={`/metricas/comentarios?estado=${s}`} className={`rounded-full border px-3 py-1.5 ${filter === s ? 'border-[#f6d77a] text-[#f6d77a]' : 'border-white/20 text-white/70'}`}>{STATUS_NAMES[s]} ({count(s)})</a>
          ))}
        </nav>
        {problem && <p role="alert" className="mt-4 rounded-xl border border-[#ff9a9a]/40 bg-[#ff9a9a]/10 p-3 text-[13px]">No se han podido leer los comentarios: {problem}</p>}
        {!problem && list.length === 0 && <p className="mt-6 text-[14px] text-white/50">No hay comentarios {filter ? `en «${STATUS_NAMES[filter]}»` : 'todavía'}.</p>}
        <ul className="mt-4 space-y-3">
          {list.map((f) => (
            <li key={f.id} className={`rounded-2xl border p-4 ${f.status === 'nuevo' ? 'border-[#f6d77a]/50 bg-[#f6d77a]/[.05]' : 'border-white/10 bg-white/[.03]'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-white/55">
                <span><strong className="font-semibold text-white/85">{FEEDBACK_LABELS[f.kind].label}</strong> · {when(f.createdAt)}{f.path ? ` · ${f.path}` : ''}</span>
                <span className="rounded-full border border-white/20 px-2 py-0.5">{STATUS_NAMES[f.status]?.slice(0, -1) ?? f.status}</span>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed">{f.message}</p>
              <p className="mt-2 text-[12.5px] text-white/55">
                {f.email ? <>Responder a <a className="underline underline-offset-2" href={`mailto:${f.email}?subject=${encodeURIComponent('Sobre tu comentario en Línea Mágica')}`}>{f.email}</a></> : 'No dejó correo'}
              </p>
              <EstadoSelect id={f.id} status={f.status} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
