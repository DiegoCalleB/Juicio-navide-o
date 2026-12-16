/** Marca de la app y portada de temporada (la marca no cambia; el gancho sí, según el calendario). */
export const BRAND = 'Línea Mágica';

export type SeasonPhase = 'elf-pre' | 'elf' | 'noel' | 'reyes' | 'raton';

export interface Hero {
  phase: SeasonPhase;
  tagline: string;
  title: string;
  subtitle: string;
  /** Cuenta atrás de la fase: llegada del elfo, Navidad o Reyes. */
  countdown: string | null;
  /** Personaje que sale preseleccionado en el formulario. */
  defaultCharacter: 'duende_chispa' | 'papa_noel' | 'melchor' | 'raton_perez';
  /**
   * Vídeo del héroe de temporada (autoplay en silencio y en bucle, sin audio).
   * `null` = el hueco está preparado pero el asset aún no existe: la portada cae a los reels de siempre.
   */
  video?: { src: string; poster: string; label: string } | null;
}

/** Fecha y hora en España (año, mes 1-12, día). */
function madrid(now: Date): { y: number; m: number; d: number } {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now).split('-').map(Number);
  return { y: p[0] ?? now.getUTCFullYear(), m: p[1] ?? 1, d: p[2] ?? 1 };
}

/** Los elfos llegan el 1 de diciembre (cambiable con ELF_ARRIVAL_DATE=AAAA-MM-DD). */
function elfArrival(y: number): { y: number; m: number; d: number } {
  const env = process.env.ELF_ARRIVAL_DATE;
  const m = env && /^\d{4}-\d{2}-\d{2}$/.test(env) ? env.split('-').map(Number) : null;
  return m ? { y: m[0]!, m: m[1]!, d: m[2]! } : { y, m: 12, d: 1 };
}

const dayNumber = (x: { y: number; m: number; d: number }) => Math.floor(Date.UTC(x.y, x.m - 1, x.d) / 86_400_000);

export function seasonPhase(now: Date = new Date()): SeasonPhase {
  const t = madrid(now);
  const arrival = elfArrival(t.y);
  const today = dayNumber(t);
  const arrive = dayNumber(arrival);
  const nov1 = dayNumber({ y: arrival.y, m: 11, d: 1 });
  // Escaparate de temporada (decisión del dueño, 12-dic): Papá Noel protagonista del 12 al 25 de
  // diciembre (el elfo sigue visible como secundario), Reyes del 26 de diciembre al 6 de enero y
  // Ratoncito Pérez como enfoque por defecto el resto del año.
  const dec12 = dayNumber({ y: arrival.y, m: 12, d: 12 });
  const dec26 = dayNumber({ y: arrival.y, m: 12, d: 26 });
  if (today >= nov1 && today < arrive) return 'elf-pre';
  if (today >= arrive && today < dec12) return 'elf';
  if (today >= dec12 && today < dec26) return 'noel';
  if (today >= dec26 || (t.m === 1 && t.d <= 6)) return 'reyes';
  if (t.m === 10 && t.d >= 15) return 'noel';
  return 'raton';
}

export function heroFor(now: Date = new Date()): Hero {
  const phase = seasonPhase(now);
  const t = madrid(now);
  switch (phase) {
    case 'elf-pre': {
      const days = dayNumber(elfArrival(t.y)) - dayNumber(t);
      return {
        phase,
        tagline: 'El elfo travieso ya llega',
        title: 'Un elfo travieso va a colarse en tu casa',
        subtitle: 'Llega el 1 de diciembre desde el Polo Norte. Cada noche, una trastada; cada mañana, un mensaje suyo al móvil de casa.',
        countdown: days <= 1 ? '¡Llega mañana!' : `Llega el 1 de diciembre · faltan ${days} días`,
        defaultCharacter: 'duende_chispa',
      };
    }
    case 'elf':
      return {
        phase,
        tagline: 'El elfo travieso ya está aquí',
        title: '¡El elfo travieso ya está en casa!',
        subtitle: 'Cada noche hace una trastada y cada mañana escribe un mensaje al móvil de casa. ¿Dónde se habrá escondido hoy?',
        countdown: null,
        defaultCharacter: 'duende_chispa',
      };
    case 'noel': {
      const days = dayNumber({ y: t.y, m: 12, d: 25 }) - dayNumber(t);
      return {
        phase,
        tagline: 'Línea directa con el Polo Norte',
        title: 'Que antes de abrir los regalos, hable con Papá Noel',
        subtitle: 'Papá Noel tiene una línea mágica para escribirse con los peques. Sus mensajes llegan en directo al móvil de casa.',
        countdown: t.m !== 12 ? null : days > 1 ? `Faltan ${days} días para Navidad` : days === 1 ? '¡Mañana es Navidad!' : '¡Feliz Navidad!',
        defaultCharacter: 'papa_noel',
        // Vídeo aprobado por el dueño (16-dic): el Papá Noel «shhh» de la Story v5, derivado a web
        // (720×1280, sin audio, 1,0 MB) en public/video/papa-noel-heroe.mp4; el original de 6,4 MB no se sube.
        video: { src: '/video/papa-noel-heroe.mp4', poster: '/video/papa-noel-heroe-poster.webp', label: 'Papá Noel le escribe a tu peque por su nombre' },
      };
    }
    case 'reyes': {
      return {
        phase,
        tagline: 'Línea directa con Oriente',
        title: 'Que los Reyes Magos le contesten en directo',
        subtitle: 'Melchor, Gaspar y Baltasar leen cada mensaje desde Oriente y contestan en directo al móvil de casa.',
        countdown: (() => { const jan6 = dayNumber({ y: t.m === 1 ? t.y : t.y + 1, m: 1, d: 6 }); const days = jan6 - dayNumber(t); return days > 1 ? `Faltan ${days} días para Reyes` : days === 1 ? '¡Mañana vienen los Reyes!' : '¡Feliz día de Reyes!'; })(),
        defaultCharacter: 'melchor',
        // Hueco preparado para el vídeo de Reyes: cuando exista el asset (p. ej. /video/reyes-heroe.mp4
        // y su póster en public/video/), se rellena aquí y el héroe lo muestra igual que el de Papá Noel.
        video: null,
      };
    }
    default:
      return {
        phase,
        tagline: 'El Ratoncito Pérez escribe desde su castillo',
        title: 'Que el Ratoncito Pérez le escriba cuando se le caiga un diente',
        subtitle: 'Cuando se cae un diente, el Ratoncito Pérez escribe desde su castillo, en directo, al móvil de casa.',
        countdown: null,
        defaultCharacter: 'raton_perez',
      };
  }
}

/** Eslogan corto según la fecha (para otros usos). */
export const seasonTagline = (now: Date = new Date()): string => heroFor(now).tagline;
