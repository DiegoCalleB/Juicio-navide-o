import 'server-only';
import { elfNights } from '@/lib/elfIdeas';

/**
 * Diario de travesuras de Chispa (público, REGLA DE ORO): solo lo que Chispa cuenta que hizo, en primera
 * persona. Nunca cómo se prepara ni quién lo hace. Las noches se abren día a día en diciembre para no
 * adelantar a ningún peque la trastada de mañana; antes, se enseñan tres páginas «del año pasado».
 */
export interface DiaryEntry {
  day: number;
  title: string;
  text: string;
}

/** Texto público: sin el nombre «Chispa» (solo vive en los vídeos promocionales y en el nombre por defecto del portal). */
function diaryText(message: string): string {
  return message.replaceAll('[nombre]', 'peque').replace('Me llamo Chispa, me', 'Soy el elfo travieso, me').replaceAll('Chispa', 'el elfo');
}

const SAMPLE_DAYS = [2, 10, 4];

function madridDate(now: Date): { m: number; d: number } {
  const p = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', month: 'numeric', day: 'numeric' }).formatToParts(now);
  return { m: Number(p.find((x) => x.type === 'month')?.value), d: Number(p.find((x) => x.type === 'day')?.value) };
}

export function diaryFor(now: Date): { mode: 'sample' | 'live' | 'all'; entries: DiaryEntry[] } {
  const all = elfNights().map((n) => ({ day: n.day, title: n.title, text: diaryText(n.message) }));
  const { m, d } = madridDate(now);
  if (m === 12 && d <= 24) return { mode: 'live', entries: all.filter((e) => e.day <= d).reverse() };
  if (m === 12 || m === 1) return { mode: 'all', entries: all.slice().reverse() };
  return { mode: 'sample', entries: SAMPLE_DAYS.map((day) => all.find((e) => e.day === day)!).filter(Boolean) };
}

/**
 * Diario completo (decisión del dueño, 2-dic): se ven las 24 noches. Las que Chispa ya ha vivido salen como
 * «contadas» (la más reciente primero) y las demás como «próximas noches», en orden. Todo en primera persona.
 */
export function diaryAll(now: Date): { mode: 'sample' | 'live' | 'all'; today: number | null; past: DiaryEntry[]; upcoming: DiaryEntry[]; total: number } {
  const all = elfNights().map((n) => ({ day: n.day, title: n.title, text: diaryText(n.message) }));
  const { m, d } = madridDate(now);
  const total = all.length;
  if (m === 12 && d <= 24) return { mode: 'live', today: d, past: all.filter((e) => e.day <= d).reverse(), upcoming: all.filter((e) => e.day > d), total };
  if (m === 12 || m === 1) return { mode: 'all', today: null, past: all.slice().reverse(), upcoming: [], total };
  return { mode: 'sample', today: null, past: [], upcoming: all, total };
}

/** Calendario del diario para la portada: las noches, con `open` las que ya cuenta Chispa. */
export function diaryCalendar(now: Date): { mode: 'sample' | 'live' | 'all'; entries: DiaryEntry[]; days: { day: number; open: boolean }[] } {
  const { mode, entries } = diaryFor(now);
  const total = elfNights().length;
  const open = new Set(mode === 'sample' ? [] : entries.map((e) => e.day));
  return { mode, entries, days: Array.from({ length: total }, (_, i) => ({ day: i + 1, open: open.has(i + 1) })) };
}
